// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Avijit Malik",
  firstName: "Avijit",
  role: "Full Stack Developer",
  location: "India",
  email: "malikavijit2512@gmail.com",
  phone: "+91 9875626833",
  linkedin: "https://linkedin.com/in/avijit-malik-376a84255",
  github: "https://github.com/avijitmalik-dev",
  resumeUrl: "/resume.pdf", // drop your resume PDF into /public as resume.pdf
  tagline:
    "I build SaaS platforms, real-time apps and the APIs behind them, from the React frontend down to the database.",
  summary: [
    "Full Stack Developer with 3+ years of professional experience building and maintaining web applications, SaaS platforms and business solutions.",
    "I work across the stack with JavaScript, TypeScript, React, Next.js, Node.js, Express and NestJS, and I'm comfortable with REST API design, microservices, authentication and real-time features.",
    "On the data and infrastructure side I use PostgreSQL, MySQL and MongoDB with Prisma, plus Redis, RabbitMQ, WebSockets and Docker.",
  ],
  stats: [
    { value: "3+", label: "Years experience" },
    { value: "3", label: "Companies" },
    { value: "3", label: "Major platforms" },
  ],
};

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL"] },
  {
    category: "Frontend",
    items: ["React.js", "React Native", "Next.js", "Redux Toolkit", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "RESTful APIs", "Microservices"],
  },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { category: "ORM / ODM", items: ["Prisma ORM", "Drizzle ORM", "Mongoose"] },
  { category: "Caching & Messaging", items: ["Redis", "RabbitMQ", "BullMQ", "WebSockets"] },
  {
    category: "DevOps & Tools",
    items: ["Docker", "Docker Compose", "Nginx", "Linux", "Git", "GitHub", "Postman", "Jira"],
  },
];

export const experience = [
  {
    company: "Swachalit Business Solutions Pvt. Ltd.",
    role: "Software Engineer / Full Stack Developer",
    period: "Apr 2025 – Present",
    current: true,
    points: [
      "Develop and maintain full-stack applications using React.js, Next.js, Node.js and NestJS.",
      "Design RESTful APIs and modular backend services, including microservices-based application modules.",
      "Work with PostgreSQL, MySQL and MongoDB; implement database operations using Prisma ORM.",
      "Use Redis for caching and RabbitMQ for asynchronous messaging and background processing.",
      "Build real-time functionality with WebSockets and containerize services with Docker and Docker Compose.",
      "Implement authentication, authorization, validation and error handling.",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "RabbitMQ", "Docker"],
  },
  {
    company: "Graphe",
    role: "Full Stack Developer",
    period: "Aug 2024 – Feb 2025",
    current: false,
    points: [
      "Developed frontend modules using React.js, JavaScript, HTML and CSS.",
      "Built backend functionality and RESTful APIs using Node.js and Express.js.",
      "Implemented CRUD operations and database integration with MongoDB and MySQL.",
      "Created reusable UI components, integrated APIs and built responsive interfaces.",
      "Handled debugging, testing and maintenance; used Git and GitHub for version control.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "MySQL"],
  },
  {
    company: "Kiswok Industries Pvt. Ltd.",
    role: "Web Developer",
    period: "Jan 2023 – Aug 2024",
    current: false,
    points: [
      "Developed and maintained web application modules using JavaScript and React.js.",
      "Created responsive user interfaces with HTML5, CSS3, Bootstrap and JavaScript.",
      "Built backend functionality with Node.js and Express.js and integrated frontends with APIs.",
      "Implemented CRUD operations, database connectivity, bug fixes and ongoing maintenance.",
    ],
    stack: ["React", "JavaScript", "Bootstrap", "Node.js", "Express"],
  },
];

export const projects = [
  {
    title: "Digital Twin",
    subtitle: "Construction Project Management Platform",
    description:
      "A construction-focused project management platform inspired by Primavera P6, covering project planning, scheduling, activity tracking and progress monitoring.",
    highlights: [
      "Project planning, scheduling and activity tracking",
      "Real-time updates over WebSockets",
      "Async messaging with RabbitMQ across modular backend services",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Redis", "RabbitMQ", "WebSockets", "Docker"],
    accent: "from-amber-400 to-orange-500",
    // Add live/repo links if you have them, e.g. live: "https://...", repo: "https://github.com/..."
    live: "",
    repo: "",
  },
  {
    title: "Nutrition SaaS",
    subtitle: "Nutrition & Healthcare Management",
    description:
      "A SaaS platform for nutrition and healthcare management that connects doctors, consultants and clients in one workflow.",
    highlights: [
      "Authentication with role-based access control",
      "Doctor, consultant and client management",
      "Nutrition data and water-intake tracking",
    ],
    stack: ["Next.js", "React", "NestJS", "PostgreSQL", "Prisma", "Redis", "Docker"],
    accent: "from-emerald-400 to-teal-500",
    live: "",
    repo: "",
  },
  {
    title: "VendorEasy",
    subtitle: "Vendor Management Platform",
    description:
      "A centralized platform for vendor registration, profile management and business data handling.",
    highlights: [
      "Vendor onboarding and profile workflows",
      "Authentication and CRUD across modules",
      "Database design and reusable components",
    ],
    stack: ["React", "Next.js", "NestJS", "MongoDB", "PostgreSQL", "Prisma", "Redis", "Docker"],
    accent: "from-sky-400 to-indigo-500",
    live: "",
    repo: "",
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science",
    school: "Swami Vivekananda Institute of Science & Technology",
    year: "2022",
  },
  {
    degree: "Diploma in Computer Science",
    school: "Swami Vivekananda Institute of Science & Technology",
    year: "2019",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
