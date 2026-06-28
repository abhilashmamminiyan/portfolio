// src/App.jsx
import { useState, useEffect } from 'react';
import { portfolioData } from './portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { GitGraphTimeline } from './components/GitGraphTimeline';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import './App.css';

function App() {
  const { personalInfo, heroRoles, experienceTimeline, skills, projects } = portfolioData;
  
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
          projects={projects} 
        />

        {/* Contact Form & Receipt Modal */}
        <Contact 
          personalInfo={personalInfo} 
        />
      </main>

      {/* Footer Details */}
      <Footer 
        personalInfo={personalInfo} 
      />
    </div>
  );
}

export default App;
