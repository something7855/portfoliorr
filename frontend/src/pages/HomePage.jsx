import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="cyber-hero">
      <h1 className="cyber-name">
        CYBER<span>PUNK</span>
      </h1>
      <p className="cyber-tagline">
        Not just a portfolio — it's an experience. Welcome to the digital realm.
      </p>
      <button
        className="cyber-enter-btn"
        onClick={() => navigate('/explore')}
      >
        Enter My World
      </button>
    </div>
  );
};

export default HomePage;
