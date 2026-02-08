import React from 'react';

const AboutPage = () => {
  return (
    <div style={{ 
      position: 'relative', 
      zIndex: 10, 
      minHeight: '100vh', 
      padding: '100px 50px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <h2 className="section-title">About The Creator</h2>
      
      <div style={{ maxWidth: '900px', margin: '50px auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '300px 1fr', 
          gap: '50px',
          alignItems: 'center'
        }}>
          <div className="cyber-photo-frame">
            <img 
              src="https://via.placeholder.com/300x300/0a0a0a/00ff41?text=YOUR+PHOTO" 
              alt="Profile"
            />
          </div>

          <div>
            <h3 style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '32px',
              color: '#00ff41',
              marginBottom: '20px',
              textShadow: '0 0 15px #0f0'
            }}>
              Digital Architect
            </h3>
            <div style={{ fontSize: '16px', lineHeight: '1.8', color: '#00ff41', opacity: 0.9 }}>
              <p style={{ marginBottom: '15px' }}>
                I exist between the lines of code and the boundaries of imagination.
              </p>
              <p style={{ marginBottom: '15px' }}>
                With years of experience in crafting digital experiences, I specialize in
                creating interfaces that push the boundaries of what's possible on the web.
              </p>
              <p style={{ marginBottom: '15px' }}>
                My work combines cutting-edge technology with creative vision to deliver
                experiences that are not just functional, but unforgettable.
              </p>
              <p>
                When I'm not coding the future, you'll find me exploring new technologies,
                experimenting with WebGL, or diving deep into the latest frameworks.
              </p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '80px' }}>
          <h3 style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '28px',
            color: '#ff0040',
            marginBottom: '30px',
            textAlign: 'center',
            textShadow: '0 0 15px #f00'
          }}>
            Technical Arsenal
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '30px'
          }}>
            <div style={{
              padding: '25px',
              border: '2px solid #00ff41',
              background: 'rgba(0, 255, 65, 0.05)'
            }}>
              <div style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '20px',
                color: '#00ff41',
                marginBottom: '15px'
              }}>
                Frontend
              </div>
              <div style={{ fontSize: '14px', opacity: 0.8 }}>
                React, Vue, WebGL, Three.js, GSAP, Canvas API
              </div>
            </div>
            <div style={{
              padding: '25px',
              border: '2px solid #00ff41',
              background: 'rgba(0, 255, 65, 0.05)'
            }}>
              <div style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '20px',
                color: '#00ff41',
                marginBottom: '15px'
              }}>
                Backend
              </div>
              <div style={{ fontSize: '14px', opacity: 0.8 }}>
                Node.js, Python, FastAPI, MongoDB, PostgreSQL
              </div>
            </div>
            <div style={{
              padding: '25px',
              border: '2px solid #00ff41',
              background: 'rgba(0, 255, 65, 0.05)'
            }}>
              <div style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '20px',
                color: '#00ff41',
                marginBottom: '15px'
              }}>
                DevOps
              </div>
              <div style={{ fontSize: '14px', opacity: 0.8 }}>
                Docker, AWS, CI/CD, Kubernetes, Terraform
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
