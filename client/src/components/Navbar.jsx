import { Link, useLocation, useNavigate } from 'react-router';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../style/Navbar.css';

function Navbar({ onBackClick, onHomeClick, onProfileClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const show = location.pathname !== '/';
  const showProfile = location.pathname !== '/profile';

  const handleBackClick = (e) => {
    if (onBackClick) {
      onBackClick(e);
    } else {
      navigate(-1);
    }
  };

  const handleHomeClick = (e) => {
    if (onHomeClick) {
      e.preventDefault();
      onHomeClick(e);
    }
  };

  const handleProfileClick = (e) => {
    if (onProfileClick) {
      e.preventDefault();
      onProfileClick(e);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid justify-content-center position-relative">
        <Link 
          className="navbar-brand mx-auto" 
          to="/"
          onClick={handleHomeClick}
        >
          <h1 className="main-title mb-0" style={{ fontSize: '2.2rem' }}>SO' MENGA</h1>
        </Link>

        {show && (
          <button
            className="nav-back-icon position-absolute start-0 ms-3"
            aria-label="Back"
            onClick={handleBackClick}
          >
            <i className="bi bi-chevron-left" />
          </button>
        )}

        {/* Show back & home+profile on inner pages, but always show profile on home */}
        {show && (
          <div className="nav-right-icons position-absolute end-0 me-3">
            {showProfile && (
              <Link 
                to="/profile" 
                className="nav-profile-icon" 
                aria-label="Profile"
                onClick={handleProfileClick}
              >
                <i className="bi bi-person-fill"></i>
              </Link>
            )}
            <Link 
              to="/" 
              className="nav-home-icon" 
              aria-label="Home"
              onClick={handleHomeClick}
            >
              <i className="bi bi-house-fill"></i>
            </Link>
          </div>
        )}

        {/* On home page only show the profile icon (keeps brand centered) */}
        {!show && showProfile && (
          <Link
            to="/profile"
            className="nav-profile-icon position-absolute end-0 me-3"
            aria-label="Profile"
            onClick={handleProfileClick}
          >
            <i className="bi bi-person-fill"></i>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;