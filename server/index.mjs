import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import fsp from 'fs/promises';
import { initDB, getStoriesByCategoria, getStoriesByRegion, getStoryById, updateStoryViewed, createStoriaWithQuiz, getStoriesCountByRegion, getRegionByName, getDictionaryByRegion, getAllRegions, updateStoryQuizResult, getStoriesByUserId } from './dao.mjs';
import { generateTranscriptSegments } from './transcription/transcribe.mjs';
import { errorHandler } from './middleware/errorHandler.mjs';
import { GetStoriesByCategoryResponse, PostStoriesResponse, StoryCategoryDTO, CreateStoryRequest, CreateQuizRequest, RegionInfoResponse, DictionaryWordDTO, RegionDTO, StoriesCountResponse, SubmitQuizResultRequest, SubmitQuizResultResponse } from './classes/dto.mjs';
import { ApiError, ValidationError, NotFoundError } from './classes/error.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const app = express();
const PORT = process.env.PORT || 3001;

// Configurazione multer per l'upload dei file audio
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'uploads'));
  },
  filename: function (req, file, cb) {
    // Genera un nome file unico con timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'audio-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Filtro per validare i tipi di file audio
const fileFilter = (req, file, cb) => {
  // Accetta solo file mp3 e m4a
  const allowedMimes = ['audio/mpeg', 'audio/mp3', 'audio/x-m4a', 'audio/mp4'];
  const allowedExtensions = ['.mp3', '.m4a'];
  
  const fileExtension = path.extname(file.originalname).toLowerCase();
  
  if (allowedMimes.includes(file.mimetype) || allowedExtensions.includes(fileExtension)) {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file format. Only MP3 and M4A files are accepted.'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 // Limite di 50MB per file audio
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware per servire file statici (audio files)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Inizializza la connessione al database
initDB().then(() => {
  console.log('Database connected successfully');
}).catch(err => {
  console.error('Database connection error:', err);
});

// Routes di base
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to So Menga backend!', 
    version: '1.0.0',
    status: 'running' 
  });
});

const CATEGORIE_VALIDE = ['FOOD', 'HISTORY'];

function normalizzaCategoria(categoria) {
  if (!categoria) return null;
  return categoria.trim().toUpperCase();
}

// Normalizza gli apostrofi (converte apostrofi tipografici in apostrofi standard)
function normalizzaApostrofi(str) {
  if (!str) return str;
  // Sostituisce apostrofi tipografici (', ', ') con apostrofo standard (')
  return str.replace(/['']/g, "'");
}

// ========================================
// API ENDPOINTS
// ========================================

app.get('/api/stories', async (req, res, next) => {
  try {
    const { category } = req.query;
    const categoriaNorm = normalizzaCategoria(category);
    if (!categoriaNorm || !CATEGORIE_VALIDE.includes(categoriaNorm)) {
      throw new ValidationError('The "category" parameter is required and must be FOOD or HISTORY');
    }
    const risultato = await getStoriesByCategoria(categoriaNorm);
    const response = risultato.map(r => new GetStoriesByCategoryResponse(r.region, r.stories));
    res.json(response);
  } catch (error) {
    next(error);
  }
});

app.post('/api/stories', upload.single('audio'), async (req, res, next) => {
  try {
    let { title, regione, region, categoria, category, userID, quiz } = req.body;
    
    // Support both Italian and English field names
    const finalRegion = region || regione;
    const finalCategory = category || categoria;
    
    const categoriaNorm = normalizzaCategoria(finalCategory);
    if (!categoriaNorm || !CATEGORIE_VALIDE.includes(categoriaNorm)) {
      throw new ValidationError('The "category" field must be FOOD or HISTORY');
    }
    // Required fields validation
    if (!title || !finalRegion || !userID) {
      throw new ValidationError('Missing required fields', ['title', 'region', 'category', 'userID', 'audio file']);
    }
    // Check if audio file was uploaded
    if (!req.file) {
      throw new ValidationError('Audio file required (MP3 or M4A format)');
    }
    
    // Parsifica i quiz dal JSON se vengono passati come stringa
    let quizData = [];
    if (quiz) {
      try {
        quizData = typeof quiz === 'string' ? JSON.parse(quiz) : quiz;
      } catch (parseError) {
        return res.status(400).json({
          error: 'Invalid quiz format. Must be a valid JSON array.'
        });
      }
    }
    
    // Quiz validation
    if (quizData.length === 0) {
      return res.status(400).json({
        error: 'At least one quiz is required'
      });
    }
    
    // Quiz structure validation
    for (let i = 0; i < quizData.length; i++) {
      const q = quizData[i];
      // Support both Italian and English field names
      const question = q.question || q.domanda;
      const option1 = q.option1 || q.opzione1;
      const option2 = q.option2 || q.opzione2;
      const option3 = q.option3 || q.opzione3;
      const option4 = q.option4 || q.opzione4;
      const correct = q.correct || q.corretta;
      const hint = q.hint || q.suggerimento;
      
      if (!question || !option1 || !option2 || !option3 || !option4 || !correct || !hint) {
        throw new ValidationError(`Quiz ${i + 1}: all fields are required (question, option1-4, correct, hint)`);
      }
      
      // Check that correct is a valid number (1-4)
      const correctNum = parseInt(correct);
      if (isNaN(correctNum) || correctNum < 1 || correctNum > 4) {
        throw new ValidationError(`Quiz ${i + 1}: the "correct" field must be a number between 1 and 4`);
      }
      
      // Use CreateQuizRequest DTO to normalize quiz data
      quizData[i] = new CreateQuizRequest(question, option1, option2, option3, option4, correctNum, hint);
    }

    // Generate transcript segments before committing to DB.
    // If transcription fails, we fail the upload and cleanup the uploaded audio file.
    try {
      await generateTranscriptSegments({
        uploadsDir: UPLOADS_DIR,
        audioFilename: req.file.filename
      });
    } catch (transcriptionError) {
      // Cleanup uploaded audio file and any partially created transcript.
      await fsp.rm(req.file.path, { force: true }).catch(() => {});
      await fsp.rm(path.join(UPLOADS_DIR, `${req.file.filename}.segments.json`), { force: true }).catch(() => {});
      return next(new ApiError('Transcription failed', 500, transcriptionError?.message || 'Transcription failed'));
    }
    
    // Prepara i dati della storia usando il DTO
    const storiaData = new CreateStoryRequest(title, finalRegion, categoriaNorm, userID, req.file.filename);
    
    // Crea la storia con i quiz
    let risultato;
    try {
      risultato = await createStoriaWithQuiz(storiaData, quizData);
    } catch (dbError) {
      // If DB insert fails, cleanup uploaded files to avoid orphaned uploads.
      await fsp.rm(req.file.path, { force: true }).catch(() => {});
      await fsp.rm(path.join(UPLOADS_DIR, `${req.file.filename}.segments.json`), { force: true }).catch(() => {});
      throw dbError;
    }

    res.status(201).json(new PostStoriesResponse(risultato.storiaId, risultato.quizIds, req.file.filename));
  } catch (error) {
    if (error instanceof multer.MulterError) {
      if (error.code === 'LIMIT_FILE_SIZE') {
        return next(new ValidationError('File too large. Maximum size: 50MB'));
      }
      return next(new ApiError('File upload error', 400, error.message));
    }
    next(error);
  }
});

app.get('/api/stories/region/:region', async (req, res, next) => {
  try {
    let { region } = req.params;
    region = normalizzaApostrofi(region);
    const { category } = req.query;
    
    const categoriaNorm = normalizzaCategoria(category);
    if (!categoriaNorm || !CATEGORIE_VALIDE.includes(categoriaNorm)) {
      throw new ValidationError('The "category" parameter is required and must be FOOD or HISTORY');
    }
    
    const storie = await getStoriesByRegion(region, categoriaNorm);
    const response = storie.map(s => new StoryCategoryDTO(s));
    res.json(response);
  } catch (error) {
    next(error);
  }
});

app.get('/api/stories/count/:category', async (req, res, next) => {
  try {
    const { category } = req.params;
    const categoriaNorm = normalizzaCategoria(category);
    if (!categoriaNorm || !CATEGORIE_VALIDE.includes(categoriaNorm)) {
      throw new ValidationError('The "category" parameter must be FOOD or HISTORY');
    }
    const countMap = await getStoriesCountByRegion(categoriaNorm);
    const response = new StoriesCountResponse(countMap);
    res.json(response);
  } catch (error) {
    next(error);
  }
});

app.get('/api/stories/:storyId', async (req, res, next) => {
  try {
    const { storyId } = req.params;
    
    // Validate storyId
    const storyIdNum = parseInt(storyId);
    if (isNaN(storyIdNum) || storyIdNum <= 0) {
      throw new ValidationError('Invalid storyId. Must be a positive integer.');
    }
    
    const story = await getStoryById(storyIdNum);
    
    if (!story) {
      throw new NotFoundError('Story not found');
    }
    
    // Update viewed status if not already viewed
    await updateStoryViewed(storyIdNum);
    
    const response = new StoryCategoryDTO(story);
    res.json(response);
  } catch (error) {
    next(error);
  }
});

// Get region info by name
app.get('/api/regions/:region', async (req, res, next) => {
  try {
    let { region } = req.params;
    region = normalizzaApostrofi(region);
    
    if (!region) {
      throw new ValidationError('Region parameter is required');
    }
    
    const regionInfo = await getRegionByName(region);
    
    if (!regionInfo) {
      throw new NotFoundError('Region not found');
    }
    
    const response = new RegionInfoResponse(regionInfo);
    res.json(response);
  } catch (error) {
    next(error);
  }
});

// Get dictionary words by region
app.get('/api/dictionary/:region', async (req, res, next) => {
  try {
    let { region } = req.params;
    region = normalizzaApostrofi(region);
    
    if (!region) {
      throw new ValidationError('Region parameter is required');
    }
    
    const words = await getDictionaryByRegion(region);
    const response = words.map(w => new DictionaryWordDTO(w));
    
    res.json(response);
  } catch (error) {
    next(error);
  }
});

// Get all regions
app.get('/api/regions', async (req, res, next) => {
  try {
    const regions = await getAllRegions();
    const response = regions.map(r => new RegionDTO(r));
    res.json(response);
  } catch (error) {
    next(error);
  }
});

// Submit quiz results and mark story as completed
app.post('/api/stories/:storyId/quiz-result', async (req, res, next) => {
  try {
    const { storyId } = req.params;
    const { score, totalQuizzes } = req.body;
    
    // Validate storyId
    const storyIdNum = parseInt(storyId);
    if (isNaN(storyIdNum) || storyIdNum <= 0) {
      throw new ValidationError('Invalid storyId. Must be a positive integer.');
    }
    
    // Use DTO to validate and normalize request data
    const quizRequest = new SubmitQuizResultRequest(score, totalQuizzes);
    
    // Validate score and totalQuizzes
    if (isNaN(quizRequest.score) || quizRequest.score < 0) {
      throw new ValidationError('Score must be a non-negative number.');
    }
    
    if (isNaN(quizRequest.totalQuizzes) || quizRequest.totalQuizzes <= 0) {
      throw new ValidationError('Total quizzes must be a positive number.');
    }
    
    if (quizRequest.score > quizRequest.totalQuizzes) {
      throw new ValidationError('Score cannot be greater than total quizzes.');
    }
    
    // Check if story exists
    const story = await getStoryById(storyIdNum);
    if (!story) {
      throw new NotFoundError('Story not found');
    }
    
    // Update quiz result
    const updated = await updateStoryQuizResult(storyIdNum, quizRequest.score, quizRequest.totalQuizzes);
    
    if (!updated) {
      throw new ApiError('Failed to update quiz result', 500);
    }
    
    const response = new SubmitQuizResultResponse(true, 'Quiz result saved successfully', quizRequest.score, quizRequest.totalQuizzes, true);
    res.json(response);
  } catch (error) {
    next(error);
  }
});

// Get stories by user ID
app.get('/api/users/:userId/stories', async (req, res, next) => {
  try {
    const { userId } = req.params;
    
    // Validate userId
    const userIdNum = parseInt(userId);
    if (isNaN(userIdNum) || userIdNum <= 0) {
      throw new ValidationError('Invalid userId. Must be a positive integer.');
    }
    
    const stories = await getStoriesByUserId(userIdNum);
    const response = stories.map(s => new StoryCategoryDTO(s));
    res.json(response);
  } catch (error) {
    next(error);
  }
});

// ========================================

// Middleware for handling routes not found
app.use('*', (req, res, next) => {
  next(new NotFoundError());
});

// Error handling middleware
app.use(errorHandler);

// Avvio del server
app.listen(PORT, () => {
  console.log(`🚀 So Menga Server started on http://localhost:${PORT}`);
});
