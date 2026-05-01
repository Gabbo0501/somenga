import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router';
import { getStoryById, submitQuizResults } from '../api/api.mjs';
import ExitConfirmModal from '../components/ExitConfirmModal';
import HintModal from '../components/HintModal';
import CorrectAnswersModal from '../components/CorrectAnswersModal';
import AboutDialectModal from '../components/AboutDialectModal';
import DictionaryModal from '../components/DictionaryModal';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../style/Quiz.css';
import '../style/Modal.css';

function Quiz() {
  const { storyId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Quiz state
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [missedQuizzes, setMissedQuizzes] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Modal states
  const [showExitModal, setShowExitModal] = useState(false);
  const [showHintModal, setShowHintModal] = useState(false);
  const [showAnswersModal, setShowAnswersModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showDictionaryModal, setShowDictionaryModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);
  
  // Current hint
  const [currentHint, setCurrentHint] = useState('');

  useEffect(() => {
    loadStory();
  }, [storyId]);

  // Warn user before leaving page
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!quizCompleted && Object.keys(selectedAnswers).length > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [quizCompleted, selectedAnswers]);

  // Intercept navigation via links and back button
  useEffect(() => {
    const handleClick = (e) => {
      // Check if quiz is in progress with answers
      if (quizCompleted || Object.keys(selectedAnswers).length === 0) {
        return;
      }

      // Check for back button click
      const backButton = e.target.closest('.nav-back-icon');
      if (backButton) {
        e.preventDefault();
        e.stopPropagation();
        setPendingNavigation('back');
        setShowExitModal(true);
        return;
      }

      // Check for link click (home icon, brand)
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
  }, [quizCompleted, selectedAnswers, location.pathname]);

  const loadStory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getStoryById(storyId);
      setStory(data);
      
      const initialAnswers = {};
      data.quiz.forEach((_, index) => {
        initialAnswers[index] = null;
      });
      setSelectedAnswers(initialAnswers);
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

  const handleAnswerSelect = (answerIndex) => {
    if (quizCompleted) return;
    
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuizIndex]: answerIndex
    }));
  };

  const handleNext = () => {
    if (currentQuizIndex < story.quiz.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentQuizIndex > 0) {
      setCurrentQuizIndex(prev => prev - 1);
    }
  };

  const handleConfirm = async () => {
    // Calculate score
    let correctCount = 0;
    const missed = [];
    
    story.quiz.forEach((quiz, index) => {
      const selectedAnswer = selectedAnswers[index];
      if (selectedAnswer === quiz.correct) {
        correctCount++;
      } else {
        missed.push({
          quizIndex: index + 1,
          question: quiz.question,
          correctAnswer: getAnswerText(quiz, quiz.correct),
          submittedAnswer: selectedAnswer ? getAnswerText(quiz, selectedAnswer) : 'Not answered'
        });
      }
    });
    
    setScore(correctCount);
    setMissedQuizzes(missed);
    setQuizCompleted(true);
    
    // Submit results to backend
    try {
      setIsSubmitting(true);
      await submitQuizResults(storyId, correctCount, story.quiz.length);
    } catch (err) {
      console.error('Error submitting quiz results:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getAnswerText = (quiz, answerIndex) => {
    switch (answerIndex) {
      case 1: return quiz.option1;
      case 2: return quiz.option2;
      case 3: return quiz.option3;
      case 4: return quiz.option4;
      default: return '';
    }
  };

  const handleRetry = () => {
    const initialAnswers = {};
    story.quiz.forEach((_, index) => {
      initialAnswers[index] = null;
    });
    setSelectedAnswers(initialAnswers);
    setCurrentQuizIndex(0);
    setQuizCompleted(false);
    setScore(0);
    setMissedQuizzes([]);
  };

  const handleBackToRegion = () => {
    const category = story.category === 'HISTORY' ? 'history' : 'food';
    navigate(`/${category}/${story.region}`);
  };

  const handleShowHint = () => {
    setCurrentHint(story.quiz[currentQuizIndex].hint);
    setShowHintModal(true);
  };

  const handleExitConfirm = () => {
    setShowExitModal(false);
    if (pendingNavigation === 'back') {
      navigate(-1);
    } else if (pendingNavigation) {
      navigate(pendingNavigation);
    } else {
      navigate(`/story/${storyId}`);
    }
    setPendingNavigation(null);
  };

  const handleExitCancel = () => {
    setShowExitModal(false);
    setPendingNavigation(null);
  };

  // Check if all questions have been answered
  const allAnswered = story?.quiz.every((_, index) => selectedAnswers[index] !== null);
  const isLastQuestion = story && currentQuizIndex === story.quiz.length - 1;
  const isFirstQuestion = currentQuizIndex === 0;

  if (loading) {
    return (
      <div className="quiz-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="quiz-page">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button className="btn btn-dark" onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  if (!story || !story.quiz || story.quiz.length === 0) {
    return (
      <div className="quiz-page">
        <div className="error-container">
          <h2>No Quiz Available</h2>
          <p>This story doesn't have any quizzes yet.</p>
          <button className="btn btn-dark" onClick={() => navigate(`/story/${storyId}`)}>Back to Story</button>
        </div>
      </div>
    );
  }

  const currentQuiz = story.quiz[currentQuizIndex];

  return (
    <div className="quiz-page">
      <div className="quiz-content">
        {/* Left side - Illustration */}
        <div className="quiz-left-side">
          <h2 className="quiz-title shadow-main">Quiz Time</h2>
          <img src={`/images/quiz${story.category === 'FOOD' ? '2' : ''}.png`} alt="quiz illustration" className="quiz-illustration-img" />
        </div>

        {/* Right side - Quiz card */}
        <div className="quiz-right-side">
          <div className="quiz-card">
            {!quizCompleted ? (
              <>
                {/* Quiz progress */}
                <div className="quiz-progress">
                  {currentQuizIndex + 1}/{story.quiz.length}
                </div>

                {/* Question */}
                <div className="quiz-question">
                  <h3 className="question-phrase">{currentQuiz.question}</h3>
                </div>

                {/* Answer options */}
                <div className="quiz-options">
                  {[1, 2, 3, 4].map(optionNum => (
                    <button
                      key={optionNum}
                      className={`quiz-option ${selectedAnswers[currentQuizIndex] === optionNum ? 'selected' : ''}`}
                      onClick={() => handleAnswerSelect(optionNum)}
                    >
                      {getAnswerText(currentQuiz, optionNum)}
                    </button>
                  ))}
                </div>

                {/* Navigation buttons */}
                <div className="quiz-navigation">
                  {!isFirstQuestion && (
                    <button className="quiz-nav-btn" onClick={handleBack}>
                      Back
                    </button>
                  )}
                  <button className="quiz-nav-btn" onClick={handleShowHint}>
                    Hint
                  </button>
                  {isLastQuestion ? (
                    <button 
                      className={`quiz-nav-btn ${!allAnswered ? 'disabled' : ''}`}
                      onClick={handleConfirm}
                      disabled={!allAnswered || isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Confirm'}
                    </button>
                  ) : (
                    <button className="quiz-nav-btn confirm-btn" onClick={handleNext}>
                      Next
                    </button>
                  )}
                </div>
              </>
            ) : (
              /* Results screen */
              <div className="quiz-results">
                <div className='mb-5'>
                <h3 className="results-title">You scored {score}/{story.quiz.length}</h3>
                {missedQuizzes.length > 0 && (
                  <p className="results-missed">You missed quiz {missedQuizzes.map(m => m.quizIndex).join(', ')}</p>
                )}
                </div>
                
                <div className="results-actions">
                  <button className="results-btn" onClick={() => setShowAnswersModal(true)}>
                    See Correct Answers
                  </button>
                  <button className="results-btn" onClick={handleRetry}>
                    Retry
                  </button>
                  <button className="results-btn" onClick={handleBackToRegion}>
                    Back to Region
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom action buttons */}
      <div className="quiz-bottom-actions">
        <button className="action-btn secondary-action" onClick={() => setShowDictionaryModal(true)}>
          <i className="bi bi-book-fill"></i>
          Dialect Words
        </button>
        <button className="action-btn secondary-action" onClick={() => setShowAboutModal(true)}>
          <i className="bi bi-info-circle-fill"></i>
          About This Dialect
        </button>
      </div>

      {/* Modals */}
      <ExitConfirmModal
        isOpen={showExitModal}
        onConfirm={handleExitConfirm}
        onCancel={handleExitCancel}
        context="quiz"
      />

      <HintModal
        isOpen={showHintModal}
        hint={currentHint}
        onClose={() => setShowHintModal(false)}
      />

      <CorrectAnswersModal
        isOpen={showAnswersModal}
        quizzes={story.quiz}
        userAnswers={selectedAnswers}
        getAnswerText={getAnswerText}
        onClose={() => setShowAnswersModal(false)}
        onRetry={() => {
          setShowAnswersModal(false);
          handleRetry();
        }}
        onBackToRegion={() => {
          setShowAnswersModal(false);
          handleBackToRegion();
        }}
      />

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

export default Quiz;
