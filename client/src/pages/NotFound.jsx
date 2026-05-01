function NotFound() {
  return (
    <div className="not-found-page row justify-content-center align-items-center">
      <div className="col-md-8 col-lg-6 text-center">
        <div className="mb-4">
          <i className="bi bi-exclamation-triangle display-1" style={{ color: 'var(--color-dark)' }}></i>
        </div>
            
            <h1 className="display-4 mb-3">404</h1>
            <h2 className="mb-3">Page Not Found</h2>
            
            <p className="lead mb-4">
            Sorry, the page you are looking for doesn't exist or has been moved.
            </p>
            
            <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
              <a href="/" className="btn btn-dark">
                <i className="bi bi-house me-2"></i>
                Go Home
              </a>
              <button 
                onClick={() => window.history.back()} 
                className="btn btn-outline-dark"
              >
                <i className="bi bi-arrow-left me-2"></i>
                Go Back
              </button>
            </div>
        </div>
    </div>
  );
}

export default NotFound;