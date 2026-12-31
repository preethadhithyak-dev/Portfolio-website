import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/ui/CustomCursor';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import VideosPage from './pages/VideosPage';
import PostersPage from './pages/PostersPage';
import WallpapersPage from './pages/WallpapersPage';
import MotionGraphicsPage from './pages/MotionGraphicsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import StudioPage from './pages/StudioPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative flex min-h-screen flex-col bg-void-950 text-silver-100">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 bg-film-grain opacity-35 mix-blend-overlay"
          />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/posters" element={<PostersPage />} />
              <Route path="/wallpapers" element={<WallpapersPage />} />
              <Route path="/motion-graphics" element={<MotionGraphicsPage />} />
              <Route path="/work/:slug" element={<ProjectDetailPage />} />
              <Route path="/studio" element={<StudioPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
