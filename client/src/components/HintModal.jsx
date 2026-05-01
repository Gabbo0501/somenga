import '../style/Modal.css';
import '../style/HintModal.css';

function HintModal({ isOpen, hint, onClose }) {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content hint-modal">
        <button className="modal-close-btn hint-close" onClick={onClose}>
          <i className="bi bi-x-lg"></i>
        </button>
        <div className="hint-content">
          <div className="hint-icon">
            <i className="bi bi-lightbulb-fill"></i>
          </div>
          <h2 className="hint-title">Hint</h2>
          <p className="hint-text">{hint}</p>
        </div>
      </div>
    </div>
  );
}

export default HintModal;
