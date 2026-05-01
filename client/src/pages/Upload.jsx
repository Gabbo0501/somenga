import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../style/Upload.css';
import '../style/Modal.css';
import ExitConfirmModal from '../components/ExitConfirmModal';
import { createStory, getRegions } from '../api/api.mjs';


function Upload() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [audioFile, setAudioFile] = useState(null);
  const [category, setCategory] = useState('');
  const [region, setRegion] = useState('');
  const [regions, setRegions] = useState([]);
  const [regionsLoading, setRegionsLoading] = useState(true);
  const [regionsError, setRegionsError] = useState(null);
  const [allowCommunity, setAllowCommunity] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [audioDurationSec, setAudioDurationSec] = useState(null);
  const [publishElapsedSec, setPublishElapsedSec] = useState(0);
  const [publishEstimatedSec, setPublishEstimatedSec] = useState(0);
  const [quizzes, setQuizzes] = useState([{
    id: 1,
    question: '',
    answers: { A: '', B: '', C: '', D: '' },
    correctAnswer: '',
    hint: ''
  }]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [showExitModal, setShowExitModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDeleteQuizModal, setShowDeleteQuizModal] = useState(false);
  const [pendingDeleteIndex, setPendingDeleteIndex] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);
  const [validationErrors, setValidationErrors] = useState({
    title: false,
    audioFile: false,
    category: false,
    region: false,
    quizErrors: [],
    allowCommunity: false
  });
  
  const fileInputRef = useRef(null);
  const publishAbortRef = useRef(null);
  const publishTimerRef = useRef(null);
  const inlineConfirmRef = useRef(null);
  const questionInputRef = useRef(null);
  const hintInputRef = useRef(null);
  const answerInputRefs = useRef({});
  const location = useLocation();

  // Validation constants
  const VALIDATION_RULES = {
    title: { min: 3, max: 100 },
    question: { min: 5, max: 250 },
    answer: { min: 1, max: 120 },
    hint: { min: 3, max: 200 }
  };

  const ErrorSlot = ({ show, className = '', children }) => (
    <div className="error-slot">
      <div className={`error-message ${className} ${show ? 'is-visible' : ''}`.trim()}>
        {children}
      </div>
    </div>
  );

  // Sanitize input: remove dangerous characters and trim
  const sanitizeInput = (value) => {
    if (!value) return '';
    // Remove < > to prevent HTML/script injection
    return value.replace(/[<>]/g, '').trim();
  };

  // Validate text input length and content
  const validateTextInput = (value, rules) => {
    if (!value || value.trim() === '') {
      return { valid: false, error: 'This field is required' };
    }
    const sanitized = sanitizeInput(value);
    if (sanitized.length < rules.min) {
      return { valid: false, error: `Minimum ${rules.min} characters required` };
    }
    if (sanitized.length > rules.max) {
      return { valid: false, error: `Maximum ${rules.max} characters allowed` };
    }
    return { valid: true, error: null, sanitized };
  };

  const autoResize = (textarea) => {
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';
    }
  };

  useEffect(() => {
    const loadRegions = async () => {
      try {
        setRegionsLoading(true);
        setRegionsError(null);
        const data = await getRegions();
        setRegions(data);
      } catch (err) {
        setRegionsError(err.message || 'Failed to load regions');
      } finally {
        setRegionsLoading(false);
      }
    };

    loadRegions();
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasChanges && !showSuccessModal) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasChanges, showSuccessModal]);

  useEffect(() => {
    if (!isSubmitting) return;
    try {
      document.activeElement?.blur?.();
    } catch {
      // ignore
    }
  }, [isSubmitting]);

  useEffect(() => {
    const handleClick = (e) => {
      if (!hasChanges || showSuccessModal) {
        return;
      }
      const backButton = e.target.closest('.nav-back-icon');
      if (backButton) {
        e.preventDefault();
        e.stopPropagation();
        setPendingNavigation('back');
        setShowExitModal(true);
        return;
      }
      const target = e.target.closest('a[href]');
      if (target) {
        const href = target.getAttribute('href');
        if (href && href.startsWith('/') && href !== location.pathname) {
          e.preventDefault();
          setPendingNavigation(href);
          setShowExitModal(true);
        }
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [hasChanges, showSuccessModal, location.pathname]);

  useEffect(() => {
    const hasData = title || audioFile || category || region || 
      quizzes.some(q => q.question || Object.values(q.answers).some(a => a));
    setHasChanges(hasData);
  }, [title, audioFile, category, region, quizzes]);

  useEffect(() => {
    if (!showDeleteQuizModal) return;

    const handleDocumentClick = (e) => {
      const el = inlineConfirmRef.current;
      if (el && !el.contains(e.target) && !e.target.closest('.quiz-delete-btn')) {
        handleCancelDeleteQuiz();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCancelDeleteQuiz();
      }
    };

    document.addEventListener('mousedown', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showDeleteQuizModal, pendingDeleteIndex]);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'audio/mpeg' || file.type === 'audio/mp4' || file.type === 'audio/x-m4a')) {
      setAudioFile(file);
      setAudioDurationSec(null);

      try {
        const url = URL.createObjectURL(file);
        const audio = new Audio();
        audio.preload = 'metadata';
        audio.src = url;
        audio.onloadedmetadata = () => {
          setAudioDurationSec(Number.isFinite(audio.duration) ? audio.duration : null);
          URL.revokeObjectURL(url);
        };
        audio.onerror = () => {
          setAudioDurationSec(null);
          URL.revokeObjectURL(url);
        };
      } catch {
        setAudioDurationSec(null);
      }

      setValidationErrors(prev => ({ ...prev, audioFile: false }));
    } else {
      alert('Please upload an MP3 or M4A file');
    }
  };

  const handleFileDelete = () => {
    setAudioFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleQuestionChange = (value) => {
    // Prevent exceeding max length
    if (value.length > VALIDATION_RULES.question.max) {
      return;
    }
    const updatedQuizzes = [...quizzes];
    updatedQuizzes[currentQuizIndex].question = value;
    setQuizzes(updatedQuizzes);
    setValidationErrors(prev => {
      const quizErrors = prev.quizErrors ? prev.quizErrors.map(q => {
        if (q.index !== currentQuizIndex) return q;
        return { ...q, question: false };
      }).filter(q => !(q.question === false && q.answers === false && q.correctAnswer === false)) : [];
      return { ...prev, quizErrors };
    });
  };

  const handleAnswerChange = (letter, value) => {
    // Prevent exceeding max length
    if (value.length > VALIDATION_RULES.answer.max) {
      return;
    }
    const updatedQuizzes = [...quizzes];
    updatedQuizzes[currentQuizIndex].answers[letter] = value;
    setQuizzes(updatedQuizzes);
    setValidationErrors(prev => {
      const quiz = updatedQuizzes[currentQuizIndex];
      const answersFilled = quiz.answers.A && quiz.answers.B && quiz.answers.C && quiz.answers.D;
      const quizErrors = prev.quizErrors ? prev.quizErrors.map(q => {
        if (q.index !== currentQuizIndex) return q;
        return { ...q, answers: answersFilled ? false : q.answers };
      }).filter(q => !(q.question === false && q.answers === false && q.correctAnswer === false)) : [];
      return { ...prev, quizErrors };
    });
  };

  const handleCorrectAnswerSelect = (letter) => {
    const updatedQuizzes = [...quizzes];
    updatedQuizzes[currentQuizIndex].correctAnswer = letter;
    setQuizzes(updatedQuizzes);
    setValidationErrors(prev => {
      const quizErrors = prev.quizErrors ? prev.quizErrors.map(q => {
        if (q.index !== currentQuizIndex) return q;
        return { ...q, correctAnswer: false };
      }).filter(q => !(q.question === false && q.answers === false && q.correctAnswer === false && q.hint === false)) : [];
      return { ...prev, quizErrors };
    });
  };

  const handleHintChange = (value) => {
    // Prevent exceeding max length
    if (value.length > VALIDATION_RULES.hint.max) {
      return;
    }
    const updatedQuizzes = [...quizzes];
    updatedQuizzes[currentQuizIndex].hint = value;
    setQuizzes(updatedQuizzes);
    setValidationErrors(prev => {
      const quizErrors = prev.quizErrors ? prev.quizErrors.map(q => {
        if (q.index !== currentQuizIndex) return q;
        return { ...q, hint: false };
      }).filter(q => !(q.question === false && q.answers === false && q.correctAnswer === false && q.hint === false)) : [];
      return { ...prev, quizErrors };
    });
  };

  const handleAddQuiz = () => {
    const newQuiz = {
      id: quizzes.length + 1,
      question: '',
      answers: { A: '', B: '', C: '', D: '' },
      correctAnswer: '',
      hint: ''
    };
    setQuizzes([...quizzes, newQuiz]);
    setCurrentQuizIndex(quizzes.length);
  };

  const handleRequestDeleteQuiz = (index) => {
    if (quizzes.length <= 1) return;
    setPendingDeleteIndex(index);
    setShowDeleteQuizModal(true);
  };

  const handleConfirmDeleteQuiz = () => {
    if (pendingDeleteIndex === null) {
      setShowDeleteQuizModal(false);
      return;
    }
    const updatedQuizzes = quizzes.filter((_, idx) => idx !== pendingDeleteIndex);
    setQuizzes(updatedQuizzes);
    const newIndex = Math.max(0, Math.min(currentQuizIndex, updatedQuizzes.length - 1));
    setCurrentQuizIndex(newIndex);
    setPendingDeleteIndex(null);
    setShowDeleteQuizModal(false);
  };

  const handleCancelDeleteQuiz = () => {
    setPendingDeleteIndex(null);
    setShowDeleteQuizModal(false);
  };

  const handlePrevQuiz = () => {
    if (currentQuizIndex > 0) {
      setCurrentQuizIndex(currentQuizIndex - 1);
    }
  };

  const handleNextQuiz = () => {
    if (currentQuizIndex < quizzes.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    }
  };

  const formatMMSS = (totalSeconds) => {
    const s = Math.max(0, Math.floor(totalSeconds || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  };

  const estimatePublishSeconds = () => {
    if (!audioDurationSec || !Number.isFinite(audioDurationSec) || audioDurationSec <= 0) {
      return 45;
    }
    // Offline Whisper is usually faster than realtime; keep a conservative estimate for UX.
    const est = Math.round(audioDurationSec * 0.35 + 10);
    return Math.max(20, Math.min(est, 8 * 60));
  };

  const handlePublish = async () => {
    setSubmitError(null);
    const errors = {
      title: false,
      audioFile: false,
      category: false,
      region: false,
      quizErrors: [],
      allowCommunity: false
    };
    
    let hasErrors = false;
    
    // Validate title with length and content checks
    const titleValidation = validateTextInput(title, VALIDATION_RULES.title);
    if (!titleValidation.valid) {
      errors.title = true;
      hasErrors = true;
    }
    
    if (!audioFile) {
      errors.audioFile = true;
      hasErrors = true;
    }
    if (!category) {
      errors.category = true;
      hasErrors = true;
    }
    if (!region) {
      errors.region = true;
      hasErrors = true;
    }
    if (!allowCommunity) {
      errors.allowCommunity = true;
      hasErrors = true;
    }
    
    // Validate quiz fields with detailed checks
    for (let i = 0; i < quizzes.length; i++) {
      const quiz = quizzes[i];
      const quizError = {
        index: i,
        question: false,
        answers: false,
        correctAnswer: false,
        hint: false
      };
      
      // Validate question
      const questionValidation = validateTextInput(quiz.question, VALIDATION_RULES.question);
      if (!questionValidation.valid) {
        quizError.question = true;
        hasErrors = true;
      }
      
      // Validate all answers
      const answerLetters = ['A', 'B', 'C', 'D'];
      for (const letter of answerLetters) {
        const answerValidation = validateTextInput(quiz.answers[letter], VALIDATION_RULES.answer);
        if (!answerValidation.valid) {
          quizError.answers = true;
          hasErrors = true;
          break;
        }
      }
      
      // Validate hint
      const hintValidation = validateTextInput(quiz.hint, VALIDATION_RULES.hint);
      if (!hintValidation.valid) {
        quizError.hint = true;
        hasErrors = true;
      }
      
      if (!quiz.correctAnswer) {
        quizError.correctAnswer = true;
        hasErrors = true;
      }
      
      if (quizError.question || quizError.answers || quizError.correctAnswer || quizError.hint) {
        errors.quizErrors.push(quizError);
      }
    }
    
    if (hasErrors) {
      setValidationErrors(errors);
      if (errors.quizErrors.length > 0) {
        setCurrentQuizIndex(errors.quizErrors[0].index);
      }
      return;
    }

    setValidationErrors({ title: false, audioFile: false, category: false, region: false, quizErrors: [], allowCommunity: false });
    
    try {
      setIsSubmitting(true);
      setSubmitError(null);

      const controller = new AbortController();
      publishAbortRef.current = controller;

      const estimated = estimatePublishSeconds();
      setPublishEstimatedSec(estimated);
      setPublishElapsedSec(0);

      if (publishTimerRef.current) clearInterval(publishTimerRef.current);
      publishTimerRef.current = setInterval(() => {
        setPublishElapsedSec((prev) => prev + 1);
      }, 1000);
      
      const formData = new FormData();
      // Sanitize all text inputs before sending
      formData.append('title', sanitizeInput(title));
      formData.append('audio', audioFile);
      formData.append('region', region);
      formData.append('category', category.toUpperCase());
      formData.append('userID', '1');
      
      const quizData = quizzes.map(quiz => {
        const correctMap = { 'A': 1, 'B': 2, 'C': 3, 'D': 4 };
        return {
          question: sanitizeInput(quiz.question),
          option1: sanitizeInput(quiz.answers.A),
          option2: sanitizeInput(quiz.answers.B),
          option3: sanitizeInput(quiz.answers.C),
          option4: sanitizeInput(quiz.answers.D),
          correct: correctMap[quiz.correctAnswer],
          hint: sanitizeInput(quiz.hint)
        };
      });
      
      formData.append('quiz', JSON.stringify(quizData));
      
      await createStory(formData, { signal: controller.signal });
      
      setShowSuccessModal(true);
    } catch (error) {
      if (error?.name === 'AbortError') {
        setSubmitError('Publishing canceled');
      } else {
        console.error('Error publishing story:', error);
        setSubmitError(error.message || 'Failed to publish story. Please try again.');
      }
    } finally {
      setIsSubmitting(false);

      if (publishTimerRef.current) {
        clearInterval(publishTimerRef.current);
        publishTimerRef.current = null;
      }
      publishAbortRef.current = null;
    }
  };

  const handleCancelPublish = () => {
    if (publishAbortRef.current) {
      publishAbortRef.current.abort();
    }
  };

  const handleConfirmExit = () => {
    setShowExitModal(false);
    setHasChanges(false);
    if (pendingNavigation === 'back') {
      navigate(-1);
    } else if (pendingNavigation) {
      navigate(pendingNavigation);
    } else {
      navigate('/');
    }
    setPendingNavigation(null);
  };

  const handleCancelExit = () => {
    setShowExitModal(false);
    setPendingNavigation(null);
  };

  const handleSuccessHome = () => {
    setShowSuccessModal(false);
    setHasChanges(false);
    navigate('/');
  };

  const handleSuccessAddNew = () => {
    setTitle('');
    setAudioFile(null);
    setCategory('');
    setRegion('');
    setAllowCommunity(false);
    setQuizzes([{
      id: 1,
      question: '',
      answers: { A: '', B: '', C: '', D: '' },
      correctAnswer: '',
      hint: ''
    }]);
    setCurrentQuizIndex(0);
    setShowSuccessModal(false);
    setHasChanges(false);
    setSubmitError(null);
    setValidationErrors({ title: false, audioFile: false, category: false, region: false, quizErrors: [], allowCommunity: false });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setTimeout(() => {
      try {
        if (questionInputRef.current) {
          questionInputRef.current.style.height = 'auto';
        }
        if (hintInputRef.current) {
          hintInputRef.current.style.height = 'auto';
        }
        ['A', 'B', 'C', 'D'].forEach((letter) => {
          const el = answerInputRefs.current[letter];
          if (el) el.style.height = 'auto';
        });
      } catch (err) {
        // swallow any DOM errors silently
      }
    }, 0);
  };

  const currentQuiz = quizzes[currentQuizIndex];
  const currentQuizError = validationErrors.quizErrors.find(e => e.index === currentQuizIndex) || {};

  return (
    <div className="upload-container">
      <div className="upload-content">
        {/* Left Section */}
        <div className="left-section">
          <h1 className="upload-section-header mb-0">
            Upload your story and create your own quiz
          </h1>

          {/* Title Input */}
          <div className="title-section">
            <div className="title-label">Story Title:</div>
            <input
              type="text"
              className={`title-input ${validationErrors.title ? 'error' : ''}`}
              placeholder="Enter your story title..."
              value={title}
              onChange={(e) => { 
                const value = e.target.value;
                // Prevent exceeding max length
                if (value.length > VALIDATION_RULES.title.max) {
                  return;
                }
                // Remove dangerous characters in real-time
                const cleaned = value.replace(/[<>]/g, '');
                setTitle(cleaned); 
                setValidationErrors(prev => ({ ...prev, title: false }));
                setSubmitError(null);
              }}
              maxLength={VALIDATION_RULES.title.max}
            />
            <ErrorSlot show={validationErrors.title} className="shadow-main">
              Please enter a valid story title (min {VALIDATION_RULES.title.min}, max {VALIDATION_RULES.title.max} characters)
            </ErrorSlot>
          </div>

          {/* File Upload */}
          <div 
            className={`upload-box ${validationErrors.audioFile ? 'error' : ''}`}
            onClick={(e) => {
              // If user clicked the small delete button, don't open file picker
              if (e.target.closest && e.target.closest('.delete-btn')) return;
              // Otherwise open the file picker to allow replacing the audio
              fileInputRef.current?.click();
            }}
            style={{ cursor: 'pointer' }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp3,.m4a,audio/mpeg,audio/mp4,audio/x-m4a"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
            
            {audioFile ? (
              <>
                <button className="delete-btn" onClick={handleFileDelete}>
                  Delete
                </button>
                <div className="file-preview">
                  <i className="bi bi-file-earmark-music file-icon"></i>
                  <div className="file-name">{audioFile.name}</div>
                </div>
              </>
            ) : (
              <>
                <i className="bi bi-cloud-arrow-up upload-icon"></i>
                <div className="upload-text">Upload your story</div>
                <div className="upload-format">Accepted format: mp3, m4a</div>
              </>
            )}
          </div>
          <ErrorSlot show={validationErrors.audioFile} className="shadow-main">
            Please upload an audio file
          </ErrorSlot>

          {/* Category Selection */}
          <div className="category-section">
            <div className="category-label">Select category:</div>
            <div className="category-buttons">
              <button
                className={`category-btn ${category === 'food' ? 'active' : ''} ${validationErrors.category && !category ? 'error' : ''}`}
                onClick={() => { setCategory('food'); setValidationErrors(prev => ({ ...prev, category: false })); }}
              >
                Food
              </button>
              <button
                className={`category-btn ${category === 'history' ? 'active' : ''} ${validationErrors.category && !category ? 'error' : ''}`}
                onClick={() => { setCategory('history'); setValidationErrors(prev => ({ ...prev, category: false })); }}
              >
                History
              </button>
            </div>
            <ErrorSlot show={validationErrors.category} className="shadow-main">
              Please select a category
            </ErrorSlot>
          </div>

          {/* Region Selection */}
          <div className="region-section">
            <div className="region-label">Select Region:</div>
            <div className={`region-select-wrapper ${validationErrors.region ? 'error' : ''}`}>
              <select
                className="region-select"
                value={region}
                onChange={(e) => { setRegion(e.target.value); setValidationErrors(prev => ({ ...prev, region: false })); }}
              >
                <option value="">Select a region</option>
                {regionsLoading && (
                  <option value="" disabled>Loading regions...</option>
                )}
                {regionsError && (
                  <option value="" disabled>Error loading regions</option>
                )}
                {!regionsLoading && !regionsError && regions.map((r) => (
                  <option key={r.id} value={r.name}>{r.name}</option>
                ))}
              </select>
              <i className="bi bi-list region-icon"></i>
            </div>
            <ErrorSlot show={validationErrors.region} className="shadow-main">
              Please select a region
            </ErrorSlot>
          </div>
          {/* Submit error (full-width) - removed to avoid global validation banners; field-level errors are shown instead */}

          {/* Publish Section */}
          <div className="publish-section">
            <button 
              className="publish-btn"
              onClick={handlePublish}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Publishing...' : 'Publish'}
            </button>
            <div className="community-stack">
              <div className={`community-checkbox ${validationErrors.allowCommunity ? 'error' : ''}`}>
                <input
                  type="checkbox"
                  className="checkbox-input"
                  checked={allowCommunity}
                  onChange={(e) => { setAllowCommunity(e.target.checked); setValidationErrors(prev => ({ ...prev, allowCommunity: false })); }}
                  aria-label="Allow community"
                  aria-invalid={validationErrors.allowCommunity}
                />
                <div className="community-label">Allow community</div>
                <div className="info-icon" aria-label="info about sharing">
                  <i className="bi bi-info"></i>
                  <span className="tooltip">We must have your authorization in order to share the content</span>
                </div>
              </div>

              <ErrorSlot show={validationErrors.allowCommunity} className="shadow-main publish-allow-error">
                You must allow community to publish
              </ErrorSlot>
            </div>
          </div>

          <ErrorSlot show={!!submitError && !isSubmitting} className="shadow-main submit-error">
            {submitError || ' '}
          </ErrorSlot>
        </div>

        {/* Right Section - Quiz */}
        <div className="right-section">
          <div className="quiz-container">

          <h2 className="section-header mt-2 mb-0">
            Quiz {currentQuizIndex + 1}/{quizzes.length}
          </h2>

            {/* Question */}
            <div className={`question-box ${currentQuizError.question ? 'error' : ''}`}>
              <textarea
                ref={questionInputRef}
                className="question-input"
                placeholder="Insert your question..."
                value={currentQuiz.question}
                onChange={(e) => handleQuestionChange(e.target.value)}
                maxLength={VALIDATION_RULES.question.max}
                onInput={(e) => autoResize(e.target)}
                rows={1}
              />
            </div>
            <ErrorSlot show={!!currentQuizError.question}>
              Please add a valid question (min {VALIDATION_RULES.question.min}, max {VALIDATION_RULES.question.max} characters)
            </ErrorSlot>

            {/* Hint Input */}
            <div className={`hint-box ${currentQuizError.hint ? 'error' : ''}`}>
              <textarea
                ref={hintInputRef}
                className="hint-input"
                placeholder="Insert hint for this question..."
                value={currentQuiz.hint}
                onChange={(e) => handleHintChange(e.target.value)}
                maxLength={VALIDATION_RULES.hint.max}
                onInput={(e) => autoResize(e.target)}
                rows={1}
              />
            </div>
            <ErrorSlot show={!!currentQuizError.hint}>
              Please add a valid hint (min {VALIDATION_RULES.hint.min}, max {VALIDATION_RULES.hint.max} characters)
            </ErrorSlot>

            {/* Answers */}
            <div className="answers-section">
              {['A', 'B', 'C', 'D'].map((letter) => (
                <div key={letter} className="answer-row">
                  <div className="answer-label">{letter}</div>
                  <textarea
                    ref={(el) => (answerInputRefs.current[letter] = el)}
                    className={`answer-input ${currentQuizError.answers && !currentQuiz.answers[letter] ? 'error' : ''}`}
                    placeholder={`Answer ${letter}`}
                    value={currentQuiz.answers[letter]}
                    onChange={(e) => handleAnswerChange(letter, e.target.value)}
                    onInput={(e) => autoResize(e.target)}
                    rows={1}
                    maxLength={VALIDATION_RULES.answer.max}
                  />
                </div>
              ))}
              <ErrorSlot show={!!currentQuizError.answers}>
                Please fill all answers (min {VALIDATION_RULES.answer.min}, max {VALIDATION_RULES.answer.max} characters each)
              </ErrorSlot>
            </div>

            {/* Correct Answer Selection */}
            <div className="correct-answer-section">
              <div className="correct-top">
                <div className="correct-label">Select one as correct</div>
                <div className="correct-options">
                  {['A', 'B', 'C', 'D'].map((letter) => (
                    <button
                      key={letter}
                      className={`correct-btn ${currentQuiz.correctAnswer === letter ? 'active' : ''} ${currentQuizError.correctAnswer ? 'error' : ''}`}
                      onClick={() => handleCorrectAnswerSelect(letter)}
                    >
                      {letter}
                    </button>
                  ))}
                </div>
              </div>
              <ErrorSlot show={!!currentQuizError.correctAnswer} className="correct-error">
                Please select the correct answer
              </ErrorSlot>
            </div>

            {/* Quiz Actions */}
            <div className="quiz-actions">
              <button 
                className="upload-quiz-nav-btn" 
                onClick={handlePrevQuiz}
                disabled={currentQuizIndex === 0}
                title="Previous quiz"
              >
                <i className="bi bi-chevron-left"></i>
              </button>
              <button 
                className="upload-quiz-nav-btn" 
                onClick={handleNextQuiz}
                disabled={currentQuizIndex === quizzes.length - 1}
                title="Next quiz"
              >
                <i className="bi bi-chevron-right"></i>
              </button>
              {quizzes.length > 1 && (
                <button className="quiz-delete-btn" onClick={() => handleRequestDeleteQuiz(currentQuizIndex)} title="Delete quiz">
                  <i className="bi bi-trash"></i>
                </button>
              )}
              {showDeleteQuizModal && pendingDeleteIndex === currentQuizIndex && (
                <div className="inline-confirm" ref={inlineConfirmRef}>
                  <div className="inline-text">Delete this quiz?</div>
                  <div className="inline-actions">
                    <button className="inline-delete" onClick={handleConfirmDeleteQuiz}>Delete</button>
                    <button className="inline-cancel" onClick={handleCancelDeleteQuiz}>Cancel</button>
                  </div>
                </div>
              )}
              <button className="quiz-add-btn" onClick={handleAddQuiz} title="Add quiz">
                <i className="bi bi-plus-lg"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Exit Confirmation Modal */}
      <ExitConfirmModal 
        isOpen={showExitModal}
        onConfirm={handleConfirmExit}
        onCancel={handleCancelExit}
      />

      {/* Publishing Overlay */}
      {isSubmitting && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-content publishing-modal">
            <div className="publishing-icon">
              <i className="bi bi-cloud-arrow-up-fill"></i>
            </div>
            <h2 className="modal-title">PUBLISHING...</h2>
            <p className="modal-text">
              Estimated time remaining: {formatMMSS(Math.max(0, publishEstimatedSec - publishElapsedSec))}
            </p>

            <div className="publish-progress" aria-label="Publishing progress">
              <div className="publish-progress-track">
                <div
                  className="publish-progress-fill"
                  style={{
                    width: `${Math.min(95, Math.round((publishElapsedSec / Math.max(1, publishEstimatedSec)) * 100))}%`
                  }}
                />
              </div>
            </div>

            <button type="button" className="publish-cancel-btn" onClick={handleCancelPublish}>
              Cancel Upload
            </button>
          </div>
        </div>
      )}

      {/* inline delete confirmation is rendered next to the delete button */}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal-content success-modal">
            <div className="success-icon">
              <i className="bi bi-check-circle-fill"></i>
            </div>
            <h2 className="modal-title">PUBLISHED!</h2>
            <p className="modal-text">Your story has been successfully uploaded</p>
            <div className="modal-buttons">
              <button className="modal-btn" onClick={handleSuccessHome}>
                Home
              </button>
              <button className="modal-btn primary" onClick={handleSuccessAddNew}>
                Add New
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Upload;
