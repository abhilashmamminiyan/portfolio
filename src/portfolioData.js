// src/portfolioData.js

export const portfolioData = {
  personalInfo: {
    name: "Abhilash",
    brandName: "abhilasham",
    tagline: "Ambitious",
    email: "dev.abhilashm@gmail.com",
    github: "https://github.com/abhilashmamminiyan", // User can customize in this file
    linkedin: "https://www.linkedin.com/in/abhilash-mamminiyan",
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
      id: 4,
      role: "Polytechnic Student (Electronics & Communication)",
      company: "E.K.Nayanar Memorial Model Polytechnic collage- Kalliassery, Kannur",
      companyUrl: "#",
      duration: "2021 - 2024 (3 years)",
      year: "2021",
      type: "Init",
      description: "Gained core foundation in electronic circuits, analog/digital communication protocols, microprocessors, and embedded systems logic.",
      bullets: [
        "Studied logic gate theory, microprocessor controllers, and circuit analysis.",
        "Created PCB layouts and performed board diagnostics in engineering lab sessions.",
        "Established mathematical and logical bases critical for device programming."
      ]
    },
    {
      id: 3,
      role: "Hardware Testing Engineer",
      company: "Triphase Technologies (P) ltd",
      companyUrl: "https://triphasetech.com/",
      duration: "June 2024 - Sept 2025",
      year: "2024",
      type: "Work",
      description: "Conducted functional validation and logic testing on computerized electronic devices, verifying circuits, gate configurations, and board behaviors.",
      bullets: [
        "Performed digital logic tests on gate paths and board logic systems.",
        "Identified device signal integrity anomalies and debugged hardware logic paths.",
        "Documented circuit diagnostic logs and firmware validation reports."
      ]
    },
    {
      id: 2,
      role: "MERN & NestJS Developer Trainee",
      company: "Upcode Software Labs & YouTube Self-Learning",
      companyUrl: "https://upcode.in/",
      duration: "July 2025 - Dec 2025 (6 months)",
      year: "2025",
      type: "Training",
      description: "Supplemented YouTube programming tutorials with structured full-stack development training at Upcode. Mastered TypeScript backend paradigms and database design.",
      bullets: [
        "Built fullstack web solutions with MongoDB, Express, React, and Node.js (MERN).",
        "Designed relational database schemas using PostgreSQL and NestJS architectures.",
        "Virtualized service runtimes in Docker containers and hosted systems on AWS EC2."
      ],
      techStack: ["ReactJs", "NextJs", "ExpressJs", "nodeJs", "MongoDB", "PostgreSQL", "Postman", "nestjs"]
    },
    {
      id: 1,
      role: "Application Developer",
      company: "Kiebot",
      companyUrl: "https://kiebot.com/",
      duration: "Dec 2025 - Present",
      year: "2025",
      type: "Work",
      description: "Developing cross-platform mobile applications for Android and iOS using Flutter. Collaborating with backend engineering to design RESTful schemas, integrate APIs, and optimize app boots.",
      bullets: [
        "Architecting clean mobile features using BLoC and Provider patterns.",
        "Connecting Flutter mobile clients with NestJS and Node.js backend services.",
        "Optimizing mobile applications for low memory footprint and high responsiveness."
      ],
      techStack: ["nestjs", "vite", "typescript", "flutter", "xcode", "android studio", "linux", "python", "docker", "postgresql"]
    },
    {
      id: 5,
      role: "DevOps & Cloud Learner",
      company: "Self-Learning",
      companyUrl: "#",
      duration: "Jan 2026 - Present",
      year: "2026",
      type: "Training",
      description: "Studying modern cloud native technologies, virtualization, orchestration, continuous integration pipelines, and systems administration.",
      bullets: [
        "Architecting local container networks and managing multi-service virtual runtimes in Docker.",
        "Exploring scalable cloud-native architectures on Amazon Web Services (AWS).",
        "Configuring server diagnostics, bash scripting, and administrative tasks on Linux distributions."
      ],
      techStack: ["docker", "aws", "linux"]
    }
  ],

  skills: {
    mobile: [
      { name: "Flutter", level: "Advanced" },
      { name: "Dart", level: "Advanced" },
      { name: "Android Studio", level: "Intermediate" },
      { name: "Xcode", level: "Intermediate" }
    ],
    web: [
      { name: "Next.js", level: "Advanced" },
      { name: "React", level: "Advanced" },
      { name: "Redux", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Vanilla CSS", level: "Advanced" },
      { name: "Bootstrap", level: "Advanced" },
      { name: "Material UI", level: "Advanced" },
      { name: "Vite", level: "Advanced" }
    ],
    server: [
      { name: "NestJS (Typescript)", level: "Advanced" },
      { name: "Node.js", level: "Advanced" },
      { name: "Express", level: "Advanced" },
      { name: "REST APIs", level: "Expert" },
      { name: "PostgreSQL", level: "Intermediate" },
      { name: "MongoDB", level: "Advanced" }
    ],
    devops: [
      { name: "Docker (Containerization)", level: "Intermediate" },
      { name: "AWS (EC2, SSH, CLI)", level: "Intermediate" },
      { name: "Linux Administration", level: "Intermediate" },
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
      githubUrl: "https://github.com/abhilashmamminiyan/kiebot-flutter-client",
      demoUrl: "https://github.com/abhilashmamminiyan/kiebot-flutter-client#demo",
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
      githubUrl: "https://github.com/abhilashmamminiyan/nestjs-postgres-api",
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
      githubUrl: "https://github.com/abhilashmamminiyan/next-dev-dashboard",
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
      githubUrl: "https://github.com/abhilashmamminiyan/docker-aws-deployment",
      demoUrl: "https://github.com/abhilashmamminiyan/docker-aws-deployment#guide",
      featured: true,
      highlights: [
        "Configured secure AWS SSH CLI scripts to run deployments inside CI/CD",
        "Nginx container reverse-proxy with automated Let's Encrypt SSL renewal",
        "Zero-downtime deployment script utilizing Docker Compose health checks"
      ]
    }
  ]
};
