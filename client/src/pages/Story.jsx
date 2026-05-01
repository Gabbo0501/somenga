import { useMemo, useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getStoryById } from '../api/api.mjs';
import AboutDialectModal from '../components/AboutDialectModal';
import DictionaryModal from '../components/DictionaryModal';
import '../style/Story.css';

function Story() {
  const { storyId } = useParams();
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const backendOrigin = import.meta.env.VITE_BACKEND_ORIGIN || `http://${window.location.hostname}:3001`;

  const transcriptBodyRef = useRef(null);
  const transcriptScrollStateRef = useRef({ isUserScrolling: false, timer: null });
  
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showDictionaryModal, setShowDictionaryModal] = useState(false);
  const [transcriptSegments, setTranscriptSegments] = useState([]);
  const [transcriptStatus, setTranscriptStatus] = useState('idle');

  useEffect(() => {
    loadStory();
  }, [storyId]);

  useEffect(() => {
    if (!story?.audio) return;

    const controller = new AbortController();
    const loadTranscript = async () => {
      try {
        setTranscriptStatus('loading');
        setTranscriptSegments([]);

        const res = await fetch(`${backendOrigin}/uploads/${story.audio}.segments.json`, {
          method: 'GET',
          signal: controller.signal
        });

        if (res.status === 404) {
          setTranscriptStatus('missing');
          return;
        }

        if (!res.ok) {
          setTranscriptStatus('error');
          return;
        }

        const data = await res.json();
        const segmentsRaw = Array.isArray(data) ? data : (data?.segments || []);

        const segments = segmentsRaw
          .map((s) => ({
            start: typeof s.start === 'number' ? s.start : Number(s.start),
            end: typeof s.end === 'number' ? s.end : Number(s.end),
            text: typeof s.text === 'string' ? s.text : ''
          }))
          .filter((s) => Number.isFinite(s.start) && Number.isFinite(s.end) && s.end > s.start && s.text.trim().length > 0)
          .map((s) => ({ ...s, text: s.text.trim() }));

        setTranscriptSegments(segments);
        setTranscriptStatus('ready');
      } catch (err) {
        if (err?.name === 'AbortError') return;
        setTranscriptStatus('error');
      }
    };

    loadTranscript();
    return () => controller.abort();
  }, [story?.audio, backendOrigin]);

  const activeSegmentIndex = useMemo(() => {
    if (!transcriptSegments.length) return -1;
    const t = currentTime;
    return transcriptSegments.findIndex((s) => t >= s.start && t < s.end);
  }, [currentTime, transcriptSegments]);

  const handleTranscriptScroll = () => {
    transcriptScrollStateRef.current.isUserScrolling = true;
    if (transcriptScrollStateRef.current.timer) {
      clearTimeout(transcriptScrollStateRef.current.timer);
    }
    transcriptScrollStateRef.current.timer = setTimeout(() => {
      transcriptScrollStateRef.current.isUserScrolling = false;
      transcriptScrollStateRef.current.timer = null;
    }, 1800);
  };

  useEffect(() => {
    if (transcriptStatus !== 'ready') return;
    if (!transcriptSegments.length) return;
    if (activeSegmentIndex < 0) return;
    if (transcriptScrollStateRef.current.isUserScrolling) return;

    const container = transcriptBodyRef.current;
    if (!container) return;
    const el = container.querySelector(`[data-seg-index="${activeSegmentIndex}"]`);
    if (!el) return;

    try {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } catch {
      // ignore
    }
  }, [activeSegmentIndex, transcriptSegments, transcriptStatus]);

  useEffect(() => {
    if (!loading && !error && !story) {
      navigate('/not-found', { replace: true });
    }
  }, [loading, error, story, navigate]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [story]);

  const loadStory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getStoryById(storyId);
      setStory(data);
    } catch (err) {
      if (err && err.status === 404) {
        navigate('/not-found', { replace: true });
        return;
      }
      setError(err.message || 'Error loading story');
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSegmentClick = (startTime) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = startTime;
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    audio.currentTime = percentage * duration;
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCategoryTitle = () => {
    if (!story) return '';
    return story.category === 'HISTORY' ? 'History' : 'Food';
  };

  const handleTestSkills = () => {
    navigate(`/quiz/${storyId}`);
  };

  if (loading) {
    return (
      <div className="story-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading story...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="story-page">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button className="btn btn-dark" onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  if (!story) {
    navigate('/not-found', { replace: true });
  }

  return (
    <div className="story-page">
      <div className="story-header">
        <div className="story-category-tag">{getCategoryTitle()}</div>
        <h1 className="story-main-title shadow-main">{story.title}</h1>
        <div className="story-meta-info">
          <span className="shadow-main"><i className="bi bi-geo-alt-fill"></i> {story.region}</span>
          <span className="shadow-main"><i className="bi bi-question-circle"></i> {story.quiz.length} {story.quiz.length === 1 ? 'quiz' : 'quizzes'}</span>
        </div>
      </div>

      <div className="story-content">
        <div className="story-left-side">

          <div className="story-intro mt-4">
            <p className="story-tagline">Listen to the story and discover the {story.category === 'HISTORY' ? 'historical' : 'culinary'} heritage of {story.region}</p>
          </div>

          <div className="audio-player-section" onClick={togglePlay} role="button" tabIndex={0}>
            <audio
              ref={audioRef}
              src={`${backendOrigin}/uploads/${story.audio}`}
              preload="metadata"
            />
            
            <div className="audio-controls">
              <button className="play-button" onClick={(e) => { e.stopPropagation(); togglePlay(); }}>
                <i className={`bi ${isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}`}></i>
              </button>
              
              <div className="audio-timeline">
                <div className="audio-progress-bar" onClick={(e) => { e.stopPropagation(); handleSeek(e); }}>
                  <div 
                    className="audio-progress-fill" 
                    style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                  />
                </div>
                <div className="audio-time">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              <div className="audio-waveform">
                <i className="bi bi-soundwave"></i>
              </div>
            </div>
          </div>

                    {(transcriptStatus === 'loading' || transcriptStatus === 'ready' || transcriptStatus === 'error') && (
            <div className="story-transcript">
              <div className="story-transcript-header">
                <div className="story-transcript-title">Transcript</div>
                <div className="story-transcript-meta">
                  {transcriptStatus === 'loading' && 'Loading...'}
                  {transcriptStatus === 'error' && 'Unavailable'}
                  {transcriptStatus === 'ready' && transcriptSegments.length === 0 && 'Empty'}
                </div>
              </div>

              {transcriptStatus === 'ready' && transcriptSegments.length > 0 && (
                <div
                  className="story-transcript-body"
                  role="list"
                  ref={transcriptBodyRef}
                  onScroll={handleTranscriptScroll}
                >
                  {transcriptSegments.map((s, idx) => (
                    <button
                      key={`${s.start}-${idx}`}
                      type="button"
                      className={`story-transcript-line ${idx === activeSegmentIndex ? 'active' : ''}`}
                      onClick={() => handleSegmentClick(s.start)}
                      role="listitem"
                      data-seg-index={idx}
                    >
                      {s.text}
                    </button>
                  ))}
                </div>
              )}

              {transcriptStatus === 'loading' && (
                <div className="story-transcript-placeholder">Loading transcript...</div>
              )}

              {transcriptStatus === 'error' && (
                <div className="story-transcript-placeholder">Transcript not available for this story.</div>
              )}

              <div className="story-transcript-footer"></div>
            </div>
          )}

          <div className="story-actions">
            <button className="action-btn primary-action" onClick={handleTestSkills}>
              <i className="bi bi-trophy-fill"></i>
              Test Your Skills
            </button>
            <button className="action-btn secondary-action" onClick={() => setShowDictionaryModal(true)}>
              <i className="bi bi-book-fill"></i>
              Dialect Words
            </button>
            <button className="action-btn secondary-action" onClick={() => setShowAboutModal(true)}>
              <i className="bi bi-info-circle-fill"></i>
              About This Dialect
            </button>
          </div>
        </div>

        <div className="story-right-side">
          <div className={`story-image-placeholder${story.category === 'FOOD' ? '2' : ''}`}>
            <img src={`/images/story${story.category === 'FOOD' ? '2' : ''}.png`} alt="story illustration" className="story-illustration-img" />
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAboutModal && (
        <AboutDialectModal 
          region={story.region} 
          onClose={() => setShowAboutModal(false)} 
        />
      )}
      
      {showDictionaryModal && (
        <DictionaryModal 
          region={story.region} 
          onClose={() => setShowDictionaryModal(false)} 
        />
      )}
    </div>
  );
}

export default Story;
