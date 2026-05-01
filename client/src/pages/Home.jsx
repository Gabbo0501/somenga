import { useNavigate } from 'react-router';
import '../style/Home.css';

function Home() {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      <div className="container-fluid px-4 px-md-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="hero-section">

              <div className="hero-image-container">
                <img src="images/home.png" alt="hero background" className="hero-bg-image" />
              </div>

              <p className="hero-subtitle shadow-main" style={{ fontSize: '1.6rem' }}>
                Dive into dialect: uncover its history, taste its food and share your own story
              </p>

              <div className="action-buttons d-flex justify-content-center flex-wrap gap-4 mt-4">
                <div className="button-wrapper text-center">
                  <button
                    className="btn btn-dark rounded-pill px-4 py-2"
                    style={{ fontSize: '1.5rem' }}
                    onClick={() => navigate('/history-map', { state: { from: 'history' } })}
                  >
                    HISTORY
                  </button>
                  <p className="button-description shadow-main mt-2 mb-0" style={{ fontSize: '1.2rem' }}>
                    Explore regional dialects
                  </p>
                </div>

                <div className="button-wrapper text-center">
                  <button
                    className="btn btn-dark rounded-pill px-4 py-2"
                    style={{ fontSize: '1.5rem' }}
                    onClick={() => navigate('/upload')}
                  >
                    UPLOAD STORY
                  </button>
                  <p className="button-description shadow-main mt-2 mb-0" style={{ fontSize: '1.2rem' }}>
                    Share your dialect story
                  </p>
                </div>

                <div className="button-wrapper text-center">
                  <button
                    className="btn btn-dark rounded-pill px-4 py-2"
                    style={{ fontSize: '1.5rem' }}
                    onClick={() => navigate('/food-map')}
                  >
                    FOOD
                  </button>
                  <p className="button-description shadow-main mt-2 mb-0" style={{ fontSize: '1.2rem' }}>
                    Discover local cuisine
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;