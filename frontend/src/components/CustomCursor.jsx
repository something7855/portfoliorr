import React, { useEffect, useState } from 'react';

const CustomCursor = ({ onEdgeDetect }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState([]);
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrameId;
    let lastPosition = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let targetPosition = { ...lastPosition };
    let trailCounter = 0;

    const handleMouseMove = (e) => {
      targetPosition = { x: e.clientX, y: e.clientY };

      // Check if near left edge
      if (e.clientX < 100) {
        onEdgeDetect(true);
      } else {
        onEdgeDetect(false);
      }
    };

    const animateCursor = () => {
      // Swimming effect - add resistance
      const resistance = targetPosition.x < 100 ? 0.03 : 0.15;
      const dx = targetPosition.x - lastPosition.x;
      const dy = targetPosition.y - lastPosition.y;

      lastPosition.x += dx * resistance;
      lastPosition.y += dy * resistance;

      setPosition(lastPosition);
      setVelocity({ x: dx, y: dy });

      // Create trail every few frames
      trailCounter++;
      if (trailCounter % 3 === 0) {
        const newTrail = {
          id: Date.now() + Math.random(),
          x: lastPosition.x,
          y: lastPosition.y,
        };
        setTrails((prev) => [...prev.slice(-15), newTrail]);
      }

      animationFrameId = requestAnimationFrame(animateCursor);
    };

    document.addEventListener('mousemove', handleMouseMove);
    animationFrameId = requestAnimationFrame(animateCursor);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [onEdgeDetect]);

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${
            Math.abs(velocity.x) + Math.abs(velocity.y) > 5 ? 1.3 : 1
          })`,
        }}
      />
      {trails.map((trail) => (
        <div
          key={trail.id}
          className="cursor-trail"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </>
  );
};

export default CustomCursor;
