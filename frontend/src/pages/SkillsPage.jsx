import React, { useState, useEffect } from 'react';

const mockSkills = [
  'React', 'JavaScript', 'TypeScript', 'Node.js', 
  'Python', 'MongoDB', 'WebGL', 'Three.js',
  'Docker', 'AWS', 'GraphQL', 'REST APIs'
];

const SkillsPage = () => {
  const [skills, setSkills] = useState(mockSkills);

  const handleSkillTouch = (index) => {
    setTimeout(() => {
      setSkills(prev => prev.filter((_, i) => i !== index));
    }, 1500);
  };

  useEffect(() => {
    if (skills.length === 0) {
      setTimeout(() => {
        setSkills(mockSkills);
      }, 2000);
    }
  }, [skills]);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <h2 className="section-title">My Skills</h2>
      <p style={{ 
        textAlign: 'center', 
        fontSize: '18px', 
        color: '#00ff41', 
        opacity: 0.7,
        marginBottom: '50px',
        fontFamily: 'Orbitron, sans-serif'
      }}>
        Touch the bubbles and watch them drift away into the void...
      </p>
      
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div
            key={`${skill}-${index}`}
            className="skill-bubble"
            onMouseEnter={() => handleSkillTouch(index)}
            style={{
              animationDelay: `${index * 0.5}s`
            }}
          >
            {skill}
          </div>
        ))}
      </div>

      {skills.length === 0 && (
        <div style={{
          textAlign: 'center',
          fontSize: '24px',
          color: '#ff0040',
          fontFamily: 'Orbitron, sans-serif',
          textShadow: '0 0 20px #f00'
        }}>
          Skills scattered... Regenerating...
        </div>
      )}
    </div>
  );
};

export default SkillsPage;
