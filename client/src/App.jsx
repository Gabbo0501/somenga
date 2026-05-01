import { Routes, Route } from 'react-router';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import Layout from './pages/Layout';
import Home from './pages/Home';
import HistoryMap from './pages/HistoryMap';
import FoodMap from './pages/FoodMap';
import Upload from './pages/Upload';
import NotFound from './pages/NotFound';
import RegionStories from './pages/RegionStories';
import Story from './pages/Story';
import Quiz from './pages/Quiz';
import UserProfile from './pages/UserProfile';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/history-map" element={<HistoryMap />} />
        <Route path="/food-map" element={<FoodMap />} />
        <Route path="/history/:region" element={<RegionStories />} />
        <Route path="/food/:region" element={<RegionStories />} />
        <Route path="/story/:storyId" element={<Story />} />
        <Route path="/quiz/:storyId" element={<Quiz />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

export default App
