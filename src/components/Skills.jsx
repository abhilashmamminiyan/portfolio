// src/components/Skills.jsx
import { 
  ReactIcon, 
  FlutterIcon, 
  DartIcon, 
  AndroidIcon, 
  AppleIcon, 
  NestjsIcon, 
  PostgresIcon, 
  NodeIcon, 
  MongodbIcon, 
  DockerIcon, 
  AwsIcon, 
  ApiIcon,
  GitIcon,
  XcodeIcon,
  PostmanIcon,
  LinuxIcon,
  ViteIcon,
  TypescriptIcon,
  NextIcon,
  CssIcon,
  ReduxIcon,
  BootstrapIcon,
  MaterialUiIcon,
  ExpressIcon
} from './Icons';

export const Skills = ({ skills }) => {
  // Helper to match skill names with custom icons
  const getSkillIcon = (name) => {
    const lowercaseName = name.toLowerCase();
    if (lowercaseName.includes("flutter")) return <FlutterIcon size={22} className="skill-logo-icon color-flutter" />;
    if (lowercaseName.includes("dart")) return <DartIcon size={22} className="skill-logo-icon color-dart" />;
    if (lowercaseName.includes("android")) return <AndroidIcon size={22} className="skill-logo-icon color-android" />;
    if (lowercaseName.includes("ios") || lowercaseName.includes("swift")) return <AppleIcon size={22} className="skill-logo-icon color-apple" />;
    if (lowercaseName.includes("xcode")) return <XcodeIcon size={22} className="skill-logo-icon color-xcode" />;
    
    if (lowercaseName.includes("typescript")) return <TypescriptIcon size={22} className="skill-logo-icon color-typescript" />;
    if (lowercaseName.includes("react")) return <ReactIcon size={22} className="skill-logo-icon color-react" />;
    if (lowercaseName.includes("next")) return <NextIcon size={22} className="skill-logo-icon color-next" />;
    if (lowercaseName.includes("css")) return <CssIcon size={22} className="skill-logo-icon color-css" />;
    if (lowercaseName.includes("redux")) return <ReduxIcon size={22} className="skill-logo-icon color-redux" />;
    if (lowercaseName.includes("bootstrap")) return <BootstrapIcon size={22} className="skill-logo-icon color-bootstrap" />;
    if (lowercaseName.includes("material ui") || lowercaseName.includes("mui")) return <MaterialUiIcon size={22} className="skill-logo-icon color-mui" />;
    if (lowercaseName.includes("vite")) return <ViteIcon size={22} className="skill-logo-icon color-vite" />;
    
    if (lowercaseName.includes("node")) return <NodeIcon size={22} className="skill-logo-icon color-node" />;
    if (lowercaseName.includes("express")) return <ExpressIcon size={22} className="skill-logo-icon color-express" />;
    if (lowercaseName.includes("nestjs")) return <NestjsIcon size={22} className="skill-logo-icon color-nestjs" />;
    if (lowercaseName.includes("rest") || lowercaseName.includes("api")) return <ApiIcon size={22} className="skill-logo-icon color-api" />;
    if (lowercaseName.includes("postgres")) return <PostgresIcon size={22} className="skill-logo-icon color-postgres" />;
    if (lowercaseName.includes("mongo")) return <MongodbIcon size={22} className="skill-logo-icon color-mongodb" />;
    
    if (lowercaseName.includes("docker")) return <DockerIcon size={22} className="skill-logo-icon color-docker" />;
    if (lowercaseName.includes("aws")) return <AwsIcon size={22} className="skill-logo-icon color-aws" />;
    if (lowercaseName.includes("linux")) return <LinuxIcon size={22} className="skill-logo-icon color-linux" />;
    if (lowercaseName.includes("git")) return <GitIcon size={22} className="skill-logo-icon color-git" />;
    if (lowercaseName.includes("postman")) return <PostmanIcon size={22} className="skill-logo-icon color-postman" />;
    
    return null;
  };

  return (
    <section id="skills" className="section-container skills-section">
      <span className="section-tag font-mono">03. /skills</span>
      <h2 className="section-title">Technical Stack</h2>

      <div className="skills-grid">
        {/* Mobile Development Card */}
        <div className="skills-category-card glass-card">
          <div className="skills-category-header">
            <h3 className="skills-category-title">Mobile Engineering</h3>
          </div>
          <div className="skills-tag-container">
            {skills.mobile.map(skill => (
              <div key={skill.name} className="skill-badge">
                {getSkillIcon(skill.name)}
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Web Development Card */}
        <div className="skills-category-card glass-card">
          <div className="skills-category-header">
            <h3 className="skills-category-title">Web Development</h3>
          </div>
          <div className="skills-tag-container">
            {skills.web.map(skill => (
              <div key={skill.name} className="skill-badge">
                {getSkillIcon(skill.name)}
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Server & Backend Card */}
        <div className="skills-category-card glass-card">
          <div className="skills-category-header">
            <h3 className="skills-category-title">Server & Backend</h3>
          </div>
          <div className="skills-tag-container">
            {skills.server.map(skill => (
              <div key={skill.name} className="skill-badge">
                {getSkillIcon(skill.name)}
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* DevOps & Operations Card */}
        <div className="skills-category-card glass-card">
          <div className="skills-category-header">
            <h3 className="skills-category-title">DevOps & Tooling</h3>
          </div>
          <div className="skills-tag-container">
            {skills.devops.map(skill => (
              <div key={skill.name} className="skill-badge">
                {getSkillIcon(skill.name)}
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
