// src/components/Footer.jsx

export const Footer = ({ personalInfo }) => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <span className="nav-logo-accent">{personalInfo.brandName}</span>
        </div>
        <p className="footer-text font-mono">
          © {new Date().getFullYear()} abhilasham. Crafted with React & Vanilla CSS.
        </p>
      </div>
    </footer>
  );
};
