// src/App.jsx
import { useState, useEffect } from 'react';
import { portfolioData } from './portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { GitGraphTimeline } from './components/GitGraphTimeline';
import { Skills } from './components/Skills';
import { Projects, ProjectDetailsScreen } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import './App.css';

function App() {
  const { personalInfo, heroRoles, experienceTimeline, skills, projects } = portfolioData;
  const [projectsList, setProjectsList] = useState(projects);
  const [selectedProject, setSelectedProject] = useState(null);

  // Scroll to top when a project is selected
  useEffect(() => {
    if (selectedProject) {
      window.scrollTo(0, 0);
    }
  }, [selectedProject]);

  const handleBackToProjects = () => {
    setSelectedProject(null);
    setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Extract GitHub username from personal info URL
  const githubUrl = personalInfo.github;
  const githubUsername = githubUrl ? githubUrl.split('/').pop() : 'abhilashmamminiyan';

  useEffect(() => {
    const fetchGithubRepos = async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=pushed&per_page=100`);
        if (!res.ok) throw new Error('Failed to fetch repositories');
        const repos = await res.json();
        
        // Filter out fork repositories
        const originalRepos = repos.filter(repo => !repo.fork);
        
        // Start with a copy of hardcoded projects
        const mergedProjects = projects.map(p => ({
          ...p,
          stars: 0,
          forks: 0,
          defaultBranch: 'main'
        }));
        
        originalRepos.forEach(repo => {
          const repoUrlLower = repo.html_url.toLowerCase();
          const existingIdx = mergedProjects.findIndex(p => {
            const githubUrlLower = p.githubUrl ? p.githubUrl.toLowerCase() : '';
            return githubUrlLower === repoUrlLower || githubUrlLower.endsWith(`/${repo.name.toLowerCase()}`);
          });
          
          if (existingIdx !== -1) {
            // Update stats on existing project
            mergedProjects[existingIdx] = {
              ...mergedProjects[existingIdx],
              stars: repo.stargazers_count,
              forks: repo.forks_count,
              defaultBranch: repo.default_branch || 'main',
              description: mergedProjects[existingIdx].description || repo.description,
            };
          } else {
            // Map language and topics to category
            const topics = repo.topics || [];
            const language = repo.language || '';
            let category = 'web';
            
            const isMobile = topics.some(t => ['mobile', 'flutter', 'android', 'ios', 'swift', 'kotlin'].includes(t.toLowerCase())) || language.toLowerCase() === 'dart';
            const isDevOps = topics.some(t => ['devops', 'docker', 'aws', 'kubernetes', 'ci-cd', 'github-actions', 'nginx', 'bash'].includes(t.toLowerCase())) || ['shell', 'dockerfile'].includes(language.toLowerCase());
            
            if (isMobile) {
              category = 'mobile';
            } else if (isDevOps) {
              category = 'devops';
            }
            
            // Format Title
            const formattedTitle = repo.name
              .split(/[-_]/)
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
              
            // Get Tech tags
            const tech = Array.from(new Set([
              language,
              ...topics
            ])).filter(Boolean).slice(0, 5);
            
            // Highlights
            const highlights = [];
            if (language) highlights.push(`Primary language: ${language}`);
            if (repo.stargazers_count > 0) highlights.push(`${repo.stargazers_count} stars on GitHub`);
            highlights.push(`Latest update: ${new Date(repo.pushed_at).toLocaleDateString()}`);
            
            mergedProjects.push({
              id: `github-${repo.id}`,
              title: formattedTitle,
              description: repo.description || 'Public repository dynamically fetched from GitHub.',
              category,
              tech: tech.length > 0 ? tech : ['GitHub Repo'],
              githubUrl: repo.html_url,
              demoUrl: repo.homepage || repo.html_url,
              featured: false,
              highlights,
              stars: repo.stargazers_count,
              forks: repo.forks_count,
              defaultBranch: repo.default_branch || 'main'
            });
          }
        });
        
        setProjectsList(mergedProjects);
      } catch (err) {
        console.error('Error fetching github repos:', err);
      }
    };
    
    fetchGithubRepos();
  }, [githubUsername, projects]);
  
  // Theme state (default dark)
  const [theme, setTheme] = useState('dark');
  
  // Mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle dark/light theme classes on the root document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  // Handle section reveal scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10% 0px' }
    );

    const sections = document.querySelectorAll('.section-container, .hero-section');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="app-container">
      {/* Decorative Grid Overlay Background */}
      <div className="grid-bg"></div>

      {/* Sticky Header Navigation */}
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
        personalInfo={personalInfo} 
      />

      {/* Main Content Area */}
      <main className="main-content-flow">
        {selectedProject ? (
          <ProjectDetailsScreen 
            project={selectedProject} 
            onBack={handleBackToProjects} 
          />
        ) : (
          <>
            {/* Hero Section & Application Stack Visualizer */}
            <Hero 
              personalInfo={personalInfo} 
              heroRoles={heroRoles} 
            />

            {/* About Bio Section */}
            <About 
              personalInfo={personalInfo} 
            />

            {/* Experience Timeline Graph */}
            <GitGraphTimeline 
              experienceTimeline={experienceTimeline} 
              personalInfo={personalInfo} 
            />

            {/* Technical Stack Grid */}
            <Skills 
              skills={skills} 
            />

            {/* Filterable Project Repos */}
            <Projects 
              projects={projectsList} 
              setSelectedProject={setSelectedProject}
            />

            {/* Contact Form & Receipt Modal */}
            <Contact 
              personalInfo={personalInfo} 
            />
          </>
        )}
      </main>

      {/* Footer Details */}
      <Footer 
        personalInfo={personalInfo} 
      />
    </div>
  );
}

export default App;
