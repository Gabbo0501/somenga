import '../style/Modal.css';

function ExitConfirmModal({ isOpen, onConfirm, onCancel, context = 'upload' }) {
  if (!isOpen) return null;

  const getContent = () => {
    switch (context) {
      case 'quiz':
        return {
          title: 'Are you sure you want to leave?',
          text: 'If you exit now, your quiz progress will be lost and your answers will not be saved.'
        };
      case 'upload':
      default:
        return {
          title: 'Are you sure you want to leave?',
          text: 'If you exit now, your current upload will be discarded and all changes will be lost.'
        };
    }
  };

  const content = getContent();

  return (
    <div className="modal-overlay">
      <div className="modal-content exit-modal">
        <div className="exit-icon">
          <i className="bi bi-exclamation-triangle-fill"></i>
        </div>
        <h2 className="modal-title">{content.title}</h2>
        <p className="modal-text">{content.text}</p>
        <div className="modal-buttons">
          <button className="modal-btn" onClick={onConfirm}>
            Exit
          </button>
          <button className="modal-btn primary" onClick={onCancel}>
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExitConfirmModal;
