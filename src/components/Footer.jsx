// src/components/Footer.jsx

import logoImg from '../assets/logo.png';

export const Footer = ({ personalInfo }) => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <img src={logoImg} alt="Sugborg Logo" style={{ height: '24px', width: '24px', borderRadius: '50%', objectFit: 'cover' }} />
          <span className="nav-logo-accent">{personalInfo.brandName}</span>
        </div>
        <p className="footer-text font-mono">
          © {new Date().getFullYear()} Sugborg. Crafted with React & Vanilla CSS.
        </p>
      </div>
    </footer>
  );
};
