export type FocusSection = 'skills' | 'projects' | 'about' | null

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  techStack: string[];
  image: string;
  liveDemoUrl: string;
  githubUrl?: string;
  githubUrl2?: string;
  category: string;
  accentColor: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: 'Frontend' | 'Backend' | 'Tools';
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  type: 'work' | 'education';
  badge?: string;
}

export const portfolioData = {
  en: {
    personal: {
      name: "Agiel Nawawi",
      brand: "AGIEL DEV",
      firstName: "AGIEL",
      tagline: "FULL-STACK DEVELOPER",
      shortBio:
        "I build scalable end-to-end web applications with Next.js, Laravel, Express.js & Django — turning ideas into clean, efficient products.",
      longBio: [
        "I am a Full-Stack Web Developer and Semester 5 Informatics Engineering student at Politeknik Negeri Batam, currently completing a Web Developer internship in the SPI (Satuan Pengawasan Intern) division at PT. Pelayanan Energi Batam.",
        "I specialize in creating end-to-end digital solutions—from crafting intuitive, interactive user interfaces with Next.js, React, Tailwind CSS, and Laravel Blade, to architecting robust RESTful APIs and relational database schemas with Laravel, Express.js, Django, and MySQL."
      ],
      cvUrl: "/cv-agiel-nawawi.pdf",
      dateStamp: "2026",
      email: "agielnawawi46@gmail.com",
      phone: "+62 812-7615-9623",
      github: "https://github.com/agielnawawi46",
      linkedin: "https://linkedin.com/in/agielnawawi46",
      location: "Batam, Indonesia",
      languages: [
        { name: "Indonesian", level: "Native" },
        { name: "English", level: "Intermediate" },
      ],
    },
    skills: [
      { name: "React", level: 85, category: "Frontend", featured: true },
      { name: "Next.js", level: 85, category: "Frontend", featured: true },
      { name: "TypeScript", level: 85, category: "Frontend", featured: true },
      { name: "Tailwind CSS", level: 90, category: "Frontend", featured: true },
      { name: "Laravel", level: 90, category: "Backend", featured: true },
      { name: "Node.js", level: 85, category: "Backend", featured: true },
      { name: "MySQL", level: 90, category: "Backend", featured: true },
      { name: "Git", level: 90, category: "Tools", featured: true },
      { name: "HTML", level: 95, category: "Frontend" },
      { name: "CSS", level: 90, category: "Frontend" },
      { name: "JavaScript", level: 90, category: "Frontend" },
      { name: "Bootstrap", level: 85, category: "Frontend" },
      { name: "Blade", level: 85, category: "Frontend" },
      { name: "PHP", level: 90, category: "Backend" },
      { name: "Python", level: 85, category: "Backend" },
      { name: "Django", level: 80, category: "Backend" },
      { name: "Express.js", level: 80, category: "Backend" },
      { name: "REST API", level: 90, category: "Backend" },
      { name: "GitHub", level: 90, category: "Tools" },
      { name: "Postman", level: 85, category: "Tools" },
      { name: "VS Code", level: 95, category: "Tools" },
    ] as Skill[],
    projects: [
      {
        id: "proj-001",
        title: "Oceara — Marine Tourism Web",
        subtitle: "Batam Tour Guide Platform",
        description:
          "Responsive full-stack tourism website promoting marine destinations with dynamic travel guides and galleries.",
        longDescription:
          "Developed a responsive full-stack web application to promote marine tourism destinations and interactive travel guides. Implemented backend data routing, dynamic content management, and database storage using Laravel and MySQL. Designed user-friendly, accessible UI interfaces adhering to responsive web design principles and interactive JavaScript features.",
        techStack: ["Laravel", "HTML5", "CSS3", "JavaScript", "MySQL"],
        image: "/pro3.png",
        liveDemoUrl: "#",
        githubUrl: "https://github.com/ramaramadani/Tim1_Aplikasi_Panduan_Destinasi_Wisata_Bahari.git",
        category: "Web App",
        accentColor: "#FAF8F2",
        highlights: [
          "Backend data routing & dynamic destination management via Laravel & MySQL",
          "Interactive image galleries and responsive multi-device travel guide layout",
          "Accessible UI focused on visitor discovery and clean navigation"
        ]
      },
      {
        id: "proj-002",
        title: "Arcanum — E-Commerce Clothing",
        subtitle: "Full-Stack Retail Store",
        description:
          "Full-stack clothing e-commerce platform with catalog management, cart state, and checkout APIs.",
        longDescription:
          "Architected a full-stack e-commerce web platform for clothing product retail. Built dynamic, interactive user interfaces using Laravel Blade paired with Tailwind CSS for responsive layout design. Developed backend business engines and REST APIs utilizing Django Framework and MySQL, integrating user authentication, catalog management, cart states, and checkout.",
        techStack: ["Laravel", "Django", "REST API", "Tailwind CSS", "MySQL"],
        image: "/pro4.png",
        liveDemoUrl: "#",
        githubUrl: "https://github.com/johnrevorms/brandcloth.git",
        githubUrl2: "https://github.com/agielnawawi46/db_arcanum.git",
        category: "E-Commerce",
        accentColor: "#FAF8F2",
        highlights: [
          "Dynamic storefront built with Laravel Blade & Tailwind CSS",
          "RESTful backend engine powered by Django Framework & MySQL",
          "Complete user auth, product catalog, cart states, and checkout flow"
        ]
      },
      {
        id: "proj-003",
        title: "Pemlat — Equipment Borrowing",
        subtitle: "Campus Lab & Room Management",
        description:
          "Web-based equipment and room borrowing system automating request, approval, and return workflows.",
        longDescription:
          "Engineered a web-based equipment management system to automate borrowing and return workflows for operational efficiency. Developed high-performance, responsive user interfaces using Next.js, and architected scalable RESTful APIs with Express.js and Node.js backed by an optimized relational MySQL database.",
        techStack: ["Next.js", "Express.js", "Node.js", "MySQL"],
        image: "/pro2.png",
        liveDemoUrl: "#",
        githubUrl: "https://github.com/agielnawawi46/pemlat.git",
        category: "Web App",
        accentColor: "#FAF8F2",
        highlights: [
          "Fast, responsive Next.js client with streamlined borrowing request flows",
          "Scalable Node.js & Express.js REST API handling asynchronous requests",
          "Relational MySQL schema tracking inventory items, user roles, and transaction logs"
        ]
      },
      {
        id: "proj-004",
        title: "DanaKarya — Cooperative System",
        subtitle: "Smart Cooperative Platform",
        description:
          "Enterprise-grade savings, loans, and installment tracking platform with Role-Based Access Control.",
        longDescription:
          "Developed an enterprise-grade web application to digitize internal employee savings, loans, and installment tracking. Built secure REST APIs using Laravel for seamless data communication across modules, implemented Role-Based Access Control (RBAC) and encrypted authentication, and optimized relational queries in MySQL.",
        techStack: ["Laravel", "REST API", "MySQL"],
        image: "/pro1.png",
        liveDemoUrl: "#",
        githubUrl: "https://github.com/agielnawawi46/danakarya-app.git",
        category: "FinTech App",
        accentColor: "#FAF8F2",
        highlights: [
          "Digitized employee savings, loans, and monthly installment tracking",
          "Role-Based Access Control (RBAC) & encrypted auth safeguarding financial records",
          "Secure Laravel REST API architecture with optimized MySQL queries"
        ]
      },
      {
        id: "proj-005",
        title: "SIMAK — Audit & Compliance Platform",
        subtitle: "PT. Pelayanan Energi Batam (SPI Division)",
        description:
          "Integrated enterprise web platform for SPI, company divisions, and management to digitally collaborate on audits, consultations, and compliance tracking.",
        longDescription:
          "SIMAK (Sistem Informasi Manajemen Audit & Kepatuhan) is an integrated web platform built for PT. Pelayanan Energi Batam, used by Satuan Pengawasan Intern (SPI), company divisions, and executive management to digitally manage audit workflows, consultation services, and corporate compliance—from work planning and document inspection to follow-up monitoring. Engineered with Laravel 13 (PHP 8.3+), Blade, Tailwind CSS, Alpine.js, Axios, Chart.js, and Vite, featuring @peb.co.id Google Workspace SSO (Laravel Socialite), 8-role RBAC (Spatie Laravel Permission), automated PDF/Word/CSV/ZIP exports (DomPDF, PHPWord, League CSV, ZipArchive), SQLite/MySQL persistence, PHPUnit tests, and Laravel Pint.",
        techStack: [
          "Laravel 13",
          "PHP 8.3+",
          "Tailwind CSS",
          "Alpine.js",
          "Chart.js",
          "Axios",
          "Socialite SSO",
          "Spatie RBAC",
          "DomPDF",
          "PHPWord",
          "SQLite / MySQL",
          "PHPUnit",
        ],
        image: "/simak.jpg",
        liveDemoUrl: "#",
        category: "Enterprise Web",
        accentColor: "#FAF8F2",
        highlights: [
          "End-to-end digital audit lifecycle: work planning, document inspection, consultation requests, and finding follow-up monitoring",
          "Google Workspace OAuth 2.0 SSO (@peb.co.id via Laravel Socialite) & 8-role Spatie RBAC (Staff, Asman, Manager, Auditor, KSPI, Director, Commissioner, Admin)",
          "Interactive dashboard charts (Chart.js, Alpine.js, Axios) plus official PDF, Word, CSV, and ZIP document exports (DomPDF, PHPWord, League CSV, ZipArchive)",
          "Tested with PHPUnit 12 automated feature & unit tests and standardized via Laravel Pint"
        ]
      },
    ] as Project[],
    experiences: [
      {
        id: "work-001",
        role: "Web Developer Intern (SPI Division)",
        company: "PT. Pelayanan Energi Batam",
        period: "AUG 19, 2026 — APR 4, 2027",
        location: "Gedung Graha Energi Lt. 3, Jl. Terusan Brigjen Katamso KM 8, Tanjung Uncang, Batam 29424",
        description:
          "Assigned to the SPI (Satuan Pengawasan Intern / Internal Audit) division, handling full-stack web development to design and build SIMAK — an integrated audit, consultation, and compliance platform.",
        highlights: [
          "Building SIMAK (Sistem Informasi Manajemen Audit & Kepatuhan) using Laravel 13, PHP 8.3+, Tailwind CSS, Alpine.js, and Chart.js.",
          "Implementing Google Workspace SSO (@peb.co.id), 8-role Spatie RBAC, and automated PDF/Word/CSV/ZIP document generation."
        ],
        type: "work",
        badge: "INTERNSHIP",
      },
      {
        id: "work-002",
        role: "Production Operator",
        company: "PT. Media Printer Indonesia",
        period: "SEP 1, 2023 — JUN 30, 2026",
        location: "Kw. Industri Tunas Bizpark (2), Harbourfront - Batam Centre Blok C17, Belian, Batam Kota, Batam City, Riau Islands 29464",
        description:
          "Operated industrial printing and precision sticker cutting machinery to deliver high-volume commercial print production with consistent quality control.",
        highlights: [
          "Operated and maintained UV sticker printing machines for commercial production runs.",
          "Handled precision sticker and sheet cutting using Vulcan 350, Vulcan 500, and Rhinotech cutting machines."
        ],
        type: "work",
        badge: "WORK",
      },
      {
        id: "exp-001",
        role: "D3 Informatics Engineering (Semester 5)",
        company: "Politeknik Negeri Batam",
        period: "2024 — PRESENT",
        location: "Batam, Indonesia",
        description:
          "Semester 5 student specializing in Full-Stack Web Development. Building end-to-end applications across Next.js, Laravel, Express.js, Django, and MySQL.",
        highlights: [
          "Coursework: Web Development, Software Engineering, Database Systems, Computer Networks, Data Structures.",
          "Bridging responsive frontend interfaces with scalable REST APIs and relational databases."
        ],
        type: "education",
        badge: "EDUCATION",
      },
      {
        id: "exp-002",
        role: "Senior High School",
        company: "SMAIT Imam Syafi'i",
        period: "2018 — 2021",
        description:
          "Completed senior high school education with a focus on science and general studies.",
        highlights: [],
        type: "education",
        badge: "EDUCATION",
      },
      {
        id: "exp-003",
        role: "Junior High School",
        company: "SMPIT Imam Syafi'i",
        period: "2015 — 2018",
        description:
          "Completed junior high school education at an Islamic integrated school in Batam.",
        highlights: [],
        type: "education",
        badge: "EDUCATION",
      },
    ] as Experience[],
  },
};
