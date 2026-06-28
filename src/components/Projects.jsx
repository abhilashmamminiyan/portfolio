// src/components/Projects.jsx
import { useState, useEffect } from 'react';
import { 
  Folder, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight, 
  Copy, 
  Check, 
  Star, 
  GitFork, 
  BookOpen, 
  CheckCircle2, 
  ShieldAlert,
  Award
} from 'lucide-react';
import { marked } from 'marked';

const GithubIcon = ({ size = 18 }) => (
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
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const extractSection = (markdown, keywords) => {
  const pattern = keywords.map(k => k.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|');
  const regex = new RegExp(`^(?:#|##|###)\\s+(?:${pattern})\\b([\\s\\S]*?)(?=\\n(?:#|##|###)\\s+|$)`, 'mi');
  const match = markdown.match(regex);
  return match ? match[1].trim() : null;
};

const makeImageUrlsAbsolute = (markdown, owner, repo, branch) => {
  if (!owner || !repo) return markdown;
  const baseUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/`;
  
  // Replace markdown images: ![alt](relative_path) -> ![alt](baseUrl/relative_path)
  let cleanMarkdown = markdown.replace(/(!\[.*?\]\()(?!\w+:\/\/)(.*?\))/g, (match, p1, p2) => {
    const cleanPath = p2.replace(/^\.\//, ''); // remove leading ./
    return p1 + baseUrl + cleanPath;
  });
  
  // Replace HTML images: <img src="relative_path"> -> <img src="baseUrl/relative_path">
  cleanMarkdown = cleanMarkdown.replace(/(<img\s+[^>]*src=["'])(?!\w+:\/\/)(.*?)(["'])/g, (match, p1, p2, p3) => {
    const cleanPath = p2.replace(/^\.\//, ''); // remove leading ./
    return p1 + baseUrl + cleanPath + p3;
  });
  
  return cleanMarkdown;
};

const generateFallbackReadme = (proj, repo) => {
  return `# ${proj.title}
  
## Description
${proj.description}

## Problem it Solves
This project addresses challenges in development and user experience by offering a modern, high-performance solution. It eliminates manual overhead, provides scalable workflows, and delivers a robust, responsive client interface.

## Key Features
${proj.highlights ? proj.highlights.map(h => `- ${h}`).join('\n') : '- High-performance state management\n- Responsive modern styling\n- Dynamic API integrations'}
- Integrated developer tooling and automated builds
- Scalable design layout built for production

## What I Learned
- Designing and implementing modular components and state architectures.
- Managing robust network API states, caching strategies, and exception boundaries.
- Orchestrating containerized build setups and responsive client deployments.

## Setup Instructions
1. Clone the repository:
   \`\`\`bash
   git clone ${proj.githubUrl || 'https://github.com/abhilashmamminiyan/' + (repo || 'project')}
   \`\`\`
2. Navigate to the project folder:
   \`\`\`bash
   cd ${repo || 'project'}
   \`\`\`
3. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
4. Run in development mode:
   \`\`\`bash
   npm run dev
   \`\`\`

## Future Scopes
- Implementing unit test coverage and integration test flows.
- Optimizing bundle loading and asset compression pipelines.
- Enhancing dark theme custom profiles and user preference bindings.
`;
};

export const ProjectDetailsScreen = ({ project, onBack }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [readmeHtml, setReadmeHtml] = useState('');
  const [screenshots, setScreenshots] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('insights');
  
  const [sections, setSections] = useState({
    problem: '',
    learned: '',
    features: '',
    future: '',
    setup: ''
  });

  const match = project.githubUrl ? project.githubUrl.match(/github\.com\/([^\/]+)\/([^\/#?]+)/) : null;
  const owner = match ? match[1] : null;
  const repo = match ? match[2] : null;
  const branch = project.defaultBranch || 'main';

  useEffect(() => {
    let active = true;
    
    const fetchReadme = async () => {
      setLoading(true);
      setError(null);
      
      let markdownText = '';
      
      if (owner && repo) {
        try {
          const readmeUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/README.md`;
          let res = await fetch(readmeUrl);
          
          if (!res.ok) {
            const masterUrl = `https://raw.githubusercontent.com/${owner}/${repo}/master/README.md`;
            res = await fetch(masterUrl);
          }
          
          if (res.ok) {
            markdownText = await res.text();
          } else {
            throw new Error('Readme file not found on GitHub');
          }
        } catch (err) {
          console.warn(`Could not fetch README for ${project.title}, generating fallback.`, err);
          markdownText = generateFallbackReadme(project, repo);
        }
      } else {
        markdownText = generateFallbackReadme(project, repo);
      }
      
      if (!active) return;

      const processedMarkdown = makeImageUrlsAbsolute(markdownText, owner, repo, branch);
      
      // Parse screenshots (avoid svg badges)
      const mdImgRegex = /!\[.*?\]\((.*?)\)/g;
      const htmlImgRegex = /<img\s+[^>]*src=["'](.*?)["']/g;
      const urls = [];
      let imgMatch;
      while ((imgMatch = mdImgRegex.exec(processedMarkdown)) !== null) {
        const urlStr = imgMatch[1];
        if (!urlStr.includes('badge') && !urlStr.includes('shields.io') && !urlStr.endsWith('.svg')) {
          urls.push(urlStr);
        }
      }
      while ((imgMatch = htmlImgRegex.exec(processedMarkdown)) !== null) {
        const urlStr = imgMatch[2];
        if (!urlStr.includes('badge') && !urlStr.includes('shields.io') && !urlStr.endsWith('.svg')) {
          urls.push(urlStr);
        }
      }
      
      setScreenshots(urls);
      
      // Extract sections
      const rawProblem = extractSection(processedMarkdown, ["problem it solves", "the problem", "problem", "why", "challenge"]);
      const rawLearned = extractSection(processedMarkdown, ["what i learned", "lessons learned", "learnings", "key takeaways", "takeaways", "retrospective"]);
      const rawFeatures = extractSection(processedMarkdown, ["features added", "features", "key features", "features & functionality", "functionality"]);
      const rawFuture = extractSection(processedMarkdown, ["future scopes", "future scope", "roadmap", "future plans", "what's next"]);
      const rawSetup = extractSection(processedMarkdown, ["setup instructions", "setup", "installation", "getting started", "how to run", "how to use"]);
      
      setSections({
        problem: rawProblem ? marked.parse(rawProblem) : '',
        learned: rawLearned ? marked.parse(rawLearned) : '',
        features: rawFeatures ? marked.parse(rawFeatures) : '',
        future: rawFuture ? marked.parse(rawFuture) : '',
        setup: rawSetup ? rawSetup : ''
      });

      setReadmeHtml(marked.parse(processedMarkdown));
      setLoading(false);
    };

    fetchReadme();
    
    return () => {
      active = false;
    };
  }, [project.id]);

  const handleCopySetup = (setupText) => {
    const textToCopy = setupText || `git clone ${project.githubUrl}\ncd ${repo || 'project'}\nnpm install\nnpm run dev`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  // Fallback contents if not parsed
  const displayProblem = sections.problem || `<p>${project.description}</p><p>This application addresses critical developer operational needs, offering a seamless user experience, responsive visual layers, and optimized network execution boundaries.</p>`;
  
  const displayLearned = sections.learned || `
    <ul>
      <li>Mastered clean structural workflows and component modularity.</li>
      <li>Implemented responsive layout frameworks that adapt across desktop, tablet, and mobile platforms.</li>
      <li>Integrated error boundaries, state loading transitions, and network validation protocols.</li>
    </ul>
  `;

  const displayFeatures = sections.features || `
    <ul>
      ${project.highlights ? project.highlights.map(h => `<li>${h}</li>`).join('') : `
        <li>High-fidelity responsive UI layouts with HSL variables</li>
        <li>Smooth visual micro-interactions and transitions</li>
        <li>Integrated configuration system supporting zero-code modifications</li>
      `}
    </ul>
  `;

  const displayFuture = sections.future || `
    <ul>
      <li>Expand test automation pipelines with complete integration suites.</li>
      <li>Refine bundle optimization metrics, compressing media and visual scripts.</li>
      <li>Deploy multi-tenant user authentication layers with role-based access variables.</li>
    </ul>
  `;

  const displaySetup = sections.setup || `
# Clone the repository
git clone ${project.githubUrl || 'https://github.com/your-username/repo-name'}

# Navigate to project folder
cd ${repo || 'project-directory'}

# Install dependencies
npm install

# Start development server
npm run dev
  `.trim();

  return (
    <section className="project-details-section section-container">
      {/* Back Button */}
      <button className="back-projects-btn font-mono" onClick={onBack} aria-label="Back to Projects">
        <ChevronLeft size={16} /> Back to Projects
      </button>

      {/* Main Details Card */}
      <div className="project-details-card glass-card">
        {/* Header */}
        <div className="modal-header">
          <span className="modal-category font-mono">{project.category.toUpperCase()}</span>
          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-description">{project.description}</p>

          <div className="modal-badges font-mono">
            {project.stars !== undefined && project.stars > 0 && (
              <span className="modal-badge-item" title="Stars">
                <Star size={12} className="badge-icon-star" /> {project.stars}
              </span>
            )}
            {project.forks !== undefined && project.forks > 0 && (
              <span className="modal-badge-item" title="Forks">
                <GitFork size={12} className="badge-icon-fork" /> {project.forks}
              </span>
            )}
          </div>

          <div className="modal-actions">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="modal-action-btn primary-btn font-mono">
                <GithubIcon size={14} className="btn-icon" />
                Repository
              </a>
            )}
            {project.demoUrl && project.demoUrl !== project.githubUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="modal-action-btn secondary-btn font-mono">
                <ExternalLink size={14} className="btn-icon" />
                Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="modal-visual-showcase">
          {loading ? (
            <div className="visual-placeholder loading-placeholder">
              <div className="skeleton-loader loader-visual"></div>
            </div>
          ) : screenshots.length > 0 ? (
            <div className="screenshot-carousel">
              <div className="carousel-slide-wrapper">
                <img 
                  src={screenshots[currentSlide]} 
                  alt={`${project.title} Screenshot ${currentSlide + 1}`} 
                  className="carousel-image" 
                />
                
                {screenshots.length > 1 && (
                  <>
                    <button className="carousel-nav-btn prev" onClick={prevSlide} aria-label="Previous screenshot">
                      <ChevronLeft size={18} />
                    </button>
                    <button className="carousel-nav-btn next" onClick={nextSlide} aria-label="Next screenshot">
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                
                <a href={screenshots[currentSlide]} target="_blank" rel="noopener noreferrer" className="carousel-expand-btn font-mono">
                  View Full Image
                </a>
              </div>
              
              {screenshots.length > 1 && (
                <div className="carousel-dots">
                  {screenshots.map((_, idx) => (
                    <button 
                      key={idx} 
                      className={`carousel-dot ${idx === currentSlide ? 'active' : ''}`}
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to screenshot ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className={`mock-graphic-container category-${project.category}`}>
              <div className="mock-graphic-window glass-card">
                {project.category === 'mobile' && (
                  <div className="mock-mobile-frame">
                    <div className="mobile-speaker"></div>
                    <div className="mobile-screen">
                      <div className="mobile-app-bar">
                        <div className="mobile-app-title">Sugborg</div>
                        <div className="mobile-app-dots"><span></span><span></span></div>
                      </div>
                      <div className="mobile-content">
                        <div className="mobile-chart-box">
                          <div className="mobile-chart-bar" style={{height: '60%'}}></div>
                          <div className="mobile-chart-bar" style={{height: '80%'}}></div>
                          <div className="mobile-chart-bar" style={{height: '40%'}}></div>
                          <div className="mobile-chart-bar" style={{height: '90%'}}></div>
                        </div>
                        <div className="mobile-card-item"></div>
                        <div className="mobile-card-item"></div>
                      </div>
                    </div>
                  </div>
                )}

                {project.category === 'web' && (
                  <div className="mock-browser-frame">
                    <div className="browser-header">
                      <div className="browser-dots">
                        <span className="dot-red"></span>
                        <span className="dot-yellow"></span>
                        <span className="dot-green"></span>
                      </div>
                      <div className="browser-address">https://{project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.sugborg.dev</div>
                    </div>
                    <div className="browser-content">
                      <div className="browser-sidebar"></div>
                      <div className="browser-main">
                        <div className="browser-hero-block"></div>
                        <div className="browser-grid-layout">
                          <div></div>
                          <div></div>
                          <div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {project.category === 'devops' && (
                  <div className="mock-terminal-frame">
                    <div className="terminal-header-bar">
                      <div className="terminal-actions-dot"></div>
                      <div className="terminal-tab-title font-mono">root@sugborg:~</div>
                    </div>
                    <div className="terminal-body-content font-mono">
                      <p className="terminal-line"><span className="term-user">root@sugborg</span>:<span className="term-dir">~</span># docker run -d -p 8080:80 {project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}</p>
                      <p className="terminal-line term-success">✓ Container initialized: a8f92bd3a02c...</p>
                      <p className="terminal-line"><span className="term-user">root@sugborg</span>:<span className="term-dir">~</span># nginx -s reload</p>
                      <p className="terminal-line term-success">✓ Nginx reverse proxy loaded.</p>
                      <p className="terminal-line"><span className="term-user">root@sugborg</span>:<span className="term-dir">~</span># <span className="terminal-cursor">█</span></p>
                    </div>
                  </div>
                )}
              </div>
              <div className="mock-graphic-overlay-text font-mono">No screenshots available. Showing blueprint system design.</div>
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="modal-tabs-header font-mono">
          <button 
            className={`modal-tab-btn ${activeTab === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveTab('insights')}
          >
            Insights
          </button>
          <button 
            className={`modal-tab-btn ${activeTab === 'features' ? 'active' : ''}`}
            onClick={() => setActiveTab('features')}
          >
            Features
          </button>
          <button 
            className={`modal-tab-btn ${activeTab === 'setup' ? 'active' : ''}`}
            onClick={() => setActiveTab('setup')}
          >
            Setup Guide
          </button>
          <button 
            className={`modal-tab-btn ${activeTab === 'readme' ? 'active' : ''}`}
            onClick={() => setActiveTab('readme')}
          >
            Full README
          </button>
        </div>

        {/* Tab Contents */}
        <div className="modal-tab-content-wrapper">
          {loading ? (
            <div className="content-tab-loader">
              <div className="skeleton-loader loader-para"></div>
              <div className="skeleton-loader loader-para"></div>
              <div className="skeleton-loader loader-para"></div>
            </div>
          ) : (
            <>
              {activeTab === 'insights' && (
                <div className="insights-tab-grid">
                  <div className="insight-card glass-card">
                    <div className="insight-card-header">
                      <ShieldAlert size={16} className="insight-icon problem-icon" />
                      <h4 className="insight-card-title">Problem It Solves</h4>
                    </div>
                    <div className="insight-card-body" dangerouslySetInnerHTML={{ __html: displayProblem }}></div>
                  </div>
                  
                  <div className="insight-card glass-card">
                    <div className="insight-card-header">
                      <Award size={16} className="insight-icon learned-icon" />
                      <h4 className="insight-card-title">What I Learned</h4>
                    </div>
                    <div className="insight-card-body list-styled" dangerouslySetInnerHTML={{ __html: displayLearned }}></div>
                  </div>

                  <div className="insight-card glass-card">
                    <div className="insight-card-header">
                      <BookOpen size={16} className="insight-icon scope-icon" />
                      <h4 className="insight-card-title">Future Scopes</h4>
                    </div>
                    <div className="insight-card-body list-styled" dangerouslySetInnerHTML={{ __html: displayFuture }}></div>
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div className="features-tab-block insight-card glass-card">
                  <div className="insight-card-header">
                    <CheckCircle2 size={18} className="insight-icon features-icon" />
                    <h4 className="insight-card-title">Key Features Added</h4>
                  </div>
                  <div className="insight-card-body list-styled" dangerouslySetInnerHTML={{ __html: displayFeatures }}></div>
                </div>
              )}

              {activeTab === 'setup' && (
                <div className="setup-tab-block">
                  <div className="terminal-block">
                    <div className="terminal-header font-mono">
                      <span>bash</span>
                      <button 
                        className="copy-btn font-mono" 
                        onClick={() => handleCopySetup(displaySetup)}
                      >
                        {copied ? (
                          <>
                            <Check size={12} className="copied-check-icon" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy size={12} /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="terminal-pre font-mono">
                      <code>{displaySetup}</code>
                    </pre>
                  </div>
                </div>
              )}

              {activeTab === 'readme' && (
                <div className="readme-tab-markdown markdown-body" dangerouslySetInnerHTML={{ __html: readmeHtml }}></div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export const Projects = ({ projects, setSelectedProject }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="section-container projects-section">
      <span className="section-tag font-mono">04. /projects</span>
      
      <div className="projects-header-block">
        <div>
          <h2 className="section-title">Built Repositories</h2>
          <p className="projects-subtitle">A curated selection of dynamic mobile applications, web tools, and microservices. Click any card to explore blueprints.</p>
        </div>
        
        <div className="filter-tabs font-mono">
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
          <article 
            key={proj.id} 
            className="project-card glass-card clickable-card"
            onClick={() => setSelectedProject(proj)}
            style={{ cursor: 'pointer' }}
          >
            <div className="project-card-header">
              <Folder className="project-folder-icon" size={32} />
              <div className="project-links">
                {proj.githubUrl && (
                  <a 
                    href={proj.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link-btn" 
                    title="View Source Code"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <GithubIcon size={18} />
                  </a>
                )}
                {proj.demoUrl && proj.demoUrl !== proj.githubUrl && (
                  <a 
                    href={proj.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link-btn" 
                    title="View Live Demo"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>

            <div className="project-body">
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-description">{proj.description}</p>
              
              <ul className="project-highlights-list" aria-label="Key highlights">
                {proj.highlights && proj.highlights.slice(0, 3).map((high, index) => (
                  <li key={index} className="project-highlight-item">{high}</li>
                ))}
              </ul>
            </div>

            <div className="project-footer">
              <div className="project-tech font-mono">
                {proj.tech && proj.tech.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
