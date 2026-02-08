import React from 'react';

const mockProjects = [
  {
    title: 'Neural Network',
    description: 'AI-powered system that learns and adapts to user behavior in real-time.',
    tech: ['Python', 'TensorFlow', 'FastAPI']
  },
  {
    title: 'Quantum Dashboard',
    description: 'Real-time data visualization platform with advanced analytics.',
    tech: ['React', 'D3.js', 'WebSocket']
  },
  {
    title: 'Cyber Vault',
    description: 'Secure blockchain-based storage system with military-grade encryption.',
    tech: ['Solidity', 'Web3', 'Node.js']
  },
  {
    title: 'Hologram UI',
    description: 'Next-gen 3D interface using spatial computing and gesture control.',
    tech: ['Three.js', 'WebGL', 'React']
  },
  {
    title: 'Matrix Chat',
    description: 'Decentralized messaging platform with end-to-end encryption.',
    tech: ['WebRTC', 'P2P', 'MongoDB']
  }
];

const ProjectsPage = () => {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <h2 className="section-title">Project Islands</h2>
      <p style={{ 
        textAlign: 'center', 
        fontSize: '18px', 
        color: '#00ff41', 
        opacity: 0.7,
        marginBottom: '50px',
        fontFamily: 'Orbitron, sans-serif'
      }}>
        Swim through my floating creations in the digital ocean...
      </p>
      
      <div className="projects-ocean" style={{ textAlign: 'center' }}>
        {mockProjects.map((project, index) => (
          <div key={index} className="project-island">
            <div className="project-title">{project.title}</div>
            <div className="project-desc">{project.description}</div>
            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
