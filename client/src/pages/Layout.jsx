import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLocation } from 'react-router';


function Layout({ children }) {

  const location = useLocation();
  const isMapPage = location.pathname === '/history-map' || location.pathname === '/food-map';

  return (
    <div className={`d-flex flex-column min-vh-100 ${isMapPage ? '' : 'no-scroll'}`}>
      <Navbar />
      <main className="flex-grow-1">
        <div className="container py-4">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Layout;