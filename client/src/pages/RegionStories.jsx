import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router';
import { Form } from 'react-bootstrap';
import { getStoriesByRegion } from '../api/api.mjs';
import AboutDialectModal from '../components/AboutDialectModal';
import DictionaryModal from '../components/DictionaryModal';
import '../style/RegionStories.css';

// Mappa per gestire correttamente i nomi delle regioni con apostrofi
const REGION_SLUG_TO_NAME = {
  'valle-d\'aosta': "Valle d'Aosta",
  'valle-d-aosta': "Valle d'Aosta",
  'valle-daosta': "Valle d'Aosta"
};

function RegionStories() {
  const { region } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Determine category from URL path
  const category = location.pathname.startsWith('/history') ? 'HISTORY' : 'FOOD';
  
  const [stories, setStories] = useState([]);
  const [filteredStories, setFilteredStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title'); // title, date, status
  const [filterBy, setFilterBy] = useState('all'); // all, completed, viewed, new
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showDictionaryModal, setShowDictionaryModal] = useState(false);

  useEffect(() => {
    loadStories();
  }, [region, category]);

  useEffect(() => {
    filterAndSortStories();
  }, [stories, searchTerm, sortBy, filterBy]);

  const loadStories = async () => {
    try {
      setLoading(true);
      setError(null);
      // Convert region name from URL slug to full name
      // e.g. "friuli venezia-giulia" -> "Friuli Venezia Giulia"
      // Special handling for regions with apostrophes
      const regionName = REGION_SLUG_TO_NAME[region.toLowerCase()] || 
        region
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
      
      const data = await getStoriesByRegion(regionName, category);
      setStories(data);
    } catch (err) {
      setError(err.message || 'Error loading stories');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortStories = () => {
    let result = [...stories];

    // Search filter
    if (searchTerm) {
      result = result.filter(story =>
        story.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (filterBy !== 'all') {
      result = result.filter(story => {
        if (filterBy === 'completed') return story.completed;
        if (filterBy === 'viewed') return story.viewed && !story.completed;
        if (filterBy === 'new') return !story.viewed && !story.completed;
        return true;
      });
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else if (sortBy === 'date') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sortBy === 'status') {
        // Completed first, then viewed, then new
        const statusOrder = { completed: 0, viewed: 1, new: 2 };
        const aStatus = a.completed ? 'completed' : (a.viewed ? 'viewed' : 'new');
        const bStatus = b.completed ? 'completed' : (b.viewed ? 'viewed' : 'new');
        return statusOrder[aStatus] - statusOrder[bStatus];
      }
      return 0;
    });

    setFilteredStories(result);
  };

  const getStoryStatus = (story) => {
    if (story.completed) return 'completed';
    if (story.viewed) return 'viewed';
    return 'new';
  };

  const handleStoryClick = (storyId) => {
    navigate(`/story/${storyId}`);
  };

  const getCategoryTitle = () => {
    return category === 'HISTORY' ? 'History' : 'Food';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="region-stories-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading stories...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="region-stories-page">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button className="btn btn-dark" onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="region-stories-page">
      <div className="region-stories-header">
        <h1 className="page-title shadow-main">
          {region
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')}{' '}
          - {getCategoryTitle()}
        </h1>
        <div className="region-actions">
          <button className="btn btn-outline-dark" onClick={() => setShowDictionaryModal(true)}>
            <i className="bi bi-book-fill"></i> Dialect Words
          </button>
          <button className="btn btn-outline-dark" onClick={() => setShowAboutModal(true)}>
            <i className="bi bi-info-circle-fill"></i> About This Dialect
          </button>
        </div>
      </div>

      {stories.length > 0 && (
        <div className="filters-bar">
          <div className="search-box">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <Form.Select 
              value={filterBy} 
              onChange={(e) => setFilterBy(e.target.value)}
              className="filter-select"
            >
              <option value="all">All stories</option>
              <option value="new">Not started</option>
              <option value="viewed">Viewed</option>
              <option value="completed">Completed</option>
            </Form.Select>
            <Form.Select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="title">Sort by title</option>
              <option value="date">Sort by date</option>
              <option value="status">Sort by status</option>
            </Form.Select>
          </div>
        </div>
      )}

      {filteredStories.length === 0 ? (
        <div className="no-stories">
          <i className="bi bi-inbox"></i>
          <p>
            {searchTerm || filterBy !== 'all'
              ? 'No stories found with the selected filters'
              : 'No stories available for this region'}
          </p>
        </div>
      ) : (
        <div className="stories-list">
          {filteredStories.map((story, index) => {
            const status = getStoryStatus(story);
            return (
              <div
                key={story.id}
                className={`story-item status-${status}`}
                onClick={() => handleStoryClick(story.id)}
              >
                <div className="story-left">
                  <div className="story-number">{index + 1}</div>
                  <div className="story-info">
                    <h3 className="story-title">{story.title}</h3>
                    <div className="story-details">
                      <span className="story-date">
                        <i className="bi bi-calendar3"></i> {formatDate(story.createdAt)}
                      </span>
                      <span className="story-quizzes">
                        <i className="bi bi-question-circle"></i> {story.quiz.length} {story.quiz.length === 1 ? 'quiz' : 'quizzes'}
                      </span>
                      {(story.completed && story.score !== null) ? (
                        <span className="story-score">
                          <i className="bi bi-star-fill"></i> Score: {story.score}/{story.quiz.length}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
                <div className="story-right">
                  <span className={`status-badge status-${status}`}>
                    {status === 'completed' && (
                      <><i className="bi bi-check-circle-fill"></i> Completed</>
                    )}
                    {status === 'viewed' && (
                      <><i className="bi bi-eye-fill"></i> Viewed</>
                    )}
                    {status === 'new' && (
                      <><i className="bi bi-circle"></i> New</>
                    )}
                  </span>
                  <i className="bi bi-chevron-right"></i>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {showAboutModal && (
        <AboutDialectModal 
          region={region.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} 
          onClose={() => setShowAboutModal(false)} 
        />
      )}
      
      {showDictionaryModal && (
        <DictionaryModal 
          region={region.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} 
          onClose={() => setShowDictionaryModal(false)} 
        />
      )}
    </div>
  );
}

export default RegionStories;
