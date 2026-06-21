// src/portfolioData.js

export const portfolioData = {
  personalInfo: {
    name: "Abhilash",
    brandName: "abhilasham",
    tagline: "Ambitious",
    email: "dev.abhilashm@gmail.com",
    github: "https://github.com/abhilash-m", // User can customize in this file
    linkedin: "https://linkedin.com/in/abhilash-m",
    twitter: "https://twitter.com/abhilash_m",
    resumeUrl: "#", // Add resume download link here
    currentTitle: "Application Developer at Kiebot",
    location: "Kerala, India",
    bio: [
      "I am an Application Developer at Kiebot, currently building high-performance iOS and Android applications using Flutter. My passion lies in crafting fluid mobile experiences and robust, scalable web architectures.",
      "After completing a comprehensive 6-month MERN stack course at Upcode Software Labs, where I also explored NestJS and Postgres, I jumped straight into mobile app development. I enjoy bridging the gap between web backend systems and smooth client-side mobile interfaces.",
      "As an ambitious developer in the AI era, I am currently expanding my expertise in Docker, cloud infrastructure, and DevOps pipelines to build self-healing, automated deployment systems."
    ]
  },

  heroRoles: [
    "Application Developer",
    "Flutter Developer",
    "MERN Stack Developer",
    "Aspiring DevOps Engineer"
  ],

  experienceTimeline: [
    {
      id: 1,
      role: "Application Developer",
      company: "Kiebot",
      companyUrl: "https://kiebot.com/",
      duration: "Dec 2025 - Present (6 months)",
      type: "Work",
      description: "Developing cross-platform mobile applications for Android and iOS using Flutter. Collaborating with cross-functional teams to integrate RESTful APIs, optimize app performance, and deploy builds.",
      bullets: [
        "Architecting clean, maintainable mobile architectures (Bloc / Provider pattern).",
        "Integrating NestJS and Node.js REST APIs with mobile applications.",
        "Optimizing mobile applications for lower memory footprint and faster boot times."
      ]
    },
    {
      id: 2,
      role: "MERN Stack & NestJS Developer Trainee",
      company: "Upcode Software Labs",
      companyUrl: "https://upcode.in/",
      duration: "June 2025 - Nov 2025 (6 months)",
      type: "Training",
      description: "Underwent intensive practical training in full-stack web development. Mastered modern Javascript/Typescript frameworks and built production-ready applications.",
      bullets: [
        "Built fullstack web apps using React, Next.js, Node.js, Express, and NestJS.",
        "Designed relational database schemas with Postgres and NoSQL with MongoDB.",
        "Explored virtualization using Docker and deployed applications to AWS using SSH and CLI tools."
      ]
    }
  ],

  skills: {
    mobile: [
      { name: "Flutter", level: "Advanced" },
      { name: "Dart", level: "Advanced" },
      { name: "Android (Java/Kotlin)", level: "Intermediate" },
      { name: "iOS (Swift)", level: "Intermediate" }
    ],
    web: [
      { name: "React / Next.js", level: "Advanced" },
      { name: "Node.js / Express", level: "Advanced" },
      { name: "NestJS (Typescript)", level: "Advanced" },
      { name: "REST APIs", level: "Expert" },
      { name: "PostgreSQL", level: "Intermediate" },
      { name: "MongoDB", level: "Advanced" }
    ],
    devops: [
      { name: "Docker (Containerization)", level: "Intermediate" },
      { name: "AWS (EC2, SSH, CLI)", level: "Intermediate" },
      { name: "Git / GitHub Actions", level: "Advanced" },
      { name: "Postman API Testing", level: "Expert" }
    ]
  },

  projects: [
    {
      id: 1,
      title: "Kiebot Flutter Mobile Client",
      description: "A highly-responsive, clean-architecture cross-platform application built for enterprise clients at Kiebot, featuring smooth state transitions, local storage, and secure authentication.",
      category: "mobile",
      tech: ["Flutter", "Dart", "Bloc", "REST API", "Postman"],
      githubUrl: "https://github.com/abhilash-m/kiebot-flutter-client",
      demoUrl: "https://github.com/abhilash-m/kiebot-flutter-client#demo",
      featured: true,
      highlights: [
        "State management using Bloc for predictable UI states",
        "OAuth2 secure session handling & local encrypted tokens",
        "99.9% crash-free sessions achieved by rigorous API exception handling"
      ]
    },
    {
      id: 2,
      title: "NestJS Postgres Microservices API",
      description: "A highly-scalable RESTful backend designed during training at Upcode Software Labs, serving high throughput requests using NestJS, PostgreSQL, TypeORM, and Redis caching.",
      category: "web",
      tech: ["NestJS", "TypeScript", "PostgreSQL", "TypeORM", "Docker"],
      githubUrl: "https://github.com/abhilash-m/nestjs-postgres-api",
      demoUrl: "https://nestjs-api-demo.abhilasham.dev",
      featured: true,
      highlights: [
        "JWT Authentication and Role-based Access Control (RBAC)",
        "Dockerized environment variables and database migrations setup",
        "Integrated Swagger documentation and automated Postman test collections"
      ]
    },
    {
      id: 3,
      title: "Next.js 14 Developer Dashboard",
      description: "A developer analytics tool with dynamic server-side rendering, featuring live metrics, dark mode glassmorphic UI, and complex charts showcasing developer efficiency.",
      category: "web",
      tech: ["Next.js", "React", "Tailwind CSS", "Recharts", "MongoDB"],
      githubUrl: "https://github.com/abhilash-m/next-dev-dashboard",
      demoUrl: "https://dashboard.abhilasham.dev",
      featured: false,
      highlights: [
        "Utilized Next.js App Router and Server Components for optimal performance",
        "Connected to MongoDB Atlas with serverless database connection pooling",
        "Dynamic dark mode theme matching dashboard styling"
      ]
    },
    {
      id: 4,
      title: "Dockerized AWS SSH Deployment Flow",
      description: "A collection of scripts and infrastructure-as-code setups for deploying containerized microservices to AWS EC2 using AWS CLI and SSH, complete with reverse proxying via Nginx.",
      category: "devops",
      tech: ["Docker", "AWS CLI", "Nginx", "Bash Scripting", "GitHub Actions"],
      githubUrl: "https://github.com/abhilash-m/docker-aws-deployment",
      demoUrl: "https://github.com/abhilash-m/docker-aws-deployment#guide",
      featured: true,
      highlights: [
        "Configured secure AWS SSH CLI scripts to run deployments inside CI/CD",
        "Nginx container reverse-proxy with automated Let's Encrypt SSL renewal",
        "Zero-downtime deployment script utilizing Docker Compose health checks"
      ]
    }
  ]
};
