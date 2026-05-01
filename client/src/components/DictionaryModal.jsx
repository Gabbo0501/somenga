import { useEffect, useState } from 'react';
import { getDictionaryWords } from '../api/api.mjs';
import '../style/Modal.css';
import '../style/DictionaryModal.css';

function DictionaryModal({ region, onClose }) {
  const [words, setWords] = useState([]);
  const [filteredWords, setFilteredWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('word');

  useEffect(() => {
    if (region) {
      loadDictionary();
    }
  }, [region]);

  useEffect(() => {
    filterAndSortWords();
  }, [words, searchTerm, sortBy]);

  const loadDictionary = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getDictionaryWords(region);
      setWords(data);
    } catch (err) {
      setError(err.message || 'Error loading dictionary');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortWords = () => {
    let result = [...words];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(w => 
        w.word.toLowerCase().includes(term) || 
        w.translation.toLowerCase().includes(term)
      );
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'word') {
        return a.word.localeCompare(b.word);
      } else {
        return a.translation.localeCompare(b.translation);
      }
    });

    setFilteredWords(result);
  };

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content dictionary-modal">
        <div className="modal-header">
          <h2>Dialect Dictionary - {region}</h2>
          <button className="modal-close-btn" onClick={onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="modal-body">
          {loading && (
            <div className="loading-state">
              <i className="bi bi-hourglass-split"></i>
              <p>Loading dictionary...</p>
            </div>
          )}

          {error && (
            <div className="error-state">
              <i className="bi bi-exclamation-triangle"></i>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="dictionary-controls">
                <div className="search-box">
                  <i className="bi bi-search"></i>
                  <input
                    type="text"
                    placeholder="Search word or translation..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <div className="sort-controls">
                  <label>Sort by:</label>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="filter-select"
                  >
                    <option value="word">Dialect Word</option>
                    <option value="translation">Translation</option>
                  </select>
                </div>
              </div>

              <div className="dictionary-list">
                <div className="results-count">
                  {filteredWords.length} {filteredWords.length === 1 ? 'word' : 'words'} found
                </div>
                
                {filteredWords.length === 0 ? (
                  <div className="empty-state">
                    <i className="bi bi-book"></i>
                    <p>No words found</p>
                  </div>
                ) : (
                  <div className="words-table">
                    <div className="table-header">
                      <div className="col-word">Dialect Word</div>
                      <div className="col-translation">Translation</div>
                    </div>
                    <div className="table-body">
                      {filteredWords.map((word) => (
                        <div key={word.id} className="word-row">
                          <div className="col-word">{word.word}</div>
                          <div className="col-translation">{word.translation}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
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

export default DictionaryModal;
