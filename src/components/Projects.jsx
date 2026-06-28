// src/components/Projects.jsx
import { useState } from 'react';
import { Folder, ExternalLink } from 'lucide-react';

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

export const Projects = ({ projects }) => {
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
          <p className="projects-subtitle">A curated selection of dynamic mobile applications, web tools, and microservices.</p>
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
          <article key={proj.id} className="project-card glass-card">
            <div className="project-card-header">
              <Folder className="project-folder-icon" size={32} />
              <div className="project-links">
                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="View Source Code">
                  <GithubIcon size={18} />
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
              <div className="project-tech font-mono">
                {proj.tech.map(t => (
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
