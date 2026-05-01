import '../style/Modal.css';
import '../style/CorrectAnswersModal.css';

function CorrectAnswersModal({ isOpen, quizzes, userAnswers, getAnswerText, onClose, onRetry, onBackToRegion }) {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content answers-modal">
        <div className="modal-header">
          <h2>Correct Answers</h2>
          <button className="modal-close-btn" onClick={onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="modal-body answers-body">
          <div className="answers-list">
            {quizzes.map((quiz, index) => {
              const userAnswer = userAnswers[index];
              const isCorrect = userAnswer === quiz.correct;
              
              return (
                <div key={quiz.id} className={`answer-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                  <div className="answer-header">
                    <span className="quiz-number">Quiz {index + 1}</span>
                    <span className={`answer-status ${isCorrect ? 'correct' : 'incorrect'}`}>
                      <i className={`bi ${isCorrect ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}`}></i>
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>
                  <p className="answer-question">{quiz.question}</p>
                  <div className="answer-details">
                    <div className="answer-row correct-answer">
                      <span className="answer-label">Correct:</span>
                      <span className="answer-value">{getAnswerText(quiz, quiz.correct)}</span>
                    </div>
                    {!isCorrect && (
                      <div className="answer-row submitted-answer">
                        <span className="answer-label">Your answer:</span>
                        <span className="answer-value">
                          {userAnswer ? getAnswerText(quiz, userAnswer) : 'Not answered'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="modal-footer answers-footer">
          <button className="btn btn-outline-option" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default CorrectAnswersModal;
