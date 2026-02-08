import React from 'react';
import { useNavigate } from 'react-router-dom';

const ExplorePage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ position: 'relative', zIndex: 10, minHeight: '100vh', padding: '100px 50px' }}>
      <h2 className="section-title">Explore The Matrix</h2>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <div className="cyber-photo-frame">
          <img 
            src="https://via.placeholder.com/300x300/0a0a0a/00ff41?text=YOUR+PHOTO" 
            alt="Profile"
          />
        </div>

        <div style={{ marginTop: '50px', fontSize: '18px', lineHeight: '1.8', color: '#00ff41', opacity: 0.9 }}>
          <p style={{ marginBottom: '20px' }}>
            I am a digital architect, crafting experiences that blur the line between reality and code.
          </p>
          <p style={{ marginBottom: '20px' }}>
            My world is built on pixels, passion, and the endless possibilities of technology.
          </p>
          <p>
            Dive deeper to discover my creations, skills, and the journey through the digital frontier.
          </p>
        </div>

        <div style={{ marginTop: '60px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className="cyber-enter-btn"
            style={{ padding: '15px 40px', fontSize: '18px' }}
            onClick={() => navigate('/skills')}
          >
            View Skills
          </button>
          <button
            className="cyber-enter-btn"
            style={{ padding: '15px 40px', fontSize: '18px' }}
            onClick={() => navigate('/projects')}
          >
            View Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
