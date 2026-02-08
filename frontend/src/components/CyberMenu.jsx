import React from 'react';
import { useNavigate } from 'react-router-dom';

const CyberMenu = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Explore', path: '/explore' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills', path: '/skills' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className={`cyber-menu ${isOpen ? 'active' : ''}`}>
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '28px',
            fontWeight: 900,
            color: '#00ff41',
            letterSpacing: '3px',
            textShadow: '0 0 20px #0f0',
          }}
        >
          NAVIGATION
        </div>
      </div>
      {menuItems.map((item, index) => (
        <div
          key={index}
          className="cyber-menu-item"
          onClick={() => handleNavigate(item.path)}
        >
          {item.label}
        </div>
      ))}
      <div
        className="cyber-menu-item"
        onClick={onClose}
        style={{ marginTop: '30px', opacity: 0.7 }}
      >
        Close
      </div>
    </div>
  );
};

export default CyberMenu;
