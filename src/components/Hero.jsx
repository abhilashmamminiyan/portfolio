// src/components/Hero.jsx
import { useEffect, useState, useRef } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { CareerTimeline } from './CareerTimeline';

// Custom SVG Icons for Brands
const GithubIcon = ({ size = 20, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const terminalScript = [
  { type: 'input', text: 'cat abhilasham.json' },
  { type: 'output', render: () => (
    <div className="term-json font-mono">
      <span className="term-brace">{'{'}</span>
      <div className="term-indent" style={{ paddingLeft: '1.25rem' }}>
        <span className="term-key">"name"</span>: <span className="term-val">"Abhilash M"</span>,
        <br />
        <span className="term-key">"focus"</span>: <span className="term-val">"Mobile & Web Applications"</span>,
        <br />
        <span className="term-key">"stack"</span>: <span className="term-val">"Flutter, NestJS, Postgres, MERN"</span>,
        <br />
        <span className="term-key">"status"</span>: <span className="term-val">"Building scalable platforms"</span>
      </div>
      <span className="term-brace">{'}'}</span>
    </div>
  ) },
  { type: 'input', text: 'flutter doctor' },
  { type: 'output', render: () => (
    <div className="term-doctor font-mono">
      <div className="term-doc-line"><span className="term-success">✓</span> Flutter (stable cross-platform UI engine)</div>
      <div className="term-doc-line"><span className="term-success">✓</span> Android toolchain - Android Studio SDKs</div>
      <div className="term-doc-line"><span className="term-success">✓</span> Xcode toolchain - iOS builds configured</div>
      <div className="term-doc-line"><span className="term-success">✓</span> VS Code editor setup - extension verified</div>
    </div>
  ) },
  { type: 'input', text: 'devops --status' },
  { type: 'output', render: () => (
    <div className="term-devops font-mono">
      <div className="term-dev-line"><span className="term-bullet">❯</span> Docker: Containerized PostgreSQL / API service</div>
      <div className="term-dev-line"><span className="term-bullet">❯</span> AWS Deployment: SSH keys & secure Nginx reverse proxy</div>
      <div className="term-dev-line"><span className="term-info">ℹ</span> CI/CD Workflow: Automation ready via GitHub Actions</div>
    </div>
  ) }
];

export const Hero = ({ personalInfo, heroRoles }) => {
  const [terminalLines, setTerminalLines] = useState([]);
  const terminalBodyRef = useRef(null);

  // Terminal Script Runner
  useEffect(() => {
    let currentLine = 0;
    let charIndex = 0;
    let timeoutId;

    const runScript = () => {
      if (currentLine >= terminalScript.length) return;

      const line = terminalScript[currentLine];

      if (line.type === 'input') {
        if (charIndex === 0) {
          // Initialize empty prompt line
          setTerminalLines(prev => [...prev, { type: 'input', text: '' }]);
        }

        if (charIndex < line.text.length) {
          setTerminalLines(prev => {
            const updated = [...prev];
            updated[updated.length - 1] = {
              type: 'input',
              text: line.text.substring(0, charIndex + 1)
            };
            return updated;
          });
          charIndex++;
          timeoutId = setTimeout(runScript, 40);
        } else {
          // Finish command, schedule output
          currentLine++;
          charIndex = 0;
          timeoutId = setTimeout(runScript, 300);
        }
      } else {
        // Print output instantly
        setTerminalLines(prev => [...prev, { type: 'output', text: line.text, render: line.render }]);
        currentLine++;
        timeoutId = setTimeout(runScript, 500);
      }
    };

    runScript();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  // Scroll to bottom of terminal when lines update
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [terminalLines]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-container">
        {/* Left Column: Heading and Details */}
        <div className="hero-text-block">
          <div className="status-badge animate-fade-in">
            <span className="status-dot"></span>
            <span>Available for Web, API & Mobile Projects</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="hero-title-accent">{personalInfo.name}</span>.
          </h1>
          
          <h2 className="hero-subtitle">
            Crafting fluid, high-performance mobile apps with **Flutter** and scalable backend architectures using **NestJS & MERN**.
          </h2>

          <div className="hero-tagline-roles font-mono">
            {heroRoles.map((role, idx) => (
              <span key={role} className="role-tag">
                {role} {idx < heroRoles.length - 1 && <span className="role-separator">//</span>}
              </span>
            ))}
          </div>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              Explore Repositories <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn Profile">
              <LinkedinIcon size={20} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub Repositories">
              <GithubIcon size={20} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="social-link" title="Send Direct Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Right Column: zsh shell terminal simulation */}
        <div className="hero-visual-block">
          <div className="terminal-window" aria-hidden="true">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot yellow"></span>
                <span className="terminal-dot green"></span>
              </div>
              <div className="terminal-tabs">
                <div className="terminal-tab active">
                  <span className="terminal-tab-icon">⚡</span>
                  <span className="terminal-tab-title">zsh (abhilasham)</span>
                </div>
              </div>
              <div></div>
            </div>
            <div className="terminal-body" ref={terminalBodyRef}>
              {terminalLines.map((line, idx) => (
                <div key={idx} className="terminal-line">
                  {line.type === 'input' ? (
                    <>
                      <span className="terminal-prompt">~ ❯</span>
                      <span className="terminal-input">{line.text}</span>
                      {idx === terminalLines.length - 1 && <span className="cursor"></span>}
                    </>
                  ) : (
                    <div className="terminal-output">
                      {line.render ? line.render() : <pre>{line.text}</pre>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Career Timeline as the main visual transition section */}
      <div className="hero-stack-visualizer-divider">
        <div className="divider-content">
          <h2 className="divider-title">Professional Journey</h2>
          <p className="divider-subtitle">Tracing my evolution from MERN stack developer to DevOps and cloud administration</p>
        </div>
        <CareerTimeline />
      </div>
    </section>
  );
};
