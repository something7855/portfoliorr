import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
      <h2 className="section-title">Establish Connection</h2>
      
      <div style={{ maxWidth: '600px', width: '100%', margin: '50px auto' }}>
        <form onSubmit={handleSubmit} style={{ marginBottom: '50px' }}>
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '16px',
              color: '#00ff41',
              marginBottom: '10px',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '15px 20px',
                background: 'rgba(0, 255, 65, 0.05)',
                border: '2px solid #00ff41',
                color: '#00ff41',
                fontSize: '16px',
                fontFamily: 'Share Tech Mono, monospace',
                outline: 'none',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.3)';
                e.target.style.borderColor = '#0f0';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.borderColor = '#00ff41';
              }}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '16px',
              color: '#00ff41',
              marginBottom: '10px',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '15px 20px',
                background: 'rgba(0, 255, 65, 0.05)',
                border: '2px solid #00ff41',
                color: '#00ff41',
                fontSize: '16px',
                fontFamily: 'Share Tech Mono, monospace',
                outline: 'none',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.3)';
                e.target.style.borderColor = '#0f0';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.borderColor = '#00ff41';
              }}
            />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{
              display: 'block',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '16px',
              color: '#00ff41',
              marginBottom: '10px',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              style={{
                width: '100%',
                padding: '15px 20px',
                background: 'rgba(0, 255, 65, 0.05)',
                border: '2px solid #00ff41',
                color: '#00ff41',
                fontSize: '16px',
                fontFamily: 'Share Tech Mono, monospace',
                outline: 'none',
                transition: 'all 0.3s',
                resize: 'vertical'
              }}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.3)';
                e.target.style.borderColor = '#0f0';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = 'none';
                e.target.style.borderColor = '#00ff41';
              }}
            />
          </div>

          <button
            type="submit"
            className="cyber-enter-btn"
            style={{ width: '100%', fontSize: '18px' }}
          >
            {submitted ? 'Message Sent!' : 'Send Message'}
          </button>
        </form>

        <div style={{ textAlign: 'center' }}>
          <h3 style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '24px',
            color: '#ff0040',
            marginBottom: '20px',
            textShadow: '0 0 15px #f00'
          }}>
            Direct Channels
          </h3>
          <div style={{ fontSize: '16px', color: '#00ff41', opacity: 0.9, lineHeight: '2' }}>
            <div>Email: contact@cyberportfolio.com</div>
            <div>GitHub: github.com/cyberdev</div>
            <div>LinkedIn: linkedin.com/in/cyberdev</div>
            <div>Twitter: @cyberdev</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
