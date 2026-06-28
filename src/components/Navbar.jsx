// src/components/Navbar.jsx
import { Sun, Moon, Menu, X } from 'lucide-react';

export const Navbar = ({ theme, toggleTheme, mobileMenuOpen, setMobileMenuOpen, personalInfo }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          <span className="nav-logo-accent">{personalInfo.brandName}</span>
          <span className="nav-logo-mono">{personalInfo.tagline}</span>
        </a>

        <ul className={`nav-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <li><a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>01. /about</a></li>
          <li><a href="#experience" className="nav-link" onClick={() => setMobileMenuOpen(false)}>02. /experience</a></li>
          <li><a href="#skills" className="nav-link" onClick={() => setMobileMenuOpen(false)}>03. /skills</a></li>
          <li><a href="#projects" className="nav-link" onClick={() => setMobileMenuOpen(false)}>04. /projects</a></li>
          <li><a href="#contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>05. /contact</a></li>
        </ul>

        <div className="nav-actions">
          <button 
            className="theme-toggle" 
            onClick={toggleTheme} 
            aria-label="Toggle theme color mode"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            className="mobile-menu-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};
