import { useEffect, useState } from 'react';
import { getRegionInfo } from '../api/api.mjs';
import '../style/Modal.css';
import '../style/AboutDialectModal.css';

function AboutDialectModal({ region, onClose }) {
  const [regionInfo, setRegionInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (region) {
      loadRegionInfo();
    }
  }, [region]);

  const loadRegionInfo = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getRegionInfo(region);
      setRegionInfo(data);
    } catch (err) {
      setError(err.message || 'Error loading region information');
    } finally {
      setLoading(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content dialect-modal">
        <div className="modal-header">
          <h2>About This Dialect</h2>
          <button className="modal-close-btn" onClick={onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="modal-body">
          {loading && (
            <div className="loading-state">
              <i className="bi bi-hourglass-split"></i>
              <p>Loading information...</p>
            </div>
          )}

          {error && (
            <div className="error-state">
              <i className="bi bi-exclamation-triangle"></i>
              <p>{error}</p>
            </div>
          )}

          {regionInfo && !loading && !error && (
            <div className="dialect-info mt-3">
              <h3>{regionInfo.name}</h3>
              <div className="dialect-description">
                <p>{regionInfo.description}</p>
              </div>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline-option" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutDialectModal;
