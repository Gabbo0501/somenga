import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { getUserStories } from '../api/api.mjs';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../style/UserProfile.css';

function UserProfile() {
  const navigate = useNavigate();
  
  // Fake user data (no real login)
  const user = {
    id: 1,
    name: 'Marco Rossi',
    email: 'marco.rossi@email.it',
    avatar: null // no avatar, will use icon
  };
  
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedStory, setExpandedStory] = useState(null);

  useEffect(() => {
    loadUserStories();
  }, []);

  const loadUserStories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUserStories(user.id);
      setStories(data);
    } catch (err) {
      setError(err.message || 'Error loading your stories');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryLabel = (category) => {
    return category === 'HISTORY' ? 'History' : 'Food';
  };

  const getCategoryIcon = (category) => {
    return category === 'HISTORY' ? 'bi-clock-history' : 'bi-egg-fried';
  };

  const getStoryStatus = (story) => {
    if (story.completed) return 'completed';
    if (story.viewed) return 'viewed';
    return 'new';
  };

  const toggleStoryExpand = (storyId) => {
    setExpandedStory(expandedStory === storyId ? null : storyId);
  };

  // Stats
  const totalStories = stories.length;
  const totalQuizzes = stories.reduce((acc, s) => acc + s.quiz.length, 0);
  const completedByOthers = stories.filter(s => s.completed).length;
  const viewedByOthers = stories.filter(s => s.viewed).length;

  if (loading) {
    return (
      <div className="user-profile-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-profile-page">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button className="btn btn-dark" onClick={loadUserStories}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="user-profile-page">
      {/* User Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          <i className="bi bi-person-fill"></i>
        </div>
        <div className="profile-info">
          <h1 className="profile-name">{user.name}</h1>
          <p className="profile-email">
            <i className="bi bi-envelope-fill"></i> {user.email}
          </p>
        </div>
      </div>

      {/* Your Stories Section */}
      <div className="my-stories-section">
        <div className="section-header">
          <h2 className="section-title shadow-main">
            <i className="bi bi-collection-fill"></i> Your Uploaded Stories
          </h2>
          <button 
            className="btn btn-outline-dark"
            onClick={() => navigate('/upload')}
          >
            <i className="bi bi-plus-lg"></i> Upload New Story
          </button>
        </div>

        {stories.length === 0 ? (
          <div className="no-stories">
            <i className="bi bi-inbox"></i>
            <p>You haven't uploaded any stories yet.</p>
          </div>
        ) : (
          <div className="stories-list">
            {stories.map((story, index) => {
              const status = getStoryStatus(story);
              const isExpanded = expandedStory === story.id;
              
              return (
                <div
                  key={story.id}
                  className={`story-card ${isExpanded ? 'expanded' : ''}`}
                >
                  <div 
                    className="story-card-header"
                    onClick={() => toggleStoryExpand(story.id)}
                  >
                    <div className="story-left">
                      <div className="story-number">{index + 1}</div>
                      <div className="story-main-info">
                        <h3 className="story-title">{story.title}</h3>
                        <div className="story-meta">
                          <span className="story-region">
                            <i className="bi bi-geo-alt-fill"></i> {story.region}
                          </span>
                          <span className={`story-category category-${story.category.toLowerCase()}`}>
                            <i className={`bi ${story.category === "FOOD"? "bi-fork-knife" : "bi-hourglass-split"}`}></i> {getCategoryLabel(story.category)}
                          </span>
                          <span className="story-date">
                            <i className="bi bi-calendar3"></i> {formatDate(story.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="story-right">
                      <div className="story-stats-mini">
                        <span className="stat-mini" title="Quizzes">
                          <i className="bi bi-question-circle"></i> {story.quiz.length}
                        </span>
                        {story.viewed ? (
                          <span className="stat-mini viewed" title="Viewed by others">
                            <i className="bi bi-eye-fill"></i> 1
                          </span>
                        ) : null}
                        {story.completed ? (
                          <span className="stat-mini completed" title="Completed by others">
                            <i className="bi bi-check-circle-fill"></i> 1
                          </span>
                        ) : null}
                      </div>
                      <i className={`bi bi-chevron-${isExpanded ? 'up' : 'down'} expand-icon`}></i>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="story-card-body">
                      <div className="quizzes-section">
                        <div className="quizzes-list">
                          {story.quiz.map((quiz, qIndex) => (
                            <div key={quiz.id} className="quiz-item">
                              <div className="quiz-header">
                                <span className="quiz-number">Q{qIndex + 1}</span>
                                <span className="quiz-question">{quiz.question}</span>
                              </div>
                              <div className="quiz-options">
                                <div className={`quiz-option ${quiz.correct === 1 ? 'correct' : ''}`}>
                                  <span className="option-letter">A</span> {quiz.option1}
                                  {quiz.correct === 1 && <i className="bi bi-check-lg"></i>}
                                </div>
                                <div className={`quiz-option ${quiz.correct === 2 ? 'correct' : ''}`}>
                                  <span className="option-letter">B</span> {quiz.option2}
                                  {quiz.correct === 2 && <i className="bi bi-check-lg"></i>}
                                </div>
                                <div className={`quiz-option ${quiz.correct === 3 ? 'correct' : ''}`}>
                                  <span className="option-letter">C</span> {quiz.option3}
                                  {quiz.correct === 3 && <i className="bi bi-check-lg"></i>}
                                </div>
                                <div className={`quiz-option ${quiz.correct === 4 ? 'correct' : ''}`}>
                                  <span className="option-letter">D</span> {quiz.option4}
                                  {quiz.correct === 4 && <i className="bi bi-check-lg"></i>}
                                </div>
                              </div>
                              <div className="quiz-hint">
                                <i className="bi bi-lightbulb-fill"></i>
                                <span>Hint: {quiz.hint}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
