// src/components/GitGraphTimeline.jsx
import { useEffect, useState, useRef } from 'react';
import { Briefcase, Calendar, Check, Award, Terminal } from 'lucide-react';
import { 
  ReactIcon, 
  FlutterIcon, 
  AndroidIcon, 
  AppleIcon, 
  NestjsIcon, 
  PostgresIcon, 
  NodeIcon, 
  MongodbIcon, 
  ExpressIcon, 
  NextIcon, 
  TypescriptIcon, 
  PostmanIcon, 
  XcodeIcon, 
  LinuxIcon, 
  PythonIcon, 
  ViteIcon,
  DockerIcon,
  AwsIcon
} from './Icons';

export const GitGraphTimeline = ({ experienceTimeline }) => {
  const timelineRef = useRef(null);
  const [dotTop, setDotTop] = useState(0);
  const [activeItems, setActiveItems] = useState({});

  // Scroll Progress Tracker for moving the blue dot downwards (snapping to closest marker)
  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;
      const containerRect = timelineRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const centerTrigger = viewportHeight / 2;

      const items = timelineRef.current.querySelectorAll('.timeline-item');
      if (items.length === 0) return;

      let closestMarker = null;
      let minDistance = Infinity;

      items.forEach((item) => {
        const marker = item.querySelector('.timeline-node-marker');
        if (!marker) return;

        const markerRect = marker.getBoundingClientRect();
        const markerCenterViewport = markerRect.top + markerRect.height / 2;
        const distance = Math.abs(markerCenterViewport - centerTrigger);

        if (distance < minDistance) {
          minDistance = distance;
          closestMarker = marker;
        }
      });

      if (closestMarker) {
        const closestMarkerRect = closestMarker.getBoundingClientRect();
        const closestMarkerCenter = closestMarkerRect.top + closestMarkerRect.height / 2 - containerRect.top;
        setDotTop(closestMarkerCenter);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    const timer = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      clearTimeout(timer);
    };
  }, [experienceTimeline]);

  // Intersection Observer to activate timeline cards as they enter viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-id');
            setActiveItems((prev) => ({ ...prev, [id]: true }));
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );

    const cards = timelineRef.current?.querySelectorAll('.timeline-item');
    cards?.forEach((card) => observer.observe(card));

    return () => {
      cards?.forEach((card) => observer.unobserve(card));
    };
  }, [experienceTimeline]);

  const getTimelineIcon = (type) => {
    if (type === 'Work') return <Briefcase size={16} />;
    if (type === 'Training') return <Award size={16} />;
    return <Terminal size={16} />;
  };

  const getTechIcon = (tech) => {
    const t = tech.toLowerCase().trim();
    if (t === 'reactjs' || t === 'react') return <ReactIcon size={26} className="tech-stack-icon" />;
    if (t === 'nextjs' || t === 'next') return <NextIcon size={26} className="tech-stack-icon" />;
    if (t === 'expressjs' || t === 'express') return <ExpressIcon size={26} className="tech-stack-icon" />;
    if (t === 'nodejs' || t === 'node') return <NodeIcon size={26} className="tech-stack-icon" />;
    if (t === 'mongodb') return <MongodbIcon size={26} className="tech-stack-icon" />;
    if (t === 'postgresql' || t === 'postgres') return <PostgresIcon size={26} className="tech-stack-icon" />;
    if (t === 'postman') return <PostmanIcon size={24} className="tech-stack-icon" />;
    if (t === 'nestjs') return <NestjsIcon size={26} className="tech-stack-icon" />;
    if (t === 'vite') return <ViteIcon size={26} className="tech-stack-icon" />;
    if (t === 'typescript') return <TypescriptIcon size={26} className="tech-stack-icon" />;
    if (t === 'flutter') return <FlutterIcon size={26} className="tech-stack-icon" />;
    if (t === 'xcode') return <XcodeIcon size={26} className="tech-stack-icon" />;
    if (t === 'android studio') return <AndroidIcon size={26} className="tech-stack-icon" />;
    if (t === 'linux') return <LinuxIcon size={26} className="tech-stack-icon" />;
    if (t === 'python') return <PythonIcon size={26} className="tech-stack-icon" />;
    if (t === 'docker') return <DockerIcon size={26} className="tech-stack-icon" />;
    if (t === 'aws') return <AwsIcon size={26} className="tech-stack-icon" />;
    return null;
  };

  return (
    <section id="experience" className="section-container timeline-section">
      <span className="section-tag font-mono">02. /experience</span>
      <h2 className="section-title">Developer Journey</h2>

      <div className="zigzag-timeline-wrapper" ref={timelineRef}>
        {/* Core Vertical Timeline Line */}
        <div className="timeline-vertical-line">
          {/* Moving Glowing Blue Dot */}
          <div 
            className="timeline-moving-dot" 
            style={{ top: `${dotTop}px` }}
          />
        </div>

        {/* Timeline Items */}
        <div className="timeline-items-flow">
          {experienceTimeline.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const isVisible = activeItems[item.id];
            
            return (
              <div 
                key={item.id} 
                data-id={item.id}
                className={`timeline-item ${isLeft ? 'left-aligned' : 'right-aligned'} ${isVisible ? 'is-visible' : ''}`}
              >
                {/* Horizontal Connector Line */}
                <div className="timeline-connector"></div>

                {/* Center Year Label (opposite the card relative to center line) */}
                <div className="timeline-center-year font-mono">
                  {item.year}
                </div>

                {/* Timeline Node Symbol on central line */}
                <div className="timeline-node-marker">
                  {getTimelineIcon(item.type)}
                </div>

                {/* Information Card */}
                <div className="timeline-card-content glass-card">
                  <div className="timeline-card-header">
                    <span className={`timeline-type-tag ${item.type.toLowerCase()}`}>
                      {item.type}
                    </span>
                    <span className="timeline-duration font-mono">
                      <Calendar size={12} style={{ marginRight: '4px', display: 'inline-block', verticalAlign: 'middle' }} />
                      {item.duration.split(" (")[0]}
                    </span>
                  </div>

                  <h3 className="timeline-role">{item.role}</h3>
                  <div className="timeline-company-row">
                    <strong>{item.company}</strong>
                  </div>

                  <p className="timeline-desc">{item.description}</p>

                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="timeline-bullets">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="timeline-bullet-item">
                          <Check size={14} className="bullet-check-icon" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.techStack && item.techStack.length > 0 && (
                    <div className="timeline-tech-stack">
                      <span className="timeline-tech-title font-mono">Tools & Tech</span>
                      <div className="timeline-tech-icons">
                         {item.techStack.map((tech, tIdx) => {
                          const icon = getTechIcon(tech);
                          const cleanTechClass = tech.toLowerCase().replace(/[\s\+]+/g, '-');
                          const cleanTechKey = tech.toLowerCase().trim();
                          const TECH_LINKS = {
                            'reactjs': 'https://react.dev',
                            'react': 'https://react.dev',
                            'nextjs': 'https://nextjs.org',
                            'next': 'https://nextjs.org',
                            'expressjs': 'https://expressjs.com',
                            'express': 'https://expressjs.com',
                            'nodejs': 'https://nodejs.org',
                            'node': 'https://nodejs.org',
                            'mongodb': 'https://www.mongodb.com',
                            'postgresql': 'https://www.postgresql.org',
                            'postgres': 'https://www.postgresql.org',
                            'postman': 'https://www.postman.com',
                            'nestjs': 'https://nestjs.com',
                            'vite': 'https://vite.dev',
                            'typescript': 'https://www.typescriptlang.org',
                            'flutter': 'https://flutter.dev',
                            'xcode': 'https://developer.apple.com/xcode/',
                            'android studio': 'https://developer.android.com/studio',
                            'linux': 'https://www.linux.org',
                            'python': 'https://www.python.org',
                            'docker': 'https://www.docker.com',
                            'aws': 'https://aws.amazon.com',
                          };
                          const link = TECH_LINKS[cleanTechKey] || '#';
                          return icon ? (
                            <a 
                              key={tIdx} 
                              href={link} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className={`timeline-tech-badge tech-${cleanTechClass}`} 
                              title= {tech}
                            >
                              {icon}
                            </a>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
