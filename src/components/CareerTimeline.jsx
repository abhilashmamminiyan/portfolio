// src/components/CareerTimeline.jsx
import { useState } from 'react';
import { Briefcase, Calendar } from 'lucide-react';

export const CareerTimeline = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Default to Application Developer (active job)

  const steps = [
    {
      id: 0,
      label: "MERN Stack Intern",
      role: "MERN & NestJS Developer Trainee",
      company: "Upcode Software Labs & Self-Learning",
      duration: "July 2025 - Dec 2025 (6 months)",
      status: "completed",
      statusText: "Completed",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="12" y1="4" x2="12" y2="20" />
        </svg>
      ),
      description: "Acquired deep practical knowledge in full-stack web architectures, RESTful API structures, and relational/document databases. Combined structured engineering curriculum with personal projects.",
      bullets: [
        "Built and deployed end-to-end web applications using MongoDB, Express, React, and Node.js (MERN).",
        "Implemented relational schemas with PostgreSQL and structured server codebases in NestJS.",
        "Containerized development services with Docker and learned AWS EC2 virtual server hosting."
      ],
      techStack: ["React", "Next.js", "Express", "Node.js", "NestJS", "TypeScript", "PostgreSQL", "MongoDB", "Docker", "AWS EC2"]
    },
    {
      id: 1,
      label: "Application Developer",
      role: "Application Developer",
      company: "Kiebot",
      duration: "Dec 2025 - Present",
      status: "active",
      statusText: "Current Role",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      ),
      description: "Developing responsive cross-platform native mobile applications for Android and iOS devices. Leading integration flows with backend APIs and engineering performance enhancements.",
      bullets: [
        "Architected clean, scalable client codebases utilizing BLoC and Provider state management patterns.",
        "Integrated mobile frontends with NestJS microservices and Node.js REST API gateways.",
        "Optimized mobile assets, garbage collection triggers, and rendering pipelines to improve app boot speeds."
      ],
      techStack: ["Flutter", "Dart", "NestJS", "TypeScript", "Android Studio", "Xcode", "Linux", "Docker", "PostgreSQL"]
    },
    {
      id: 2,
      label: "DevOps Engineer",
      role: "DevOps & Cloud Engineer",
      company: "Self-Guided Infrastructure Development",
      duration: "Jan 2026 - Present",
      status: "in-progress",
      statusText: "In Progress",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      description: "Transitioning toward production infrastructure engineering. Focusing on CI/CD automation, scalable container topologies, infrastructure-as-code, and cloud network security.",
      bullets: [
        "Configuring local isolated container networks and running complex multi-container topologies using Docker Compose.",
        "Automating build, test, and containerized deployment flows using GitHub Actions pipelines.",
        "Configuring secure reverse proxies (Nginx), managing SSL/TLS layers, and optimizing remote Linux server tasks."
      ],
      techStack: ["Docker", "GitHub Actions", "AWS (EC2/S3)", "Nginx", "Linux CLI", "Bash Scripting", "CI/CD"]
    }
  ];

  return (
    <div className="career-timeline-container">
      {/* Horizontal Track Wrapper */}
      <div className="timeline-track-wrapper" aria-label="Career path milestones">
        <div className="timeline-progress-track">
          {/* Filled progress bar width based on activeIndex */}
          <div 
            className="timeline-progress-bar-fill" 
            style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
          ></div>
        </div>

        <div className="timeline-nodes-row">
          {steps.map((step) => {
            const isCompleted = step.id < activeIndex;
            const isActive = step.id === activeIndex;
            const isInProgress = step.status === 'in-progress';
            
            let nodeClass = '';
            if (isActive) nodeClass = 'active';
            else if (isCompleted) nodeClass = 'completed';
            else if (isInProgress) nodeClass = 'in-progress-node';

            return (
              <div 
                key={step.id} 
                className={`timeline-node-container ${nodeClass}`}
                style={{ left: `${(step.id / (steps.length - 1)) * 100}%` }}
              >
                <button
                  onClick={() => setActiveIndex(step.id)}
                  className={`timeline-node-button ${isActive ? 'selected' : ''}`}
                  aria-label={`View details for ${step.label}`}
                  aria-selected={isActive}
                >
                  <span className="node-icon-wrapper">
                    {step.icon}
                  </span>
                  
                  {isInProgress && !isActive && (
                    <span className="node-pulse-ring"></span>
                  )}
                </button>
                <div className="node-label-card">
                  <span className="node-label-title">{step.label}</span>
                  {isInProgress && <span className="node-in-progress-dot"></span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Step Detailed Card */}
      <div className="timeline-detail-card glass-card animate-fade-in" key={activeIndex}>
        <div className="detail-card-header">
          <div className="header-title-row">
            <h3 className="detail-role-title">
              {steps[activeIndex].role}
            </h3>
            <span className={`status-badge-pill ${steps[activeIndex].status}`}>
              {steps[activeIndex].status === 'in-progress' && <span className="pulsing-dot-small"></span>}
              {steps[activeIndex].statusText}
            </span>
          </div>

          <div className="header-meta-row">
            <div className="meta-item">
              <Briefcase size={14} className="meta-icon" />
              <span>{steps[activeIndex].company}</span>
            </div>
            <div className="meta-item">
              <Calendar size={14} className="meta-icon" />
              <span>{steps[activeIndex].duration}</span>
            </div>
          </div>
        </div>

        <div className="detail-card-body">
          <p className="detail-description">{steps[activeIndex].description}</p>
          
          <div className="achievements-section">
            <h4 className="section-subtitle font-mono">Key Engagements & Achievements:</h4>
            <ul className="achievements-list">
              {steps[activeIndex].bullets.map((bullet, idx) => (
                <li key={idx} className="achievement-item">
                  <span className="achievement-bullet-marker">❯</span>
                  <span className="achievement-text">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="timeline-tech-stack-section">
            <h4 className="section-subtitle font-mono">Technologies Applied:</h4>
            <div className="tech-pills-row">
              {steps[activeIndex].techStack.map((tech) => (
                <span key={tech} className="tech-pill-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
