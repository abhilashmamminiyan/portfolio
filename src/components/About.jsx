// src/components/About.jsx
import { Briefcase, MapPin, Mail, Award } from 'lucide-react';

export const About = ({ personalInfo }) => {
  return (
    <section id="about" className="section-container about-section">
      <span className="section-tag font-mono">01. /about</span>
      <h2 className="section-title">Ambitious Craft</h2>
      
      <div className="about-grid">
        <div className="about-bio-panel">
          {personalInfo.bio.map((paragraph, index) => (
            <p key={index} className="about-bio-text">{paragraph}</p>
          ))}
        </div>

        <div className="about-meta-panel">
          <div className="meta-card glass-card">
            <div className="meta-card-icon">
              <Briefcase size={18} />
            </div>
            <div className="meta-card-info">
              <span className="meta-label">Current Role</span>
              <span className="meta-value">{personalInfo.currentTitle}</span>
            </div>
          </div>

          <div className="meta-card glass-card">
            <div className="meta-card-icon">
              <Award size={18} />
            </div>
            <div className="meta-card-info">
              <span className="meta-label">Training & Coursework</span>
              <span className="meta-value">MERN Stack, NestJS & Postgres at Upcode Labs</span>
            </div>
          </div>

          <div className="meta-card glass-card">
            <div className="meta-card-icon">
              <MapPin size={18} />
            </div>
            <div className="meta-card-info">
              <span className="meta-label">Location</span>
              <span className="meta-value">{personalInfo.location}</span>
            </div>
          </div>

          <div className="meta-card glass-card">
            <div className="meta-card-icon">
              <Mail size={18} />
            </div>
            <div className="meta-card-info">
              <span className="meta-label">Direct Communication</span>
              <span className="meta-value">
                <a href={`mailto:${personalInfo.email}`} className="meta-email-link">{personalInfo.email}</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
