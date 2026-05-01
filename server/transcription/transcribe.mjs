import { spawn } from 'child_process';
import fs from 'fs/promises';
import os from 'os';
import path from 'path';

const DEFAULT_LANG = 'it';
const DEFAULT_PROMPT =
  "Trascrivi fedelmente il parlato in dialetto, senza tradurre in italiano standard. Mantieni parole dialettali e ripetizioni.";

function getEnv(name, fallback) {
  const v = process.env[name];
  return v && v.trim() ? v.trim() : fallback;
}

function parseIntEnv(name, fallback) {
  const raw = process.env[name];
  if (!raw) return fallback;
  const n = parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

function runProcess(cmd, args, { cwd } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe']
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (d) => (stdout += d.toString()));
    child.stderr.on('data', (d) => (stderr += d.toString()));

    child.on('error', (err) => {
      reject(Object.assign(err, { stdout, stderr }));
    });

    child.on('close', (code) => {
      if (code === 0) return resolve({ stdout, stderr });
      const error = new Error(`Command failed: ${cmd} ${args.join(' ')}`);
      error.code = code;
      error.stdout = stdout;
      error.stderr = stderr;
      reject(error);
    });
  });
}

function normalizeSegmentsFromWhisperJson(whisperJson) {
  const items = Array.isArray(whisperJson?.transcription) ? whisperJson.transcription : [];

  return items
    .map((s) => {
      const fromMs = s?.offsets?.from;
      const toMs = s?.offsets?.to;
      const text = typeof s?.text === 'string' ? s.text.trim() : '';

      if (!Number.isFinite(fromMs) || !Number.isFinite(toMs) || toMs <= fromMs || !text) {
        return null;
      }

      return {
        start: fromMs / 1000,
        end: toMs / 1000,
        text
      };
    })
    .filter(Boolean);
}

export async function generateTranscriptSegments({
  uploadsDir,
  audioFilename,
  language = getEnv('WHISPER_LANGUAGE', DEFAULT_LANG),
  prompt = getEnv('WHISPER_PROMPT', DEFAULT_PROMPT)
}) {
  if (!uploadsDir || !audioFilename) {
    throw new Error('uploadsDir and audioFilename are required');
  }

  const whisperCliPath = getEnv('WHISPER_CLI_PATH', '');
  const whisperModelPath = getEnv('WHISPER_MODEL_PATH', '');
  const ffmpegPath = getEnv('FFMPEG_PATH', 'ffmpeg');

  if (!whisperCliPath || !whisperModelPath) {
    throw new Error('Transcription not configured: set WHISPER_CLI_PATH and WHISPER_MODEL_PATH');
  }

  const audioPath = path.resolve(uploadsDir, audioFilename);
  const segmentsPath = path.resolve(uploadsDir, `${audioFilename}.segments.json`);

  // Whisper outputs JSON to <outputBase>.json
  const outputBase = path.resolve(uploadsDir, `${audioFilename}.whisper`);
  const whisperJsonPath = `${outputBase}.json`;

  const audioExt = path.extname(audioFilename).toLowerCase();
  let inputForWhisper = audioPath;
  let tmpWavPath = '';

  const noGpu = getEnv('WHISPER_NO_GPU', '') === '1';
  const threadsDefault = Math.min(8, Math.max(1, (os.cpus()?.length || 4)));
  const threads = parseIntEnv('WHISPER_THREADS', threadsDefault);
  const beamSize = Math.min(8, parseIntEnv('WHISPER_BEAM_SIZE', 8));
  const bestOf = Math.min(8, parseIntEnv('WHISPER_BEST_OF', 8));
  const maxLen = parseIntEnv('WHISPER_MAX_LEN', 80);

  try {
    // Ensure we always have a supported input format for whisper-cli
    // Convert MP3 and M4A to WAV 16kHz mono
    if (audioExt === '.m4a' || audioExt === '.mp3') {
      tmpWavPath = path.resolve(uploadsDir, `${audioFilename}.tmp.wav`);
      await runProcess(ffmpegPath, [
        '-y',
        '-hide_banner',
        '-loglevel',
        'error',
        '-i',
        audioPath,
        '-ar',
        '16000',
        '-ac',
        '1',
        '-c:a',
        'pcm_s16le',
        tmpWavPath
      ]);
      inputForWhisper = tmpWavPath;
    }

    // Remove any stale output from previous attempts
    await fs.rm(whisperJsonPath, { force: true });

    const whisperArgs = [
      '-m',
      whisperModelPath,
      '-l',
      language,
      '--prompt',
      prompt,
      '--carry-initial-prompt',
      '-t',
      String(threads),
      '-bs',
      String(beamSize),
      '-bo',
      String(bestOf),
      '-ml',
      String(maxLen),
      '-oj',
      '-of',
      outputBase,
      inputForWhisper
    ];

    if (noGpu) {
      whisperArgs.splice(0, 0, '-ng');
    }

    await runProcess(whisperCliPath, whisperArgs);

    if (!(await fileExists(whisperJsonPath))) {
      throw new Error('Whisper did not produce output JSON');
    }

    const whisperJsonRaw = await fs.readFile(whisperJsonPath, 'utf-8');
    const whisperJson = JSON.parse(whisperJsonRaw);

    const segments = normalizeSegmentsFromWhisperJson(whisperJson);
    const payload = {
      model: path.basename(whisperModelPath),
      language,
      prompt,
      generatedAt: new Date().toISOString(),
      sourceAudio: audioFilename,
      segments
    };

    await fs.writeFile(segmentsPath, JSON.stringify(payload, null, 2), 'utf-8');

    return { segmentsPath, segmentCount: segments.length };
  } finally {
    // best-effort cleanup
    if (tmpWavPath) {
      await fs.rm(tmpWavPath, { force: true }).catch(() => {});
    }
    await fs.rm(whisperJsonPath, { force: true }).catch(() => {});
  }
}
