import '../style/Footer.css';

function Footer() {
  return (
    <footer className="site-footer text-light">
      <div className="container-fluid">
        <div className="row w-100">
          <div className="text-md-end d-flex align-items-center justify-content-md-end">
            <p className="mb-0">
              <i className="bi bi-calendar me-1"></i>
              &copy; {new Date().getFullYear()} Somenga. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;