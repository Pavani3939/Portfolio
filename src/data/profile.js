export const PERSONAL = {
  firstName: 'YELLATURU',
  lastName: 'PAVANI',
  fullName: 'Yellaturu Pavani',
  title: 'Java Developer • Full-Stack Engineer • Spring Boot & React Specialist',
  bio: 'Building scalable, enterprise-grade applications at the intersection of Core Java, Spring Boot, React.js & Cloud Databases.',
  about: `I am an engineering graduate focused on Java Development, Full-Stack Web Applications, Spring Boot backend systems, and Relational Database Engineering. My expertise covers architecting secure RESTful APIs, building high-performance reactive user interfaces with React.js, optimizing MySQL databases, and following robust Agile/Git workflows. During my Full Stack Java internship at Thops Tech Career Solutions, I delivered production-ready modules, improved code testability, and collaborated across cross-functional sprints.`,
  email: 'pavaniyellaturu@gmail.com',
  phone: '+91 7993199035',
  phoneClean: '917993199035',
  whatsapp: 'https://wa.me/917993199035',
  github: 'https://github.com/Pavani3939',
  linkedin: 'https://www.linkedin.com/in/pavaniyellaturu/',
  location: 'Hyderabad / Kurnool, India',
  resume: '/Pavani_Resume.pdf',
  cgpa: '8.83 / 10',
  college: 'G. Pulla Reddy Engineering College (Autonomous)',
  degree: 'B.Tech in Electronics & Communication Engineering',
  graduationYear: '2026',
}

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

export const MARQUEE_ROW_1 = [
  'JAVA 17', 'SPRING BOOT', 'REACT.JS', 'REST APIS', 'SPRING DATA JPA', 'MYSQL',
  'MICROSERVICES', 'MAVEN', 'HIBERNATE', 'HTML5 & CSS3', 'JAVASCRIPT ES6+', 'POSTMAN',
  'DOCKER', 'MVC PATTERN', 'GIT & GITHUB', 'JDBC', 'OOP ARCHITECTURE', 'JSON',
]

export const MARQUEE_ROW_2 = [
  'OBJECT-ORIENTED DESIGN', 'DATABASE NORMALIZATION', 'SQL OPTIMIZATION', 'DATA STRUCTURES',
  'ALGORITHMS', 'FULL STACK DEV', 'FRONTEND ARCHITECTURE', 'RESPONSIVE DESIGN', 'DEBUGGING',
  'AGILE / SCRUM', 'ECLIPSE IDE', 'VS CODE', 'COMPONENT ARCHITECTURE', 'STATE MANAGEMENT',
]

export const HIGHLIGHTS = [
  'Full Stack Java Intern @ Thops Tech',
  'B.Tech ECE (CGPA: 8.83 / 10)',
  'NPTEL Java Certified (Elite)',
  'Infosys Springboard Web Certified',
  'Infosys Springboard SQL Certified',
  'TEDxGPREC Core Team Member',
  'Enterprise Spring Boot & React Dev',
]

export const SERVICES = [
  {
    number: '01',
    name: 'Enterprise Java & Spring Boot',
    desc: 'Architecting robust, scalable backend systems, microservices, and secure RESTful APIs using Java 17, Spring Boot, Spring Security, and Spring Data JPA.',
  },
  {
    number: '02',
    name: 'Modern Full-Stack Development',
    desc: 'Crafting responsive, lightning-fast web applications with clean component architecture in React.js, coupled seamlessly with transactional Java backends.',
  },
  {
    number: '03',
    name: 'Database Architecture & SQL Optimization',
    desc: 'Designing relational database schemas in MySQL, writing performant SQL queries, managing entity relationships with Hibernate, and ensuring ACID compliance.',
  },
  {
    number: '04',
    name: 'RESTful API Engineering & Integration',
    desc: 'Developing well-documented, test-driven REST APIs, validating with Postman, and integrating AI services (Google Gemini API) and automated reporting (OpenPDF).',
  },
  {
    number: '05',
    name: 'Clean Code & Agile Engineering',
    desc: 'Delivering maintainable code built on SOLID principles, design patterns (MVC, Factory, Singleton), version control in Git, and Maven build pipelines.',
  },
]

export const PROJECTS = [
  {
    number: '01',
    category: 'Enterprise AI & Full-Stack',
    name: 'AI Startup Idea Validator',
    subtitle: 'Full-stack AI assessment suite built with Spring Boot, Gemini API, and dynamic PDF reporting.',
    tech: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'MySQL 8', 'React.js', 'Google Gemini API', 'OpenPDF'],
    tags: [
      '80% reduction in evaluation time',
      'Gemini AI multi-factor scoring',
      'Dynamic PDF report generator',
      'REST API with JPA persistence',
      'Responsive interactive dashboard',
    ],
    description:
      'Solves the problem of slow and inconsistent manual startup evaluation. The platform feeds business concepts to Google Gemini API, calculates structured feasibility metrics across market viability, risks, and scalability, persists records in MySQL, and compiles comprehensive PDF reports in memory using OpenPDF.',
    repo: 'https://github.com/Pavani3939/Ai-Startup-IdeaValidator',
    demo: null,
  },
  {
    number: '02',
    category: 'Full-Stack Web Platform',
    name: 'Travel Planner & Itinerary Platform',
    subtitle: 'Comprehensive travel management system featuring day-by-day itineraries and real-time budget calculation.',
    tech: ['React.js', 'Java', 'Spring Boot', 'CSS3 Modern UI', 'Java Collections', 'MySQL'],
    tags: [
      'Day-by-day itinerary planner',
      'Real-time budget tracking',
      'Role-based User/Admin access',
      'Session authentication',
      'Dark glassmorphic UI design',
    ],
    description:
      'Eliminates fragmented notes and scattered spreadsheets for travellers. Provides a single interactive dashboard with day-wise activity scheduling, live expense tracking, currency balance updates, and secure role-based authentication allowing administrators to curate travel guides.',
    repo: 'https://github.com/Pavani3939/Travel-Platformm-Planner',
    demo: null,
  },
  {
    number: '03',
    category: 'Computer Vision & Deep Learning',
    name: 'Real-Time Object Detection System',
    subtitle: 'High-throughput multi-class object detection and spatial tracking pipeline built with OpenCV and YOLO.',
    tech: ['Python', 'OpenCV', 'YOLOv8', 'Deep Learning', 'TensorFlow', 'NumPy'],
    tags: [
      'Real-time video stream inference',
      'High FPS low-latency processing',
      'Multi-class detection & localization',
      'Bounding box & confidence scoring',
      'Non-Maximum Suppression (NMS) pipeline',
    ],
    description:
      'Engineered a high-performance computer vision pipeline capable of detecting, classifying, and tracking multiple objects in real-time video feeds and webcam streams. Implemented optimized convolutional inference using YOLO models, precision bounding box localization, confidence thresholding, and streamlined frame-by-frame rendering at high frame rates.',
    repo: 'https://github.com/Pavani3939',
    demo: null,
  },
]

export const SKILL_CATEGORIES = [
  {
    category: 'Programming Languages',
    skills: ['Java (Core & Adv)', 'SQL', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'C Language'],
  },
  {
    category: 'Backend Development',
    skills: ['Spring Boot', 'Spring Data JPA', 'RESTful Web Services', 'Hibernate ORM', 'MVC Architecture', 'JDBC'],
  },
  {
    category: 'Frontend Engineering',
    skills: ['React.js', 'Responsive Web Design', 'State Management', 'Modern UI/UX', 'DOM Manipulation'],
  },
  {
    category: 'Database & Storage',
    skills: ['MySQL 8', 'Relational Schema Design', 'Complex SQL Queries', 'Indexing & Joins', 'Data Integrity'],
  },
  {
    category: 'Developer Tools & DevOps',
    skills: ['Git & GitHub', 'Maven Build Tool', 'Postman API Client', 'Eclipse IDE', 'Visual Studio Code'],
  },
  {
    category: 'Core Computer Science',
    skills: ['Object-Oriented Programming (OOP)', 'Data Structures', 'DBMS Concepts', 'Software Development Life Cycle (SDLC)'],
  },
]

export const ACHIEVEMENTS = [
  'Full Stack Java Internship Completion — Thops Tech Career Solutions (Feb 2026 – Jul 2026)',
  'Academic Excellence: CGPA 8.83 / 10 in B.Tech ECE at G. Pulla Reddy Engineering College',
  'NPTEL Elite Certification in Programming in Java',
  'Infosys Springboard Professional Certification in Web Technologies',
  'Infosys Springboard Certification in Database Management & SQL',
  'Core Team Member (Publicity & Marketing) — TEDxGPREC (2025 – 2026)',
  'Successfully Architected AI-Powered Evaluation System with Gemini API Integration',
]

export const EXPERIENCE = [
  {
    role: 'Full Stack Java Intern',
    company: 'Thops Tech Career Solutions',
    period: 'Feb 2026 – Jul 2026',
    location: 'India',
    bullets: [
      'Developed and maintained modular web application components using Java, Spring concepts, HTML5, CSS3, JavaScript, and MySQL.',
      'Collaborated in an Agile development environment, participating in requirement analysis, code reviews, and cross-functional design discussions.',
      'Conducted rigorous debugging, unit testing, and API verification to boost module stability and runtime performance.',
      'Employed Git and GitHub for daily version control, branch management, and collaborative pull requests.',
    ],
  },
]

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Electronics and Communication Engineering',
    institution: 'G. Pulla Reddy Engineering College (Autonomous)',
    location: 'Kurnool, Andhra Pradesh, India',
    period: '2022 – 2026',
    score: 'CGPA: 8.83 / 10',
  },
]
