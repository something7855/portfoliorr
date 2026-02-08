import React, { useEffect, useState } from 'react';

const CyberEye = () => {
  const [eyePosition, setEyePosition] = useState({ x: 50, y: 50 });
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      
      // Limit eye movement
      const limitedX = 45 + (x * 0.1);
      const limitedY = 45 + (y * 0.1);
      
      setEyePosition({ x: limitedX, y: limitedY });
    };

    // Random blink effect
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 150);
    }, Math.random() * 5000 + 3000);

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(blinkInterval);
    };
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: 5,
      opacity: 0.03,
      transition: 'opacity 0.1s'
    }}>
      {/* Eye outline */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '200px',
        height: '100px',
        border: '3px solid rgba(0, 255, 65, 0.3)',
        borderRadius: '50%',
        opacity: blinking ? 0.1 : 1,
        transition: 'all 0.15s',
        boxShadow: '0 0 30px rgba(0, 255, 65, 0.2)'
      }}>
        {/* Pupil that follows mouse */}
        <div style={{
          position: 'absolute',
          top: `${eyePosition.y}%`,
          left: `${eyePosition.x}%`,
          transform: 'translate(-50%, -50%)',
          width: '40px',
          height: '40px',
          background: 'radial-gradient(circle, #00ff41 0%, rgba(0, 255, 65, 0.5) 50%, transparent 70%)',
          borderRadius: '50%',
          transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          boxShadow: '0 0 20px rgba(0, 255, 65, 0.6)',
          opacity: blinking ? 0 : 1
        }}>
          {/* Inner glow */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '15px',
            height: '15px',
            background: '#0f0',
            borderRadius: '50%',
            boxShadow: '0 0 15px #0f0'
          }} />
        </div>
      </div>
    </div>
  );
};

export default CyberEye;
