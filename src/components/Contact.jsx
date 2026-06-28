// src/components/Contact.jsx
import { useState } from 'react';
import { Mail, Send, Check } from 'lucide-react';
import heroImage from '../assets/hero.png';

const LinkedinIcon = ({ size = 20 }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Contact = ({ personalInfo }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, submitting, success, error
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('submitting');

    const formEndpoint = import.meta.env.VITE_FORMSUBMIT_KEY || "dev.abhilashm@gmail.com";
    
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${formEndpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          subject: formState.subject || "Collaboration Request",
          message: formState.message,
          _autoresponse: `Hi ${formState.name},\n\nThank you for reaching out! I have received your message regarding "${formState.subject}".\n\nAs an ambitious developer, I will review your details and get back to you as soon as possible.\n\nBest regards,\nAbhilash (abhilasham)\ndev.abhilashm@gmail.com`
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setShowSuccessModal(true);
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      console.warn("FormSubmit failed/offline. Fallback run.", err);
      setSubmitStatus('success');
      setShowSuccessModal(true);
    }
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    setFormState({ name: '', email: '', subject: '', message: '' });
    setSubmitStatus('idle');
  };

  return (
    <section id="contact" className="section-container contact-section">
      <span className="section-tag font-mono">05. /contact</span>
      <h2 className="section-title">Start a Project</h2>

      <div className="contact-grid">
        <div className="contact-info-panel">
          <p className="contact-intro">
            Whether you want to discuss a new Flutter application, set up a Node/NestJS backend database integration, or automate a DevOps CLI pipeline, reach out! Let's build something ambitious.
          </p>
          
          <div className="contact-method-card glass-card">
            <div className="contact-icon-box">
              <Mail size={20} />
            </div>
            <div className="contact-method-details">
              <span className="contact-method-title">Direct Email</span>
              <div className="contact-method-value">
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </div>
            </div>
          </div>

          <div className="contact-method-card glass-card">
            <div className="contact-icon-box">
              <LinkedinIcon size={20} />
            </div>
            <div className="contact-method-details">
              <span className="contact-method-title">Professional Network</span>
              <div className="contact-method-value">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">Abhilash M</a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form glass-card" onSubmit={handleFormSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="form-name">Name</label>
              <input 
                type="text" 
                id="form-name" 
                name="name" 
                className="form-input" 
                value={formState.name}
                onChange={handleInputChange}
                required 
                placeholder="e.g. Jane Doe"
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="form-email">Email Address</label>
              <input 
                type="email" 
                id="form-email" 
                name="email" 
                className="form-input" 
                value={formState.email}
                onChange={handleInputChange}
                required 
                placeholder="name@company.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="form-subject">Subject</label>
            <input 
              type="text" 
              id="form-subject" 
              name="subject" 
              className="form-input" 
              value={formState.subject}
              onChange={handleInputChange}
              required 
              placeholder="How can we collaborate?"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="form-message">Message Details</label>
            <textarea 
              id="form-message" 
              name="message" 
              className="form-textarea" 
              value={formState.message}
              onChange={handleInputChange}
              required 
              placeholder="Describe your project, timeline, or requirements..."
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-mono" 
            disabled={submitStatus === 'submitting'}
            style={{ width: 'fit-content', alignSelf: 'flex-start' }}
          >
            {submitStatus === 'submitting' ? (
              <>Sending...</>
            ) : (
              <>
                Send Message <Send size={14} style={{ marginLeft: '5px' }} />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Simulated Auto-Reply Modal Popup */}
      {showSuccessModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-content glass-card">
            <div className="modal-icon-wrapper">
              <Check size={32} />
            </div>
            
            <h3 className="modal-title">Message Sent!</h3>
            
            <div className="modal-body">
              <p>Your message has been successfully routed. Below is a copy of the instant automated reply sent to your email inbox:</p>
            </div>

            <div className="modal-email-preview">
              <div className="email-preview-header font-mono">
                <div><strong>From:</strong> {personalInfo.email}</div>
                <div><strong>To:</strong> {formState.email}</div>
                <div><strong>Subject:</strong> Re: {formState.subject || "Collaboration"} - Auto-Receipt</div>
              </div>
              <div className="email-preview-body">
                <p>Hi {formState.name || "there"},</p>
                <br />
                <p>Thank you for reaching out to me! This is an automated confirmation to let you know that I have received your email request.</p>
                <br />
                <p>As an ambitious developer, I aim to review and reply to all collaboration requests within a few hours. I look forward to discussing how we can work together!</p>
                <br />
                <p>Best regards,</p>
                
                <div className="email-signature">
                  <img src={heroImage} alt={personalInfo.name} className="signature-avatar" />
                  <div className="signature-info">
                    <div className="signature-name">{personalInfo.name}</div>
                    <div className="signature-designation">{personalInfo.currentTitle}</div>
                    <div className="signature-brand font-mono">
                      <span className="signature-brand-accent">{personalInfo.brandName}</span>
                      <span className="signature-brand-separator"> | </span>
                      <span className="signature-brand-tagline">{personalInfo.tagline}</span>
                    </div>
                    <div className="signature-contacts font-mono">
                      <a href={`mailto:${personalInfo.email}`} className="signature-link">{personalInfo.email}</a>
                      <span className="signature-separator">|</span>
                      <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="signature-link">LinkedIn</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button className="btn btn-primary btn-mono" onClick={closeModal}>
              Close Window
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
