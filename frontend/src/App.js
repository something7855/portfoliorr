import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './styles/cyberpunk.css';
import CustomCursor from './components/CustomCursor';
import CyberMenu from './components/CyberMenu';
import CyberEye from './components/CyberEye';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const AppContent = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [edgeActive, setEdgeActive] = useState(false);
  const [showBackMessage, setShowBackMessage] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();
  const location = useLocation();

  // Reverse scroll effect
  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      // Reverse the scroll direction
      window.scrollBy({
        top: -e.deltaY,
        behavior: 'auto'
      });
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Track mouse position for parallax effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const handleLeftClick = (e) => {
      e.preventDefault();
      setMenuOpen(true);
    };

    const handleRightClick = (e) => {
      e.preventDefault();
      if (location.pathname !== '/') {
        navigate(-1);
        setShowBackMessage(true);
        setTimeout(() => setShowBackMessage(false), 2000);
      }
    };

    document.addEventListener('click', handleLeftClick);
    document.addEventListener('contextmenu', handleRightClick);

    return () => {
      document.removeEventListener('click', handleLeftClick);
      document.removeEventListener('contextmenu', handleRightClick);
    };
  }, [navigate, location]);

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Background Effects with Parallax */}
      <div 
        className="cyber-grid" 
        style={{
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
        }}
      />
      <div 
        className="red-veins"
        style={{
          transform: `translate(${mousePosition.x * -0.03}px, ${mousePosition.y * -0.03}px)`
        }}
      />
      <div className={`edge-ripple ${edgeActive ? 'active' : ''}`} />
      
      {/* Cyber Eye that watches */}
      <CyberEye />

      {/* Floating particles that follow mouse */}
      <div 
        className="mouse-glow"
        style={{
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
        }}
      />

      {/* Custom Cursor */}
      <CustomCursor onEdgeDetect={setEdgeActive} />

      {/* Back Message */}
      <div className={`back-message ${showBackMessage ? 'show' : ''}`}>
        ← Returning to Safe Zone
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        Scroll reversed: ↓ goes ↑
      </div>

      {/* Menu */}
      <CyberMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
