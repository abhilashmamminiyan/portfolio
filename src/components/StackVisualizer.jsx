// src/components/StackVisualizer.jsx
import { useState } from 'react';
import { 
  PostgresIcon,
  ApiIcon,
  DevopsIcon,
  MobileIcon
} from './Icons';

export const StackVisualizer = () => {
  const [activeLayer, setActiveLayer] = useState(0);

  const layers = [
    {
      id: 0,
      title: "Frontend & Mobile Client UI",
      subtitle: "iOS, Android, & Responsive Web client apps",
      icon: <MobileIcon size={20} />,
      techs: ["Flutter", "Dart", "React", "Next.js", "Vanilla CSS"],
      description: "Crafting fluid, high-performance cross-platform mobile apps for Android/iOS with state management (Bloc/Provider) and responsive web dashboards designed for 99.9% crash-free sessions.",
      codeHeader: "lib/main.dart",
      code: `import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\n\nvoid main() {\n  runApp(\n    BlocProvider(\n      create: (context) => AppBloc()..add(FetchDataEvent()),\n      child: const AbhilashamApp(),\n    ),\n  );\n}`
    },
    {
      id: 1,
      title: "REST API Gateway & Security",
      subtitle: "High-throughput NestJS controllers & middleware",
      icon: <ApiIcon size={20} />,
      techs: ["NestJS", "TypeScript", "Node.js", "Express", "JWT & OAuth2"],
      description: "Building scalable backend services using NestJS and Node.js. Implementing secure authentication middleware, guards, data transfer validation (class-validator), and API documentation.",
      codeHeader: "src/auth/auth.guard.ts",
      code: `@Injectable()\nexport class JwtAuthGuard implements CanActivate {\n  async canActivate(context: ExecutionContext): Promise<boolean> {\n    const request = context.switchToHttp().getRequest();\n    const token = this.extractTokenFromHeader(request);\n    if (!token) throw new UnauthorizedException();\n    return true;\n  }\n}`
    },
    {
      id: 2,
      title: "Relational & NoSQL Database",
      subtitle: "PostgreSQL & MongoDB schema design",
      icon: <PostgresIcon size={20} />,
      techs: ["PostgreSQL", "TypeORM", "MongoDB", "Mongoose", "Redis Caching"],
      description: "Designing structured relational databases in Postgres and document stores in MongoDB. Developing clean migrations, indices for high-throughput queries, and connection pools.",
      codeHeader: "db/migrations/users.sql",
      code: `CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  username VARCHAR(50) NOT NULL UNIQUE,\n  email VARCHAR(255) NOT NULL UNIQUE,\n  password_hash VARCHAR(255) NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);`
    },
    {
      id: 3,
      title: "DevOps & Cloud Automation",
      subtitle: "Docker containerization & AWS host CLI deployments",
      icon: <DevopsIcon size={20} />,
      techs: ["Docker", "AWS EC2", "GitHub Actions", "Nginx", "Linux CLI"],
      description: "Setting up virtualized environments with Docker Compose. Automating continuous integration and secure SSH deployment flows to cloud hosting instances (AWS EC2) with reverse-proxies.",
      codeHeader: "docker-compose.yml",
      code: `version: '3.8'\nservices:\n  api:\n    image: abhilasham-api:latest\n    ports:\n      - "3000:3000"\n    environment:\n      - DATABASE_URL=postgres://user:pass@db:5432/main\n    depends_on:\n      - db`
    }
  ];

  return (
    <div className="stack-visualizer-container">
      {/* Interactive Layer Diagram (Left) */}
      <div className="stack-layers-display">
        <h4 className="stack-title-small">Hover or click layers to inspect stack specs:</h4>
        <div className="isometric-stack">
          {layers.map((layer, index) => {
            const isSelected = activeLayer === index;
            // Calculate z-indices and transforms
            const offset = (3 - index) * 35;
            
            return (
              <button
                key={layer.id}
                className={`stack-layer-button layer-${index} ${isSelected ? 'active' : ''}`}
                style={{
                  transform: `translateY(${offset}px) rotateX(45deg) rotateZ(-30deg) ${isSelected ? 'translateZ(15px)' : ''}`,
                  zIndex: 10 + index
                }}
                onClick={() => setActiveLayer(index)}
                onMouseEnter={() => setActiveLayer(index)}
                aria-label={`Select layer ${layer.title}`}
              >
                <div className="layer-inner">
                  <div className="layer-badge">Layer 0{layer.id + 1}</div>
                  <div className="layer-label-content">
                    <span className="layer-icon">{layer.icon}</span>
                    <span className="layer-name">{layer.title.split(" & ")[0]}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Layer Info Sheet (Right) */}
      <div className="stack-layer-info-card glass-card">
        <div className="info-card-header">
          <div className="layer-badge-static">Layer 0{layers[activeLayer].id + 1}</div>
          <h3 className="info-card-title">{layers[activeLayer].title}</h3>
          <p className="info-card-subtitle">{layers[activeLayer].subtitle}</p>
        </div>

        <div className="info-card-body">
          <p className="info-card-desc">{layers[activeLayer].description}</p>
          
          <div className="tech-pills-row">
            {layers[activeLayer].techs.map(t => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>

          {/* Interactive code container */}
          <div className="info-card-code-panel">
            <div className="code-panel-header">
              <span className="code-dot red"></span>
              <span className="code-dot yellow"></span>
              <span className="code-dot green"></span>
              <span className="code-filename font-mono">{layers[activeLayer].codeHeader}</span>
            </div>
            <pre className="code-panel-body font-mono">
              <code>{layers[activeLayer].code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
