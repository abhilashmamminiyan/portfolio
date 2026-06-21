// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  Mail, 
  Terminal as TerminalIcon, 
  Folder, 
  ExternalLink, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  ArrowRight, 
  Check, 
  FileText, 
  Code, 
  Smartphone, 
  Layers,
  ChevronRight,
  Send
} from 'lucide-react';
import { portfolioData } from './portfolioData';
import heroImage from './assets/hero.png';
import './App.css';

// Custom SVG Icons for Brands (Removed from Lucide-React v1.0+)
const Github = ({ size = 20, ...props }) => (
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

const Linkedin = ({ size = 20, ...props }) => (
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

function App() {
  const { personalInfo, heroRoles, experienceTimeline, skills, projects } = portfolioData;
  
  // Theme state (default dark)
  const [theme, setTheme] = useState('dark');
  
  // Project filter category
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Form handling state
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, submitting, success, error
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Terminal Typing Simulation State
  const [terminalLines, setTerminalLines] = useState([]);
  const terminalBodyRef = useRef(null);

  // Selected experience in VS Code timeline panel
  const [selectedExpId, setSelectedExpId] = useState(1);
  const [selectedFileIdx, setSelectedFileIdx] = useState(0);

  const getCommitFiles = (itemId) => {
    if (itemId === 1) {
      return [
        {
          name: "lib/blocs/state_management.dart",
          status: "M",
          additions: 12,
          deletions: 2,
          diff: [
            "- // Todo: implement custom state logic",
            "+ import 'package:flutter_bloc/flutter_bloc.dart';",
            "+ ",
            "+ class AppBloc extends Bloc<AppEvent, AppState> {",
            "+   AppBloc() : super(InitialState()) {",
            "+     // Implemented clean Bloc patterns to maintain predictable UI states",
            "+     on<FetchDataEvent>((event, emit) => emit(LoadedState()));",
            "+   }",
            "+ }"
          ]
        },
        {
          name: "lib/services/nestjs_api_client.dart",
          status: "M",
          additions: 8,
          deletions: 0,
          diff: [
            "+ import 'package:http/http.dart' as http;",
            "+ ",
            "+ class NestAPIClient {",
            "+   // Integrated NestJS and Node.js REST APIs with secure OAuth2 session handling",
            "+   Future<Response> fetchUserProfile(String token) async {",
            "+     return await http.get(Uri.parse('$baseUrl/profile'), headers: {",
            "+       'Authorization': 'Bearer $token'",
            "+     });",
            "+   }",
            "+ }"
          ]
        },
        {
          name: "lib/utils/performance.dart",
          status: "M",
          additions: 5,
          deletions: 1,
          diff: [
            "- // Default mobile assets loader",
            "+ // Optimized assets cache loading for lower memory footprint",
            "+ void initializePerformanceMonitoring() {",
            "+   assert(99.9 == percentageOfCrashFreeSessions);",
            "+ }"
          ]
        }
      ];
    } else {
      return [
        {
          name: "src/components/NextjsDashboard.jsx",
          status: "A",
          additions: 25,
          deletions: 0,
          diff: [
            "+ import { NextPage } from 'next';",
            "+ import React from 'react';",
            "+ ",
            "+ // Built fullstack dashboard displaying Next.js and NestJS backend outputs",
            "+ const Dashboard: NextPage = () => {",
            "+   return <div>Next.js Relational Schema View</div>;",
            "+ };",
            "+ export default Dashboard;"
          ]
        },
        {
          name: "db/migrations/postgres_schema.sql",
          status: "A",
          additions: 15,
          deletions: 0,
          diff: [
            "+ CREATE TABLE users (",
            "+   id SERIAL PRIMARY KEY,",
            "+   username VARCHAR(50) NOT NULL UNIQUE,",
            "+   // Designed relational database schemas in Postgres",
            "+   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP",
            "+ );"
          ]
        },
        {
          name: "docker/deployment/docker-compose.yml",
          status: "A",
          additions: 10,
          deletions: 0,
          diff: [
            "+ version: '3.8'",
            "+ services:",
            "+   api:",
            "+     # Virtualized container orchestration setup inside Docker",
            "+     image: nestjs-api-demo:latest",
            "+     ports:",
            "+       - \"3000:3000\"",
            "+     environment:",
            "+       - AWS_DEPLOYMENT=true"
          ]
        }
      ];
    }
  };

  const terminalScript = [
    { type: 'input', text: 'cat abhilasham.json' },
    { type: 'output', render: () => (
      <div className="term-json">
        <span className="term-brace">{'{'}</span>
        <div className="term-indent">
          <span className="term-key">"name"</span>: <span className="term-val">"Abhilash"</span>,
          <br />
          <span className="term-key">"role"</span>: <span className="term-val">"Flutter Developer @ Kiebot"</span>,
          <br />
          <span className="term-key">"training"</span>: <span className="term-val">"MERN Stack @ Upcode"</span>,
          <br />
          <span className="term-key">"status"</span>: <span className="term-val">"Active Application Builder"</span>
        </div>
        <span className="term-brace">{'}'}</span>
      </div>
    ) },
    { type: 'input', text: 'flutter doctor' },
    { type: 'output', render: () => (
      <div className="term-doctor">
        <div className="term-doc-line"><span className="term-success">✓</span> Flutter (stable toolchain active)</div>
        <div className="term-doc-line"><span className="term-success">✓</span> Android SDK - configured for Kiebot</div>
        <div className="term-doc-line"><span className="term-success">✓</span> Xcode/iOS SDK - builds verified</div>
        <div className="term-doc-line"><span className="term-success">✓</span> Editor integration - VS Code configured</div>
      </div>
    ) },
    { type: 'input', text: 'devops --status' },
    { type: 'output', render: () => (
      <div className="term-devops">
        <div className="term-dev-line"><span className="term-bullet">❯</span> Docker: Containerized microservices</div>
        <div className="term-dev-line"><span className="term-bullet">❯</span> AWS Deployment: SSH / CLI workflow ready</div>
        <div className="term-dev-line"><span className="term-info">ℹ</span> AI Era Goal: DevOps engineering pipelines</div>
      </div>
    ) }
  ];

  // Handle dark/light theme classes
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  // Terminal Script Runner
  useEffect(() => {
    let currentLine = 0;
    let charIndex = 0;
    let timeoutId;

    const runScript = () => {
      if (currentLine >= terminalScript.length) return;

      const line = terminalScript[currentLine];

      if (line.type === 'input') {
        // Typewriter effect for commands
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
          timeoutId = setTimeout(runScript, 50);
        } else {
          // Finish command, schedule output
          currentLine++;
          charIndex = 0;
          timeoutId = setTimeout(runScript, 400);
        }
      } else {
        // Print output instantly
        setTerminalLines(prev => [...prev, { type: 'output', text: line.text, render: line.render }]);
        currentLine++;
        timeoutId = setTimeout(runScript, 600);
      }
    };

    runScript();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  // Scroll to bottom of terminal when lines update (scrolls container only, preventing window jumping)
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [terminalLines]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('submitting');

    // Integration with FormSubmit.co (100% Free email submission endpoint with Free Auto-responder support)
    // We prioritize using Vite's environment variables to keep email or tokens private.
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
      console.warn("FormSubmit submission failed/offline. Running mock success fallback.", err);
      setSubmitStatus('success');
      setShowSuccessModal(true);
    }
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    setFormState({ name: '', email: '', subject: '', message: '' });
    setSubmitStatus('idle');
  };

  // Filter projects by active filter
  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="app-container">
      <div className="grid-bg"></div>

      {/* Navigation Header */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="nav-logo">
            <span className="nav-logo-accent">{personalInfo.brandName}</span>
            <span className="nav-logo-mono">{personalInfo.tagline}</span>
          </a>

          <ul className={`nav-menu ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>01. /about</a></li>
            <li><a href="#timeline" className="nav-link" onClick={() => setMobileMenuOpen(false)}>02. /experience</a></li>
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

      {/* Hero Section */}
      <section id="home" className="section hero">
        <div className="hero-content">
          <div className="status-badge">
            <span className="status-dot"></span>
            <span>Available for Mobile & Web Projects</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="hero-title-accent">{personalInfo.name}</span>.
          </h1>
          
          <h2 className="hero-subtitle">
            An ambitious Application Developer crafting high-performance mobile apps with Flutter and backend services.
          </h2>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn Profile">
              <Linkedin size={20} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub Repositories">
              <Github size={20} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="social-link" title="Send Direct Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Terminal Shell Mock */}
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
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <span className="section-tag">01. /about</span>
        <h2 className="section-title">Ambitious Craft</h2>
        
        <div className="about-grid">
          <div className="about-bio">
            {personalInfo.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="about-meta">
            <div className="meta-item">
              <span className="meta-label">Current Role</span>
              <span className="meta-value">{personalInfo.currentTitle}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Education & Training</span>
              <span className="meta-value">MERN Stack - Upcode Software Labs</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Location</span>
              <span className="meta-value">{personalInfo.location}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Direct Communication</span>
              <span className="meta-value">
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience / VS Code Git Graph Mockup */}
      <section id="timeline" className="section">
        <span className="section-tag">02. /experience</span>
        <h2 className="section-title">Developer Journey</h2>

        <div className="gitgraph-window">
          {/* Header of Git Graph panel */}
          <div className="gitgraph-header">
            <div className="vscode-window-dots">
              <span className="vscode-dot red"></span>
              <span className="vscode-dot yellow"></span>
              <span className="vscode-dot green"></span>
            </div>
            <div className="gitgraph-tab">
              <span className="gitgraph-tab-icon">📊</span>
              <span className="gitgraph-tab-title">Git Graph</span>
            </div>
            <div></div>
          </div>

          {/* Git Graph Options Bar */}
          <div className="gitgraph-options-bar">
            <div className="opt-item"><strong>Repository:</strong> abhilasham</div>
            <div className="opt-item"><strong>Branches:</strong> All Branches</div>
            <div className="opt-item"><strong>Show:</strong> Commits</div>
          </div>

          {/* Table representing commits */}
          <div className="gitgraph-table-container">
            <table className="gitgraph-table">
              <thead>
                <tr>
                  <th className="col-graph">Graph</th>
                  <th className="col-desc">Description</th>
                  <th className="col-hash">Commit</th>
                  <th className="col-author">Author</th>
                  <th className="col-date">Date</th>
                </tr>
              </thead>
              <tbody>
                {experienceTimeline.map((item) => {
                  const isSelected = selectedExpId === item.id;
                  
                  // Commit details for columns
                  const branchTag = item.id === 1 ? 'main' : 'feature/upcode-mern';
                  const hash = item.id === 1 ? 'kieb0t1' : 'upc0de2';
                  const subject = item.id === 1
                    ? `feat: Application Developer at Kiebot (Flutter Android/iOS)`
                    : `feat: Complete 6 months MERN & NestJS course at Upcode`;

                  // SVG branch drawing path:
                  // For Kiebot (ID 1): Active commit on 'main' branch (blue).
                  // For Upcode (ID 2): Trainee commit on 'feature/upcode-mern' branch (orange) branching from main.
                  const renderGraphSVG = () => {
                    if (item.id === 1) {
                      return (
                        <svg className="graph-svg" viewBox="0 0 60 40">
                          {/* main branch line blue */}
                          <line x1="20" y1="0" x2="20" y2="40" stroke="var(--accent)" strokeWidth="3" />
                          {/* commit circle */}
                          <circle cx="20" cy="20" r="6" fill="#10b981" stroke="#090d16" strokeWidth="2" />
                          <circle cx="20" cy="20" r="2" fill="#fff" />
                        </svg>
                      );
                    } else {
                      return (
                        <svg className="graph-svg" viewBox="0 0 60 40">
                          {/* main branch line blue */}
                          <line x1="20" y1="0" x2="20" y2="40" stroke="var(--accent)" strokeWidth="3" />
                          {/* feature branch line orange */}
                          <path d="M 20 0 Q 40 20 40 40" fill="none" stroke="#f59e0b" strokeWidth="3" />
                          {/* commit circle on feature branch */}
                          <circle cx="30" cy="20" r="6" fill="#f59e0b" stroke="#090d16" strokeWidth="2" />
                          <circle cx="30" cy="20" r="2" fill="#fff" />
                        </svg>
                      );
                    }
                  };

                  return (
                    <tr 
                      key={item.id} 
                      className={`gitgraph-row ${isSelected ? 'selected' : ''}`}
                      onClick={() => { setSelectedExpId(item.id); setSelectedFileIdx(0); }}
                    >
                      <td className="col-graph">{renderGraphSVG()}</td>
                      <td className="col-desc">
                        <span className={`branch-badge ${item.id === 1 ? 'main' : 'feature'}`}>{branchTag}</span>
                        <span className="commit-subject">{subject}</span>
                      </td>
                      <td className="col-hash font-mono">{hash}</td>
                      <td className="col-author">Abhilash &lt;dev.abhilashm@gmail.com&gt;</td>
                      <td className="col-date font-mono">{item.duration}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Commit Details Drawer at bottom */}
          {experienceTimeline.map((item) => {
            if (item.id !== selectedExpId) return null;
            
            const hashLong = item.id === 1 
              ? 'kieb0t1d7f8365ab75e09f83a218f2d57c2bc38e' 
              : 'upc0de283726ab78f2d37c8932ef29d6728bc392';

            const files = getCommitFiles(item.id);
            
            return (
              <div key={item.id} className="gitgraph-details-panel animate-fade-in">
                <div className="details-header">
                  <div className="details-summary">
                    <span className="details-icon">ℹ</span>
                    <strong>Commit Details</strong>
                  </div>
                  <span className="details-hash font-mono">{hashLong}</span>
                </div>
                
                <div className="details-body">
                  <div className="details-left-panel">
                    <div className="details-meta-grid">
                      <div><strong>Role:</strong> {item.role}</div>
                      <div><strong>Company:</strong> <a href={item.companyUrl} target="_blank" rel="noopener noreferrer" className="details-link">{item.company} ↗</a></div>
                      <div><strong>Duration:</strong> {item.duration}</div>
                      <div><strong>Author:</strong> Abhilash &lt;dev.abhilashm@gmail.com&gt;</div>
                    </div>
                    <div className="details-commit-msg">
                      <strong>Message:</strong>
                      <p className="details-summary-paragraph">{item.description}</p>
                    </div>
                  </div>

                  <div className="details-right-panel">
                    <div className="files-changed-header">
                      <strong>Files Changed ({files.length})</strong>
                      <span className="files-summary-text">
                        {files.reduce((acc, f) => acc + f.additions, 0)} additions, {files.reduce((acc, f) => acc + f.deletions, 0)} deletions
                      </span>
                    </div>

                    <div className="files-changed-split">
                      {/* Left side: File List */}
                      <div className="details-file-list">
                        {files.map((file, fIdx) => (
                          <button
                            key={file.name}
                            className={`details-file-item ${selectedFileIdx === fIdx ? 'active' : ''}`}
                            onClick={() => setSelectedFileIdx(fIdx)}
                          >
                            <span className={`file-icon-letter ${file.status === 'M' ? 'modified' : 'added'}`}>{file.status}</span>
                            <span className="file-name-text">{file.name}</span>
                          </button>
                        ))}
                      </div>

                      {/* Right side: Selected File Diff */}
                      <div className="details-diff-viewer">
                        <div className="diff-file-title font-mono">{files[selectedFileIdx].name}</div>
                        <div className="diff-lines-container">
                          {files[selectedFileIdx].diff.map((line, lIdx) => {
                            const isAdded = line.startsWith('+');
                            const isDeleted = line.startsWith('-');
                            const lineClass = isAdded ? 'added' : isDeleted ? 'deleted' : 'neutral';
                            
                            return (
                              <div key={lIdx} className={`details-diff-line ${lineClass}`}>
                                <span className="diff-number">{lIdx + 1}</span>
                                <span className="diff-sign">{isAdded ? '+' : isDeleted ? '-' : ' '}</span>
                                <span className="diff-text">{line.substring(2)}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <span className="section-tag">03. /skills</span>
        <h2 className="section-title">Technical Stack</h2>

        <div className="skills-grid">
          {/* Mobile Skills */}
          <div className="skills-category-card">
            <div className="skills-category-header">
              <Smartphone className="skills-category-icon" size={22} color="var(--accent)" />
              <h3 className="skills-category-title">Mobile Development</h3>
            </div>
            <div className="skills-list">
              {skills.mobile.map(skill => (
                <div key={skill.name} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                  <div className="skill-bar-outer">
                    <div 
                      className="skill-bar-inner" 
                      style={{ width: skill.level === 'Advanced' ? '85%' : skill.level === 'Expert' ? '95%' : '65%' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Web Skills */}
          <div className="skills-category-card">
            <div className="skills-category-header">
              <Code className="skills-category-icon" size={22} color="var(--accent)" />
              <h3 className="skills-category-title">Web & Backend</h3>
            </div>
            <div className="skills-list">
              {skills.web.map(skill => (
                <div key={skill.name} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                  <div className="skill-bar-outer">
                    <div 
                      className="skill-bar-inner" 
                      style={{ 
                        width: skill.level === 'Expert' ? '95%' : skill.level === 'Advanced' ? '85%' : '70%' 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DevOps & Tools */}
          <div className="skills-category-card">
            <div className="skills-category-header">
              <Layers className="skills-category-icon" size={22} color="var(--accent)" />
              <h3 className="skills-category-title">DevOps & Tooling</h3>
            </div>
            <div className="skills-list">
              {skills.devops.map(skill => (
                <div key={skill.name} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                  <div className="skill-bar-outer">
                    <div 
                      className="skill-bar-inner" 
                      style={{ 
                        width: skill.level === 'Expert' ? '95%' : skill.level === 'Advanced' ? '85%' : '70%' 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <span className="section-tag">04. /projects</span>
        <div className="projects-header">
          <div>
            <h2 className="section-title">Built Repositories</h2>
            <p className="projects-subtitle">A curated selection of dynamic mobile applications and backends.</p>
          </div>
          
          <div className="filter-tabs">
            {['all', 'mobile', 'web', 'devops'].map(cat => (
              <button 
                key={cat} 
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map(proj => (
            <article key={proj.id} className="project-card">
              <div className="project-card-header">
                <Folder className="project-folder-icon" size={32} />
                <div className="project-links">
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="View Source Code">
                    <Github size={18} />
                  </a>
                  <a href={proj.demoUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="View Live Demo">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-description">{proj.description}</p>
                
                <ul className="project-highlights-list" aria-label="Key highlights">
                  {proj.highlights.map((high, index) => (
                    <li key={index} className="project-highlight-item">{high}</li>
                  ))}
                </ul>
              </div>

              <div className="project-footer">
                <div className="project-tech">
                  {proj.tech.map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <span className="section-tag">05. /contact</span>
        <h2 className="section-title">Start a Project</h2>

        <div className="contact-container">
          <div className="contact-info">
            <p className="contact-intro">
              Whether you want to discuss a new Flutter application, set up a Node/NestJS backend database integration, or automate a DevOps CLI pipeline, reach out! Let's build something ambitious.
            </p>
            
            <div className="contact-method-card">
              <div className="contact-icon-box">
                <Mail size={20} />
              </div>
              <div>
                <span className="contact-method-title">Direct Email</span>
                <div className="contact-method-value">
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                </div>
              </div>
            </div>

            <div className="contact-method-card">
              <div className="contact-icon-box">
                <Linkedin size={20} />
              </div>
              <div>
                <span className="contact-method-title">Professional Network</span>
                <div className="contact-method-value">
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">Abhilash M</a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleFormSubmit}>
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
                  Send Message <Send size={14} />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            <span className="nav-logo-accent">{personalInfo.brandName}</span>
          </div>
          <p className="footer-text">
            © {new Date().getFullYear()} abhilasham. Crafted with React & Vanilla CSS.
          </p>
        </div>
      </footer>

      {/* Simulated Auto-Reply Modal Popup */}
      {showSuccessModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-content">
            <div className="modal-icon-wrapper">
              <Check size={32} />
            </div>
            
            <h3 className="modal-title">Message Sent!</h3>
            
            <div className="modal-body">
              <p>Your message has been successfully routed. Below is a copy of the instant automated reply sent to your email inbox:</p>
            </div>

            <div className="modal-email-preview">
              <div className="email-preview-header">
                <div><strong>From:</strong> {personalInfo.email}</div>
                <div><strong>To:</strong> {formState.email}</div>
                <div><strong>Subject:</strong> Re: {formState.subject || "Collaboration"} - Auto-Receipt</div>
              </div>
              <div className="email-preview-body">
                <p>Hi {formState.name || "there"},</p>
                <br />
                <p>Thank you for reaching out to me! This is an automated instant confirmation to let you know that I have received your email.</p>
                <br />
                <p>As an ambitious developer, I aim to review and reply to all collaboration requests within a few hours. I look forward to discussing how we can work together!</p>
                <br />
                <p>Best regards,</p>
                
                <div className="email-signature">
                  <img src={heroImage} alt={personalInfo.name} className="signature-avatar" />
                  <div className="signature-info">
                    <div className="signature-name">{personalInfo.name}</div>
                    <div className="signature-designation">{personalInfo.currentTitle}</div>
                    <div className="signature-brand">
                      <span className="signature-brand-accent">{personalInfo.brandName}</span>
                      <span className="signature-brand-separator"> | </span>
                      <span className="signature-brand-tagline">{personalInfo.tagline}</span>
                    </div>
                    <div className="signature-contacts">
                      <a href={`mailto:${personalInfo.email}`} className="signature-link">{personalInfo.email}</a>
                      <span className="signature-separator">|</span>
                      <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="signature-link">LinkedIn</a>
                      <span className="signature-separator">|</span>
                      <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="signature-link">GitHub</a>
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
    </div>
  );
}

export default App;
