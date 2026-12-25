export type FocusSection = 'skills' | 'projects' | 'about' | null
export type Lang = 'en' | 'id'

export interface ProjectUiUxScreen {
  id: string
  tab: string
  title: string
  summary: string
  elements: string[]
  screenshot?: string
}

export interface ProjectUiUx {
  domainUrl: string
  layoutStyle: string
  targetUsers: string
  userFlow: string[]
  palette: Array<{ name: string; hex: string }>
  screens: ProjectUiUxScreen[]
}

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  techStack: string[]
  image: string
  liveDemoUrl: string
  githubUrl?: string
  githubUrl2?: string
  category: string
  accentColor: string
  highlights: string[]
  uiux: ProjectUiUx
}

export interface Skill {
  name: string
  level: number
  category: 'Frontend' | 'Backend' | 'Tools'
  featured?: boolean
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  location?: string
  description: string
  highlights: string[]
  type: 'work' | 'education'
  badge?: string
}

const sharedSkills: Skill[] = [
  { name: 'React', level: 85, category: 'Frontend', featured: true },
  { name: 'Next.js', level: 85, category: 'Frontend', featured: true },
  { name: 'TypeScript', level: 85, category: 'Frontend', featured: true },
  { name: 'Tailwind CSS', level: 90, category: 'Frontend', featured: true },
  { name: 'Laravel', level: 90, category: 'Backend', featured: true },
  { name: 'Node.js', level: 85, category: 'Backend', featured: true },
  { name: 'MySQL', level: 90, category: 'Backend', featured: true },
  { name: 'Git', level: 90, category: 'Tools', featured: true },
  { name: 'HTML', level: 95, category: 'Frontend' },
  { name: 'CSS', level: 90, category: 'Frontend' },
  { name: 'JavaScript', level: 90, category: 'Frontend' },
  { name: 'Bootstrap', level: 85, category: 'Frontend' },
  { name: 'Blade', level: 85, category: 'Frontend' },
  { name: 'PHP', level: 90, category: 'Backend' },
  { name: 'Python', level: 85, category: 'Backend' },
  { name: 'Django', level: 80, category: 'Backend' },
  { name: 'Express.js', level: 80, category: 'Backend' },
  { name: 'REST API', level: 90, category: 'Backend' },
  { name: 'GitHub', level: 90, category: 'Tools' },
  { name: 'Postman', level: 85, category: 'Tools' },
  { name: 'VS Code', level: 95, category: 'Tools' },
]

export const portfolioData = {
  en: {
    personal: {
      name: 'Agiel Nawawi',
      brand: 'AGIEL DEV',
      firstName: 'AGIEL',
      tagline: 'FULL-STACK DEVELOPER',
      shortBio:
        'I build scalable end-to-end web applications with Next.js, Laravel, Express.js & Django — turning ideas into clean, efficient products.',
      longBio: [
        'I am a Full-Stack Web Developer and Semester 5 Informatics Engineering student at Politeknik Negeri Batam, currently completing a Web Developer internship in the SPI (Satuan Pengawasan Intern) division at PT. Pelayanan Energi Batam.',
        'I specialize in creating end-to-end digital solutions—from crafting intuitive, interactive user interfaces with Next.js, React, Tailwind CSS, and Laravel Blade, to architecting robust RESTful APIs and relational database schemas with Laravel, Express.js, Django, and MySQL.',
      ],
      cvUrl: '/cv-agiel-nawawi.pdf',
      dateStamp: '2026',
      email: 'agielnawawi46@gmail.com',
      phone: '+62 812-7615-9623',
      github: 'https://github.com/agielnawawi46',
      linkedin: 'https://linkedin.com/in/agielnawawi46',
      location: 'Batam, Indonesia',
      languages: [
        { name: 'Indonesian', level: 'Native' },
        { name: 'English', level: 'Intermediate' },
      ],
    },
    skills: sharedSkills,
    projects: [
      {
        id: 'proj-001',
        title: 'Oceara — Marine Tourism Web',
        subtitle: 'Batam Tour Guide Platform',
        description:
          'Responsive full-stack tourism website promoting marine destinations with dynamic travel guides and galleries.',
        longDescription:
          'Developed a responsive full-stack web application to promote marine tourism destinations and interactive travel guides. Implemented backend data routing, dynamic content management, and database storage using Laravel and MySQL. Designed user-friendly, accessible UI interfaces adhering to responsive web design principles and interactive JavaScript features.',
        techStack: ['Laravel', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
        image: '/pro3.png',
        liveDemoUrl: '#',
        githubUrl:
          'https://github.com/ramaramadani/Tim1_Aplikasi_Panduan_Destinasi_Wisata_Bahari.git',
        category: 'Web App',
        accentColor: '#FAF8F2',
        highlights: [
          'Backend data routing & dynamic destination management via Laravel & MySQL',
          'Interactive image galleries and responsive multi-device travel guide layout',
          'Accessible UI focused on visitor discovery and clean navigation',
        ],
        uiux: {
          domainUrl: 'oceara.batam-guide.local',
          layoutStyle: 'Editorial Destination Grid & Split Travel Guide',
          targetUsers: 'Tourists, Local Travelers & Content Admins',
          userFlow: ['Browse Islands', 'Filter Spot', 'Read Route & Tips', 'Explore Gallery'],
          palette: [
            { name: 'Ocean Blue', hex: '#1E5C8B' },
            { name: 'Sky Wave', hex: '#38BDF8' },
            { name: 'Sand Paper', hex: '#FAF8F2' },
          ],
          screens: [
            {
              id: 'home',
              tab: '01 Home & Explorer',
              title: 'Hero Search & Destination Cards',
              summary:
                'Full-width coastal hero banner with instant spot search, category filter chips, and crisp multi-column destination cards displaying ticket estimates and island regions.',
              elements: ['Coastal Hero Banner', 'Region Filter Bar', '3-Col Spot Cards', 'Quick Pin Tags'],
            },
            {
              id: 'guide',
              tab: '02 Travel Guide',
              title: 'Split Route & Itinerary View',
              summary:
                'Two-column guide pairing recommended trip timelines, boat departure notes, and facility checklists alongside transportation access details.',
              elements: ['Timeline Itinerary', 'Ferry & Pier Notes', 'Facility Badges', 'Access Tips Panel'],
            },
            {
              id: 'gallery',
              tab: '03 Gallery & Info',
              title: 'Responsive Photo Gallery',
              summary:
                'JavaScript-powered masonry gallery with category toggles and clean lightbox preview so visitors can inspect coastal spots across desktop and mobile.',
              elements: ['Category Tabs', 'Masonry Grid', 'Lightbox Zoom', 'Visitor Overview'],
            },
          ],
        },
      },
      {
        id: 'proj-002',
        title: 'Arcanum — E-Commerce Clothing',
        subtitle: 'Full-Stack Retail Store',
        description:
          'Full-stack clothing e-commerce platform with catalog management, cart state, and checkout APIs.',
        longDescription:
          'Architected a full-stack e-commerce web platform for clothing product retail. Built dynamic, interactive user interfaces using Laravel Blade paired with Tailwind CSS for responsive layout design. Developed backend business engines and REST APIs utilizing Django Framework and MySQL, integrating user authentication, catalog management, cart states, and checkout.',
        techStack: ['Laravel', 'Django', 'REST API', 'Tailwind CSS', 'MySQL'],
        image: '/pro4.png',
        liveDemoUrl: '#',
        githubUrl: 'https://github.com/johnrevorms/brandcloth.git',
        githubUrl2: 'https://github.com/agielnawawi46/db_arcanum.git',
        category: 'E-Commerce',
        accentColor: '#FAF8F2',
        highlights: [
          'Dynamic storefront built with Laravel Blade & Tailwind CSS',
          'RESTful backend engine powered by Django Framework & MySQL',
          'Complete user auth, product catalog, cart states, and checkout flow',
        ],
        uiux: {
          domainUrl: 'arcanum-apparel.local',
          layoutStyle: 'Minimalist Lookbook Storefront & 2-Step Checkout',
          targetUsers: 'Apparel Shoppers & Store Administrators',
          userFlow: ['Browse Catalog', 'Select Size & Color', 'Add to Cart', 'Checkout Order'],
          palette: [
            { name: 'Jet Ink', hex: '#111827' },
            { name: 'Studio Gray', hex: '#F3F4F6' },
            { name: 'Signal Tag', hex: '#F59E0B' },
          ],
          screens: [
            {
              id: 'catalog',
              tab: '01 Storefront',
              title: 'Editorial Header & Apparel Grid',
              summary:
                'Clean monochrome navigation with live cart counter, category tabs (Hoodies, Tees, Outerwear), and responsive product grid showing hover previews and pricing.',
              elements: ['Sticky Store Nav', 'Category Filter Pills', 'Product Price Cards', 'Quick-Add Action'],
            },
            {
              id: 'product',
              tab: '02 Product Detail',
              title: 'Split Showcase & Size Selector',
              summary:
                'Left apparel photo preview paired with right-column variant controls (`S`, `M`, `L`, `XL`), live stock indicator from Django API, and instant Add-to-Cart feedback.',
              elements: ['Multi-Angle Gallery', 'Size Variant Grid', 'Stock Indicator', 'Add-to-Cart CTA'],
            },
            {
              id: 'checkout',
              tab: '03 Cart & Checkout',
              title: 'Cart Summary & Order Submission',
              summary:
                'Structured item quantity stepper (`- / +`), shipping breakdown, authenticated user validation, and RESTful checkout confirmation state.',
              elements: ['Qty Stepper List', 'Shipping Summary', 'Auth Verification', 'Confirm Order CTA'],
            },
          ],
        },
      },
      {
        id: 'proj-003',
        title: 'Pemlat — Equipment Borrowing',
        subtitle: 'Campus Lab & Room Management',
        description:
          'Web-based equipment and room borrowing system automating request, approval, and return workflows.',
        longDescription:
          'Engineered a web-based equipment management system to automate borrowing and return workflows for operational efficiency. Developed high-performance, responsive user interfaces using Next.js, and architected scalable RESTful APIs with Express.js and Node.js backed by an optimized relational MySQL database.',
        techStack: ['Next.js', 'Express.js', 'Node.js', 'MySQL'],
        image: '/pro2.png',
        liveDemoUrl: '#',
        githubUrl: 'https://github.com/agielnawawi46/pemlat.git',
        category: 'Web App',
        accentColor: '#FAF8F2',
        highlights: [
          'Fast, responsive Next.js client with streamlined borrowing request flows',
          'Scalable Node.js & Express.js REST API handling asynchronous requests',
          'Relational MySQL schema tracking inventory items, user roles, and transaction logs',
        ],
        uiux: {
          domainUrl: 'pemlat.campus-lab.local',
          layoutStyle: 'Sidebar Inventory Workspace & Status Pipeline',
          targetUsers: 'Students, Lecturers & Campus Lab Technicians',
          userFlow: ['Check Availability', 'Pick Date Slot', 'Submit Borrow Form', 'Verify Return'],
          palette: [
            { name: 'Lab Teal', hex: '#447475' },
            { name: 'Slate Navy', hex: '#1E293B' },
            { name: 'Mint Ready', hex: '#10B981' },
          ],
          screens: [
            {
              id: 'inventory',
              tab: '01 Asset Catalog',
              title: 'Equipment & Room Availability Grid',
              summary:
                'Sidebar workspace categorizing lab equipment and rooms with live availability badges (`Available` / `Booked`), search box, and one-click borrow triggers.',
              elements: ['Category Sidebar', 'Live Status Badges', 'Asset Stock Count', 'Borrow Trigger'],
            },
            {
              id: 'request',
              tab: '02 Request Form',
              title: 'Guided Borrowing Schedule Form',
              summary:
                'Clean single-column reservation form capturing borrower ID, pickup/return time slots, item quantity, and usage notes via Express.js REST endpoints.',
              elements: ['Asset Summary Card', 'Date & Time Picker', 'Qty Validator', 'Async Submit CTA'],
            },
            {
              id: 'tracking',
              tab: '03 Approval Logs',
              title: 'Technician Approval & Return Table',
              summary:
                'Operational table tracking pending requests, active loans, overdue alerts, and quick `Approve` / `Returned` state transitions.',
              elements: ['Status Count Cards', 'Searchable Log Table', 'Approve / Reject Row', 'Return Checkmark'],
            },
          ],
        },
      },
      {
        id: 'proj-004',
        title: 'DanaKarya — Cooperative System',
        subtitle: 'Smart Cooperative Platform',
        description:
          'Enterprise-grade savings, loans, and installment tracking platform with Role-Based Access Control.',
        longDescription:
          'Developed an enterprise-grade web application to digitize internal employee savings, loans, and installment tracking. Built secure REST APIs using Laravel for seamless data communication across modules, implemented Role-Based Access Control (RBAC) and encrypted authentication, and optimized relational queries in MySQL.',
        techStack: ['Laravel', 'REST API', 'MySQL'],
        image: '/pro1.png',
        liveDemoUrl: '#',
        githubUrl: 'https://github.com/agielnawawi46/danakarya-app.git',
        category: 'FinTech App',
        accentColor: '#FAF8F2',
        highlights: [
          'Digitized employee savings, loans, and monthly installment tracking',
          'Role-Based Access Control (RBAC) & encrypted auth safeguarding financial records',
          'Secure Laravel REST API architecture with optimized MySQL queries',
        ],
        uiux: {
          domainUrl: 'danakarya.coop.local',
          layoutStyle: 'RBAC Financial Dashboard & Structured Ledger',
          targetUsers: 'Cooperative Members, Treasurers & Finance Admins',
          userFlow: ['Sign In (RBAC)', 'View Balance', 'Submit Loan / Saving', 'Track Installments'],
          palette: [
            { name: 'Trust Navy', hex: '#234176' },
            { name: 'Growth Green', hex: '#3BA54A' },
            { name: 'Accent Gold', hex: '#C59B27' },
          ],
          screens: [
            {
              id: 'dashboard',
              tab: '01 Finance Hub',
              title: 'Member Balance & Monthly KPI View',
              summary:
                'High-contrast financial cards displaying Principal/Mandatory Savings, Active Loan Balance, and upcoming due date alongside role-scoped navigation.',
              elements: ['Savings & Loan KPIs', 'RBAC Role Pill', 'Monthly Trend Bars', 'Quick Actions'],
            },
            {
              id: 'submission',
              tab: '02 Loan Simulator',
              title: 'Interactive Loan & Deposit Form',
              summary:
                'Two-panel form calculating estimated monthly installments dynamically as tenor or amount changes before saving through validated Laravel APIs.',
              elements: ['Tenor Selector', 'Installment Preview', 'Validation Guards', 'Submit Application'],
            },
            {
              id: 'ledger',
              tab: '03 Ledger Table',
              title: 'Installment History & Payment Status',
              summary:
                'Clean tabular financial ledger with month filters, payment type badges (`Deposit` / `Installment`), remaining balance column, and verification status.',
              elements: ['Period Filter Bar', 'Transaction Ledger', 'Paid / Due Pills', 'Balance Summary'],
            },
          ],
        },
      },
      {
        id: 'proj-005',
        title: 'SIMAK — Audit & Compliance Platform',
        subtitle: 'PT. Pelayanan Energi Batam (SPI Division)',
        description:
          'Integrated enterprise web platform for SPI, company divisions, and management to digitally collaborate on audits, consultations, and compliance tracking.',
        longDescription:
          'SIMAK (Sistem Informasi Manajemen Audit & Kepatuhan) is an integrated web platform built for PT. Pelayanan Energi Batam, used by Satuan Pengawasan Intern (SPI), company divisions, and executive management to digitally manage audit workflows, consultation services, and corporate compliance—from work planning and document inspection to follow-up monitoring. Engineered with Laravel 13 (PHP 8.3+), Blade, Tailwind CSS, Alpine.js, Axios, Chart.js, and Vite, featuring @peb.co.id Google Workspace SSO (Laravel Socialite), 8-role RBAC (Spatie Laravel Permission), automated PDF/Word/CSV/ZIP exports (DomPDF, PHPWord, League CSV, ZipArchive), SQLite/MySQL persistence, PHPUnit tests, and Laravel Pint.',
        techStack: [
          'Laravel 13',
          'PHP 8.3+',
          'Tailwind CSS',
          'Alpine.js',
          'Chart.js',
          'Axios',
          'Socialite SSO',
          'Spatie RBAC',
          'DomPDF',
          'PHPWord',
          'SQLite / MySQL',
          'PHPUnit',
        ],
        image: '/simak.jpg',
        liveDemoUrl: '#',
        category: 'Enterprise Web',
        accentColor: '#FAF8F2',
        highlights: [
          'End-to-end digital audit lifecycle: work planning, document inspection, consultation requests, and finding follow-up monitoring',
          'Google Workspace OAuth 2.0 SSO (@peb.co.id via Laravel Socialite) & 8-role Spatie RBAC (Staff, Asman, Manager, Auditor, KSPI, Director, Commissioner, Admin)',
          'Interactive dashboard charts (Chart.js, Alpine.js, Axios) plus official PDF, Word, CSV, and ZIP document exports (DomPDF, PHPWord, League CSV, ZipArchive)',
          'Tested with PHPUnit 12 automated feature & unit tests and standardized via Laravel Pint',
        ],
        uiux: {
          domainUrl: 'simak.peb.co.id',
          layoutStyle: 'Enterprise SPI Workspace with Sidebar & Chart Analytics',
          targetUsers: 'SPI Auditors, Company Divisions, Directors & Commissioners',
          userFlow: ['SSO Login (@peb.co.id)', 'Audit Plan', 'Inspect Docs & Consult', 'Export & Monitor'],
          palette: [
            { name: 'SPI Teal', hex: '#14B8A6' },
            { name: 'Corp Blue', hex: '#1D4ED8' },
            { name: 'Slate Ink', hex: '#0F172A' },
          ],
          screens: [
            {
              id: 'dashboard',
              tab: '01 SPI Dashboard',
              title: 'Executive Audit Analytics & KPI Overview',
              summary:
                'Collapsible Alpine.js sidebar paired with executive KPI counters and Chart.js visualizations tracking active audits, division compliance rates, and open findings.',
              elements: ['Collapsible Sidebar', '4 Audit KPI Cards', 'Chart.js Bar & Donut', 'Live Search Bar'],
            },
            {
              id: 'workflow',
              tab: '02 Audit & Follow-Up',
              title: 'Document Verification & Consultation Workspace',
              summary:
                'Structured audit execution screen with Ajax file upload progress (Axios), document review checklists, internal consultation threads, and finding follow-up tracking.',
              elements: ['Audit Stage Tabs', 'Ajax File Uploader', 'Checklist Statuses', 'Consultation Thread'],
            },
            {
              id: 'exports',
              tab: '03 SSO & Exports',
              title: '8-Role RBAC & Official Document Generator',
              summary:
                'Corporate @peb.co.id Google OAuth 2.0 sign-in gateway, 8-tier Spatie permission controls, and print-ready generators for Surat Tugas (.PDF), BAK (.DOCX), CSV, and ZIP backups.',
              elements: ['Google SSO Gate', '8-Role RBAC Matrix', 'PDF / DOCX Generators', 'ZIP Archive Backup'],
            },
          ],
        },
      },
    ] as Project[],
    experiences: [
      {
        id: 'work-001',
        role: 'Web Developer Intern (SPI Division)',
        company: 'PT. Pelayanan Energi Batam',
        period: 'AUG 19, 2026 — APR 4, 2027',
        location:
          'Gedung Graha Energi Lt. 3, Jl. Terusan Brigjen Katamso KM 8, Tanjung Uncang, Batam 29424',
        description:
          'Assigned to the SPI (Satuan Pengawasan Intern / Internal Audit) division, handling full-stack web development to design and build SIMAK — an integrated audit, consultation, and compliance platform.',
        highlights: [
          'Building SIMAK (Sistem Informasi Manajemen Audit & Kepatuhan) using Laravel 13, PHP 8.3+, Tailwind CSS, Alpine.js, and Chart.js.',
          'Implementing Google Workspace SSO (@peb.co.id), 8-role Spatie RBAC, and automated PDF/Word/CSV/ZIP document generation.',
        ],
        type: 'work',
        badge: 'INTERNSHIP',
      },
      {
        id: 'work-002',
        role: 'Production Operator',
        company: 'PT. Media Printer Indonesia',
        period: 'SEP 1, 2023 — JUN 30, 2026',
        location:
          'Kw. Industri Tunas Bizpark (2), Harbourfront - Batam Centre Blok C17, Belian, Batam Kota, Batam City, Riau Islands 29464',
        description:
          'Operated industrial printing and precision sticker cutting machinery to deliver high-volume commercial print production with consistent quality control.',
        highlights: [
          'Operated and maintained UV sticker printing machines for commercial production runs.',
          'Handled precision sticker and sheet cutting using Vulcan 350, Vulcan 500, and Rhinotech cutting machines.',
        ],
        type: 'work',
        badge: 'WORK',
      },
      {
        id: 'exp-001',
        role: 'D3 Informatics Engineering (Semester 5)',
        company: 'Politeknik Negeri Batam',
        period: '2024 — PRESENT',
        location: 'Batam, Indonesia',
        description:
          'Semester 5 student specializing in Full-Stack Web Development. Building end-to-end applications across Next.js, Laravel, Express.js, Django, and MySQL.',
        highlights: [
          'Coursework: Web Development, Software Engineering, Database Systems, Computer Networks, Data Structures.',
          'Bridging responsive frontend interfaces with scalable REST APIs and relational databases.',
        ],
        type: 'education',
        badge: 'EDUCATION',
      },
      {
        id: 'exp-002',
        role: 'Senior High School',
        company: "SMAIT Imam Syafi'i",
        period: '2018 — 2021',
        description:
          'Completed senior high school education with a focus on science and general studies.',
        highlights: [],
        type: 'education',
        badge: 'EDUCATION',
      },
      {
        id: 'exp-003',
        role: 'Junior High School',
        company: "SMPIT Imam Syafi'i",
        period: '2015 — 2018',
        description:
          'Completed junior high school education at an Islamic integrated school in Batam.',
        highlights: [],
        type: 'education',
        badge: 'EDUCATION',
      },
    ] as Experience[],
  },
  id: {
    personal: {
      name: 'Agiel Nawawi',
      brand: 'AGIEL DEV',
      firstName: 'AGIEL',
      tagline: 'FULL-STACK DEVELOPER',
      shortBio:
        'Saya membangun aplikasi web end-to-end yang skalabel dengan Next.js, Laravel, Express.js & Django — mengubah ide menjadi produk yang rapi dan efisien.',
      longBio: [
        'Saya adalah Full-Stack Web Developer dan mahasiswa D3 Teknik Informatika Semester 5 di Politeknik Negeri Batam, yang saat ini sedang melaksanakan magang sebagai Web Developer di divisi SPI (Satuan Pengawasan Intern) PT. Pelayanan Energi Batam.',
        'Saya berfokus merancang solusi digital secara menyeluruh—mulai dari antarmuka pengguna yang responsif dengan Next.js, React, Tailwind CSS, dan Laravel Blade, hingga arsitektur RESTful API serta basis data relasional menggunakan Laravel, Express.js, Django, dan MySQL.',
      ],
      cvUrl: '/cv-agiel-nawawi.pdf',
      dateStamp: '2026',
      email: 'agielnawawi46@gmail.com',
      phone: '+62 812-7615-9623',
      github: 'https://github.com/agielnawawi46',
      linkedin: 'https://linkedin.com/in/agielnawawi46',
      location: 'Batam, Indonesia',
      languages: [
        { name: 'Bahasa Indonesia', level: 'Penutur Asli' },
        { name: 'Bahasa Inggris', level: 'Menengah' },
      ],
    },
    skills: sharedSkills,
    projects: [
      {
        id: 'proj-001',
        title: 'Oceara — Wisata Bahari Batam',
        subtitle: 'Platform Panduan Wisata Bahari',
        description:
          'Website pariwisata full-stack responsif untuk mempromosikan destinasi bahari lengkap dengan panduan perjalanan dan galeri interaktif.',
        longDescription:
          'Mengembangkan aplikasi web full-stack responsif untuk mempromosikan destinasi wisata bahari dan panduan perjalanan interaktif. Membangun perutean data backend, pengelolaan konten dinamis, dan penyimpanan database dengan Laravel serta MySQL, dilengkapi antarmuka responsif dan fitur galeri JavaScript yang mudah digunakan.',
        techStack: ['Laravel', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
        image: '/pro3.png',
        liveDemoUrl: '#',
        githubUrl:
          'https://github.com/ramaramadani/Tim1_Aplikasi_Panduan_Destinasi_Wisata_Bahari.git',
        category: 'Aplikasi Web',
        accentColor: '#FAF8F2',
        highlights: [
          'Perutean backend & pengelolaan destinasi dinamis dengan Laravel & MySQL',
          'Galeri gambar interaktif dan tata letak panduan wisata responsif',
          'Antarmuka ramah pengunjung dengan navigasi informasi yang jelas',
        ],
        uiux: {
          domainUrl: 'oceara.batam-guide.local',
          layoutStyle: 'Grid Destinasi Editorial & Panduan Split-Layout',
          targetUsers: 'Wisatawan, Pelancong Lokal & Admin Konten',
          userFlow: ['Jelajahi Pulau', 'Filter Destinasi', 'Baca Rute & Tips', 'Buka Galeri'],
          palette: [
            { name: 'Biru Laut', hex: '#1E5C8B' },
            { name: 'Ombak Langit', hex: '#38BDF8' },
            { name: 'Pasir Pantai', hex: '#FAF8F2' },
          ],
          screens: [
            {
              id: 'home',
              tab: '01 Beranda & Eksplor',
              title: 'Hero Pencarian & Kartu Destinasi',
              summary:
                'Banner pantai penuh dengan kolom pencarian spot instan, tombol filter kategori wilayah, serta kartu destinasi multi-kolom berisi estimasi tiket dan lokasi.',
              elements: ['Banner Wisata', 'Filter Wilayah', 'Kartu Spot 3-Kolom', 'Tag Lokasi Cepat'],
            },
            {
              id: 'guide',
              tab: '02 Panduan Rute',
              title: 'Tampilan Rute & Jadwal Perjalanan',
              summary:
                'Tata letak dua kolom yang memadukan alur jam kunjungan, catatan keberangkatan kapal, dan daftar fasilitas wisata secara ringkas.',
              elements: ['Alur Itinerary', 'Info Dermaga & Kapal', 'Badge Fasilitas', 'Tips Akses Lokasi'],
            },
            {
              id: 'gallery',
              tab: '03 Galeri & Info',
              title: 'Galeri Foto Responsif',
              summary:
                'Galeri masonry bertenaga JavaScript dengan filter kategori dan pratinjau lightbox agar pengunjung mudah melihat suasana destinasi di desktop maupun mobile.',
              elements: ['Tab Kategori', 'Grid Masonry', 'Zoom Lightbox', 'Ringkasan Wisata'],
            },
          ],
        },
      },
      {
        id: 'proj-002',
        title: 'Arcanum — E-Commerce Pakaian',
        subtitle: 'Toko Retail Full-Stack',
        description:
          'Platform e-commerce pakaian full-stack dengan manajemen katalog, keranjang belanja, dan REST API checkout.',
        longDescription:
          'Merancang platform web e-commerce full-stack untuk penjualan produk pakaian. Membangun antarmuka toko dinamis menggunakan Laravel Blade dan Tailwind CSS agar responsif di berbagai perangkat, serta mengembangkan mesin bisnis backend dan REST API memakai Django Framework dan MySQL termasuk autentikasi, katalog, keranjang, dan checkout.',
        techStack: ['Laravel', 'Django', 'REST API', 'Tailwind CSS', 'MySQL'],
        image: '/pro4.png',
        liveDemoUrl: '#',
        githubUrl: 'https://github.com/johnrevorms/brandcloth.git',
        githubUrl2: 'https://github.com/agielnawawi46/db_arcanum.git',
        category: 'E-Commerce',
        accentColor: '#FAF8F2',
        highlights: [
          'Storefront dinamis berbasis Laravel Blade & Tailwind CSS',
          'Engine RESTful backend dengan Django Framework & MySQL',
          'Alur autentikasi pengguna, katalog produk, keranjang, dan checkout lengkap',
        ],
        uiux: {
          domainUrl: 'arcanum-apparel.local',
          layoutStyle: 'Storefront Lookbook Minimalis & Checkout 2 Langkah',
          targetUsers: 'Pembeli Pakaian & Admin Toko',
          userFlow: ['Lihat Katalog', 'Pilih Ukuran & Warna', 'Tambah ke Keranjang', 'Checkout'],
          palette: [
            { name: 'Jet Ink', hex: '#111827' },
            { name: 'Studio Abu', hex: '#F3F4F6' },
            { name: 'Label Aksen', hex: '#F59E0B' },
          ],
          screens: [
            {
              id: 'catalog',
              tab: '01 Storefront',
              title: 'Header Editorial & Katalog Pakaian',
              summary:
                'Navigasi monokrom bersih lengkap dengan penghitung keranjang, tab kategori (Hoodie, Kaos, Outerwear), serta grid produk responsif dengan harga dan tombol cepat.',
              elements: ['Navbar Toko', 'Filter Kategori', 'Kartu Produk & Harga', 'Tombol Quick-Add'],
            },
            {
              id: 'product',
              tab: '02 Detail Produk',
              title: 'Preview Pakaian & Pemilih Ukuran',
              summary:
                'Foto produk di kiri dipadukan dengan pilihan ukuran (`S`, `M`, `L`, `XL`), status stok langsung dari API Django, dan umpan balik tombol Tambah ke Keranjang.',
              elements: ['Galeri Multi-Sudut', 'Pilihan Ukuran', 'Status Stok API', 'Tombol Keranjang'],
            },
            {
              id: 'checkout',
              tab: '03 Keranjang & Checkout',
              title: 'Ringkasan Belanja & Proses Pesanan',
              summary:
                'Pengatur jumlah item (`- / +`), rincian biaya kirim, validasi sesi pengguna terautentikasi, dan konfirmasi checkout terhubung ke backend REST.',
              elements: ['Stepper Jumlah', 'Ringkasan Kirim', 'Validasi Akun', 'Tombol Buat Pesanan'],
            },
          ],
        },
      },
      {
        id: 'proj-003',
        title: 'Pemlat — Peminjaman Alat',
        subtitle: 'Manajemen Lab & Ruangan Kampus',
        description:
          'Sistem peminjaman peralatan dan ruangan berbasis web yang mengotomatiskan pengajuan, persetujuan, dan pengembalian.',
        longDescription:
          'Merekayasa sistem manajemen peminjaman peralatan berbasis web untuk mengotomatiskan alur pinjam-kembali guna meningkatkan efisiensi operasional. Mengembangkan UI cepat dan responsif dengan Next.js serta merancang RESTful API skalabel memakai Express.js dan Node.js dengan skema relasional MySQL yang teroptimasi.',
        techStack: ['Next.js', 'Express.js', 'Node.js', 'MySQL'],
        image: '/pro2.png',
        liveDemoUrl: '#',
        githubUrl: 'https://github.com/agielnawawi46/pemlat.git',
        category: 'Aplikasi Web',
        accentColor: '#FAF8F2',
        highlights: [
          'Klien Next.js responsif dengan alur pengajuan peminjaman yang praktis',
          'REST API Node.js & Express.js untuk menangani permintaan secara asinkron',
          'Skema MySQL relasional untuk pelacakan inventaris, peran pengguna, dan riwayat transaksi',
        ],
        uiux: {
          domainUrl: 'pemlat.campus-lab.local',
          layoutStyle: 'Workspace Sidebar Inventaris & Pipeline Persetujuan',
          targetUsers: 'Mahasiswa, Dosen & Teknisi Laboratorium',
          userFlow: ['Cek Ketersediaan', 'Pilih Jadwal', 'Kirim Form Pinjam', 'Verifikasi Kembali'],
          palette: [
            { name: 'Teal Lab', hex: '#447475' },
            { name: 'Slate Gelap', hex: '#1E293B' },
            { name: 'Hijau Siap', hex: '#10B981' },
          ],
          screens: [
            {
              id: 'inventory',
              tab: '01 Katalog Aset',
              title: 'Grid Ketersediaan Alat & Ruangan',
              summary:
                'Workspace sidebar untuk memilih alat lab atau ruangan dengan badge status langsung (`Tersedia` / `Dipinjam`), kolom cari, dan tombol pinjam satu klik.',
              elements: ['Sidebar Kategori', 'Badge Status Stok', 'Jumlah Unit', 'Tombol Ajukan Pinjam'],
            },
            {
              id: 'request',
              tab: '02 Form Pengajuan',
              title: 'Formulir Jadwal Peminjaman Terpandu',
              summary:
                'Formulir satu kolom yang rapi untuk mengisi NIM/ID peminjam, rentang tanggal-jam pakai, jumlah unit, dan keperluan melalui endpoint Express.js.',
              elements: ['Ringkasan Aset', 'Pemilih Tanggal & Jam', 'Validasi Kuantitas', 'Tombol Kirim Asinkron'],
            },
            {
              id: 'tracking',
              tab: '03 Log Persetujuan',
              title: 'Tabel Verifikasi & Pengembalian Teknisi',
              summary:
                'Tabel operasional untuk memantau pengajuan masuk, barang aktif dipinjam, tenggat kembali, dan aksi cepat `Setujui` / `Dikembalikan`.',
              elements: ['Kartu Hitung Status', 'Tabel Riwayat', 'Aksi Setuju / Tolak', 'Checklist Kembali'],
            },
          ],
        },
      },
      {
        id: 'proj-004',
        title: 'DanaKarya — Sistem Koperasi',
        subtitle: 'Platform Koperasi Digital',
        description:
          'Platform simpan pinjam dan pelacakan angsuran tingkat perusahaan dilengkapi Role-Based Access Control (RBAC).',
        longDescription:
          'Mengembangkan aplikasi web untuk mendigitalisasi pencatatan simpanan, pinjaman, dan angsuran karyawan secara terstruktur. Membangun REST API aman dengan Laravel untuk integrasi antarmodul, menerapkan Role-Based Access Control (RBAC) serta autentikasi terenkripsi, dan mengoptimalkan kueri relasional pada MySQL.',
        techStack: ['Laravel', 'REST API', 'MySQL'],
        image: '/pro1.png',
        liveDemoUrl: '#',
        githubUrl: 'https://github.com/agielnawawi46/danakarya-app.git',
        category: 'Aplikasi FinTech',
        accentColor: '#FAF8F2',
        highlights: [
          'Digitalisasi pencatatan simpanan, pinjaman, dan angsuran bulanan karyawan',
          'Kontrol akses berbasis peran (RBAC) & autentikasi terenkripsi menjaga data keuangan',
          'Arsitektur REST API Laravel aman dengan kueri MySQL yang teroptimasi',
        ],
        uiux: {
          domainUrl: 'danakarya.coop.local',
          layoutStyle: 'Dashboard Keuangan RBAC & Buku Besar Terstruktur',
          targetUsers: 'Anggota Koperasi, Bendahara & Admin Keuangan',
          userFlow: ['Masuk (RBAC)', 'Cek Saldo', 'Ajukan Pinjaman/Simpanan', 'Pantau Angsuran'],
          palette: [
            { name: 'Biru Navy', hex: '#234176' },
            { name: 'Hijau Tumbuh', hex: '#3BA54A' },
            { name: 'Emas Aksen', hex: '#C59B27' },
          ],
          screens: [
            {
              id: 'dashboard',
              tab: '01 Hub Keuangan',
              title: 'Ringkasan Saldo & KPI Bulanan Anggota',
              summary:
                'Kartu keuangan berkontras tinggi yang menampilkan Simpanan Pokok/Wajib, Sisa Pinjaman Aktif, dan jatuh tempo berikutnya sesuai hak akses peran.',
              elements: ['KPI Simpan & Pinjam', 'Label Peran RBAC', 'Grafik Tren Bulanan', 'Aksi Transaksi Cepat'],
            },
            {
              id: 'submission',
              tab: '02 Simulasi Pinjam',
              title: 'Formulir Simpanan & Kalkulator Angsuran',
              summary:
                'Form dua panel yang menghitung simulasi cicilan per bulan otomatis saat tenor atau nominal diubah sebelum disimpan lewat API Laravel.',
              elements: ['Pilihan Tenor', 'Pratinjau Cicilan', 'Validasi Nominal', 'Kirim Pengajuan'],
            },
            {
              id: 'ledger',
              tab: '03 Buku Angsuran',
              title: 'Riwayat Mutasi & Status Pembayaran',
              summary:
                'Tabel mutasi transaksi lengkap dengan filter bulan, jenis transaksi (`Simpanan` / `Angsuran`), sisa pokok berjalan, dan badge status lunas.',
              elements: ['Filter Periode', 'Tabel Mutasi MySQL', 'Badge Lunas / Tempo', 'Rekap Saldo'],
            },
          ],
        },
      },
      {
        id: 'proj-005',
        title: 'SIMAK — Platform Audit & Kepatuhan',
        subtitle: 'PT. Pelayanan Energi Batam (Divisi SPI)',
        description:
          'Platform web terpadu milik PT Pelayanan Energi Batam yang digunakan SPI bersama seluruh divisi dan manajemen untuk mengelola audit, konsultasi, dan kepatuhan secara digital.',
        longDescription:
          'SIMAK (Sistem Informasi Manajemen Audit & Kepatuhan) adalah platform web terpadu milik PT Pelayanan Energi Batam yang digunakan oleh Satuan Pengawasan Intern (SPI) bersama seluruh divisi dan jajaran manajemen untuk mengelola proses audit, konsultasi, dan kepatuhan perusahaan secara digital—mulai dari perencanaan kerja, pemeriksaan dokumen, pengajuan layanan konsultasi, hingga pemantauan tindak lanjut temuan. Dibangun dengan Laravel 13 (PHP 8.3+), Blade, Tailwind CSS, Alpine.js, Axios, Chart.js, dan Vite; mendukung Google Workspace SSO (@peb.co.id via Socialite), RBAC 8 peran (Spatie Permission), ekspor PDF/Word/CSV/ZIP (DomPDF, PHPWord, League CSV, ZipArchive), SQLite/MySQL, PHPUnit, dan Laravel Pint.',
        techStack: [
          'Laravel 13',
          'PHP 8.3+',
          'Tailwind CSS',
          'Alpine.js',
          'Chart.js',
          'Axios',
          'Socialite SSO',
          'Spatie RBAC',
          'DomPDF',
          'PHPWord',
          'SQLite / MySQL',
          'PHPUnit',
        ],
        image: '/simak.jpg',
        liveDemoUrl: '#',
        category: 'Web Enterprise',
        accentColor: '#FAF8F2',
        highlights: [
          'Siklus audit digital terpadu: perencanaan kerja, pemeriksaan dokumen, layanan konsultasi, hingga monitoring tindak lanjut temuan',
          'Google Workspace OAuth 2.0 SSO (@peb.co.id via Socialite) & 8 peran Spatie RBAC (Staff, Asman, Manager, Auditor, KSPI, Direktur, Komisaris, Admin)',
          'Grafik dashboard interaktif (Chart.js, Alpine.js, Axios) serta ekspor resmi PDF, Word, CSV, dan Backup .ZIP (DomPDF, PHPWord, League CSV, ZipArchive)',
          'Teruji otomatis dengan PHPUnit 12 (feature & unit test) serta format kode konsisten menggunakan Laravel Pint',
        ],
        uiux: {
          domainUrl: 'simak.peb.co.id',
          layoutStyle: 'Workspace Enterprise SPI dengan Sidebar & Analitik Chart',
          targetUsers: 'Auditor SPI, Seluruh Divisi, Direktur & Komisaris',
          userFlow: ['Login SSO (@peb.co.id)', 'Rencana Kerja', 'Periksa & Konsultasi', 'Ekspor & Pantau'],
          palette: [
            { name: 'Teal SPI', hex: '#14B8A6' },
            { name: 'Biru Korporat', hex: '#1D4ED8' },
            { name: 'Slate Gelap', hex: '#0F172A' },
          ],
          screens: [
            {
              id: 'dashboard',
              tab: '01 Dashboard SPI',
              title: 'Ringkasan Eksekutif & Grafik Analitik Audit',
              summary:
                'Sidebar Alpine.js yang dapat dilipat dipadukan dengan kartu KPI audit serta grafik Chart.js untuk memantau progres pemeriksaan, kepatuhan divisi, dan status temuan.',
              elements: ['Sidebar Lipat', '4 Kartu KPI Audit', 'Grafik Chart.js', 'Pencarian Cepat'],
            },
            {
              id: 'workflow',
              tab: '02 Audit & Tindak Lanjut',
              title: 'Workspace Pemeriksaan Berkas & Konsultasi',
              summary:
                'Antarmuka pelaksanaan audit dengan progres unggah berkas AJAX (Axios), daftar periksa dokumen, alur pengajuan konsultasi, dan pemantauan tindak lanjut.',
              elements: ['Tab Tahapan Audit', 'Progres Upload AJAX', 'Status Periksa Berkas', 'Diskusi Konsultasi'],
            },
            {
              id: 'exports',
              tab: '03 SSO & Ekspor',
              title: 'RBAC 8 Peran & Generator Dokumen Resmi',
              summary:
                'Gerbang masuk Google Workspace SSO (@peb.co.id), kontrol hak akses 8 peran Spatie, dan ekspor otomatis Surat Tugas (.PDF), BAK (.DOCX), CSV, serta Backup .ZIP.',
              elements: ['Gerbang Google SSO', 'Matriks 8 Peran RBAC', 'Ekspor PDF / DOCX', 'Backup Arsip .ZIP'],
            },
          ],
        },
      },
    ] as Project[],
    experiences: [
      {
        id: 'work-001',
        role: 'Web Developer Intern (Divisi SPI)',
        company: 'PT. Pelayanan Energi Batam',
        period: '19 AGUSTUS 2026 — 4 APRIL 2027',
        location:
          'Gedung Graha Energi Lt. 3, Jl. Terusan Brigjen Katamso KM 8, Tanjung Uncang, Batam 29424',
        description:
          'Menjalankan magang di divisi SPI (Satuan Pengawasan Intern) dengan tanggung jawab full-stack web development merancang dan membangun SIMAK — platform terpadu manajemen audit, konsultasi, dan kepatuhan.',
        highlights: [
          'Membangun SIMAK (Sistem Informasi Manajemen Audit & Kepatuhan) memakai Laravel 13, PHP 8.3+, Tailwind CSS, Alpine.js, dan Chart.js.',
          'Mengimplementasikan Google Workspace SSO (@peb.co.id), 8 peran Spatie RBAC, serta ekspor dokumen PDF/Word/CSV/ZIP otomatis.',
        ],
        type: 'work',
        badge: 'MAGANG',
      },
      {
        id: 'work-002',
        role: 'Operator Produksi',
        company: 'PT. Media Printer Indonesia',
        period: '1 SEPTEMBER 2023 — 30 JUNI 2026',
        location:
          'Kw. Industri Tunas Bizpark (2), Harbourfront - Batam Centre Blok C17, Belian, Batam Kota, Kota Batam, Kepulauan Riau 29464',
        description:
          'Mengoperasikan mesin cetak stiker UV dan mesin cutting presisi untuk memenuhi produksi cetak komersial bervolume tinggi dengan kontrol kualitas yang konsisten.',
        highlights: [
          'Mengoperasikan dan merawat mesin print stiker UV untuk kebutuhan produksi komersial.',
          'Menangani proses cutting stiker presisi menggunakan mesin cutting Vulcan 350, Vulcan 500, dan Rhinotech.',
        ],
        type: 'work',
        badge: 'KERJA',
      },
      {
        id: 'exp-001',
        role: 'D3 Teknik Informatika (Semester 5)',
        company: 'Politeknik Negeri Batam',
        period: '2024 — SEKARANG',
        location: 'Batam, Indonesia',
        description:
          'Mahasiswa Semester 5 dengan fokus pada Full-Stack Web Development. Membangun aplikasi web menyeluruh menggunakan Next.js, Laravel, Express.js, Django, dan MySQL.',
        highlights: [
          'Mata Kuliah: Pengembangan Web, Rekayasa Perangkat Lunak, Sistem Basis Data, Jaringan Komputer, Struktur Data.',
          'Mengintegrasikan antarmuka frontend responsif dengan REST API skalabel dan basis data relasional.',
        ],
        type: 'education',
        badge: 'PENDIDIKAN',
      },
      {
        id: 'exp-002',
        role: 'Sekolah Menengah Atas',
        company: "SMAIT Imam Syafi'i",
        period: '2018 — 2021',
        description:
          'Menyelesaikan pendidikan tingkat SMA dengan fokus pada bidang sains dan studi umum.',
        highlights: [],
        type: 'education',
        badge: 'PENDIDIKAN',
      },
      {
        id: 'exp-003',
        role: 'Sekolah Menengah Pertama',
        company: "SMPIT Imam Syafi'i",
        period: '2015 — 2018',
        description:
          'Menyelesaikan pendidikan tingkat SMP di sekolah Islam terpadu di Batam.',
        highlights: [],
        type: 'education',
        badge: 'PENDIDIKAN',
      },
    ] as Experience[],
  },
}

export const uiCopy = {
  en: {
    nav: {
      home: 'HOME',
      skills: 'SKILLS',
      projects: 'PROJECTS',
      about: 'ABOUT',
      experience: 'EXPERIENCE',
      blog: 'BLOG',
      contact: 'CONTACT ME',
      goTop: 'Go to top',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      greeting: "HEY, I'M",
      titleLine1: 'FULL-STACK',
      titleLine2: 'DEVELOPER',
      viewWork: 'VIEW MY WORK',
      downloadCv: 'DOWNLOAD RESUME',
      connectWithMe: 'CONNECT WITH ME',
      openToWork: 'OPEN TO WORK',
      projectsBuilt: '5+ PROJECTS BUILT',
      biodataTitle: 'PERSONAL BIODATA',
      biodataLabels: {
        name: 'Name',
        status: 'Status',
        campus: 'Campus',
        based: 'Based',
        email: 'Email',
      },
      biodataStatus: 'Informatics Eng. (Sem 5)',
      portraitAlt: 'Agiel Nawawi portrait',
    },
    skills: {
      heading: 'SKILLS',
      toggleAria: 'Toggle full skills list',
      hideAllMobile: 'Hide All',
      allCountMobile: 'All',
      coreStack: 'CORE STACK • FULL-STACK WEB ENGINEERING',
      viewAll: 'VIEW ALL',
      hideFullStack: 'HIDE FULL STACK',
      toolkitHeading: 'COMPLETE TECHNICAL TOOLKIT',
      allCategory: 'ALL',
    },
    projects: {
      heading: 'FEATURED PROJECTS',
      viewAll: 'VIEW ALL PROJECTS',
      prev: 'Previous project',
      next: 'Next project',
      openDetailsPrefix: 'Open details for',
      moreCount: 'MORE',
      viewDetails: 'UI/UX & DETAILS',
      uiuxPrefix: 'UI/UX:',
      uiuxScreensUnit: 'SCREENS',
      showProjectPrefix: 'Show project',
    },
    about: {
      heading: 'ABOUT ME',
      whoAmI: 'WHO AM I?',
      stats: [
        { label: 'PROJECTS BUILT', valueKey: 'projects' as const, dot: 'bg-[#FF7EA5]' },
        { label: 'INFORMATICS', value: 'SEM 5', dot: 'bg-[#7B4DFF]' },
        { label: 'TECH STACK', valueKey: 'skills' as const, dot: 'bg-[#B6F336]' },
        { label: 'FOR WORK', value: 'OPEN', dot: 'bg-[#FDE047]' },
      ],
      specialtiesTitle: 'END-TO-END SPECIALTIES',
      specialties: [
        'Next.js, React & Tailwind UI',
        'Laravel, Express.js & Django APIs',
        'MySQL & SQLite Architecture',
      ],
      viewProfile: 'VIEW FULL PROFILE',
    },
    experience: {
      heading: 'EXPERIENCE',
      viewResume: 'VIEW FULL RESUME',
      ctaLines: ["LET'S BUILD", 'SOMETHING', 'AMAZING', 'TOGETHER.'],
      getInTouch: 'GET IN TOUCH',
    },
    footer: {
      copyright: 'All rights reserved.',
      home: 'HOME',
      backToHomeAria: 'Back to Home',
    },
    modals: {
      aboutPrefix: 'ABOUT //',
      aboutTitle: 'ABOUT ME',
      viewResume: 'VIEW FULL RESUME',
      getInTouch: 'GET IN TOUCH',
      allProjectsTitle: 'ALL PROJECTS',
      github: 'GITHUB',
      internal: 'INTERNAL',
      viewDetails: 'VIEW DETAILS',
      projectPrefix: 'PROJECT //',
      liveNow: 'LIVE NOW',
      localReady: 'LOCAL READY',
      internalEnterprise: 'INTERNAL ENTERPRISE',
      liveDemo: 'LIVE DEMO',
      frontend: 'FRONTEND',
      backend: 'BACKEND',
      sourceCode: 'SOURCE CODE',
      privateRepo: 'PRIVATE / INTERNAL REPO',
      overview: 'PROJECT OVERVIEW',
      uiuxSectionTitle: 'UI/UX SCREENSHOTS & WEBSITE OVERVIEW',
      wireframeBadge: 'SCREEN SLOTS',
      screenshotSlotTitle: 'WEBSITE SCREENSHOT SLOT',
      screenshotSlotDesc:
        'Image placeholder ready for the actual screenshot of this website view.',
      screenshotPathPrefix: 'Target path:',
      layoutStyleLabel: 'LAYOUT ARCHITECTURE',
      targetUsersLabel: 'TARGET USERS',
      colorPaletteLabel: 'UI COLOR PALETTE',
      userFlowLabel: 'CORE USER FLOW',
      keyComponentsLabel: 'UI ELEMENTS ON THIS SCREEN',
      highlights: 'KEY HIGHLIGHTS & ARCHITECTURE',
      techStack: 'TECH STACK',
      specs: 'SPECIFICATIONS',
      category: 'CATEGORY',
      platform: 'PLATFORM',
      platformValue: 'Full-Stack Web',
      stackCount: 'STACK COUNT',
      technologies: 'Technologies',
      developer: 'DEVELOPER',
      contactTitle: 'GET IN TOUCH // CONTACT AGIEL',
      collaborate: "LET'S COLLABORATE",
      collaborateDesc:
        'Open for full-stack web projects, freelance collaborations, or internships. Reach out anytime!',
      sendMessageTitle: 'SEND A MESSAGE',
      sendMessageSub: 'Fill out the form below to compose an email directly.',
      yourName: 'Your Name',
      namePlaceholder: 'John Doe',
      emailAddr: 'Email Address',
      emailPlaceholder: 'john@example.com',
      messageLabel: 'Project Details / Message',
      messagePlaceholder: 'Tell me about your idea, timeline, or question...',
      emailOpened: 'EMAIL CLIENT OPENED!',
      preparing: 'PREPARING...',
      sendBtn: 'SEND MESSAGE',
      cvHeaderTitle: 'CURRICULUM VITAE // AGIEL NAWAWI',
      cvSubtitle: 'Semester 5 Informatics Engineering Student | Full-Stack Web Developer',
      printPdf: 'PRINT / SAVE PDF',
      downloadPdf: 'DOWNLOAD PDF',
      summary: 'PROFESSIONAL SUMMARY',
      workExp: 'WORK & INTERNSHIP EXPERIENCE',
      techSkills: 'TECHNICAL SKILLS',
      langFrontend: 'Languages & Frontend',
      backendDbTools: 'Backend, Databases & Tools',
      projectExp: 'PROJECT EXPERIENCE',
      education: 'EDUCATION',
      languages: 'LANGUAGES',
      toastBlogHeader: 'BLOG // COMING SOON',
      toastDemoHeader: 'DEPLOY_STATUS // LOCAL READY',
      toastBlogTitle: 'ENGINEERING BLOG COMING SOON!',
      toastDemoTitle: 'PROJECT BUILT & READY!',
      toastBlogStatus: 'STATUS: WRITING FIRST POSTS',
      toastDemoStatus: 'STATUS: PENDING PUBLIC DEPLOY',
      toastBlogBody:
        'Articles on Full-Stack Engineering with Next.js, Laravel, Express.js, and Django are currently in progress.',
      toastDemoBody:
        'This application is built and runs locally or on an internal corporate network, so a public live demo URL is not exposed.',
      toastGotIt: 'GOT IT',
    },
    veil: {
      hero: 'Restore focus to Hero section',
      skills: 'Restore focus to Skills section',
      projects: 'Restore focus to Featured Projects section',
      about: 'Restore focus to About Me section',
      experience: 'Restore focus to Experience section',
      footer: 'Restore focus to Footer section',
    },
  },
  id: {
    nav: {
      home: 'BERANDA',
      skills: 'KEAHLIAN',
      projects: 'PROYEK',
      about: 'TENTANG',
      experience: 'PENGALAMAN',
      blog: 'BLOG',
      contact: 'HUBUNGI SAYA',
      goTop: 'Kembali ke atas',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
    },
    hero: {
      greeting: 'HALO, SAYA',
      titleLine1: 'FULL-STACK',
      titleLine2: 'DEVELOPER',
      viewWork: 'LIHAT KARYA',
      downloadCv: 'UNDUH CV',
      connectWithMe: 'TERHUBUNG DENGAN SAYA',
      openToWork: 'SIAP BEKERJA',
      projectsBuilt: '5+ PROYEK SELESAI',
      biodataTitle: 'BIODATA PRIBADI',
      biodataLabels: {
        name: 'Nama',
        status: 'Status',
        campus: 'Kampus',
        based: 'Domisili',
        email: 'Email',
      },
      biodataStatus: 'Teknik Informatika (Sem 5)',
      portraitAlt: 'Foto Agiel Nawawi',
    },
    skills: {
      heading: 'KEAHLIAN',
      toggleAria: 'Buka tutup daftar lengkap keahlian',
      hideAllMobile: 'Tutup',
      allCountMobile: 'Semua',
      coreStack: 'STACK UTAMA • PENGEMBANGAN WEB FULL-STACK',
      viewAll: 'LIHAT SEMUA',
      hideFullStack: 'SEMBUNYIKAN',
      toolkitHeading: 'DAFTAR LENGKAP KEAHLIAN TEKNIS',
      allCategory: 'SEMUA',
    },
    projects: {
      heading: 'PROYEK UNGGULAN',
      viewAll: 'LIHAT SEMUA PROYEK',
      prev: 'Proyek sebelumnya',
      next: 'Proyek berikutnya',
      openDetailsPrefix: 'Lihat detail untuk',
      moreCount: 'LAINNYA',
      viewDetails: 'DETAIL & UI/UX',
      uiuxPrefix: 'UI/UX:',
      uiuxScreensUnit: 'LAYAR',
      showProjectPrefix: 'Tampilkan proyek',
    },
    about: {
      heading: 'TENTANG SAYA',
      whoAmI: 'SIAPA SAYA?',
      stats: [
        { label: 'PROYEK DIBUAT', valueKey: 'projects' as const, dot: 'bg-[#FF7EA5]' },
        { label: 'INFORMATIKA', value: 'SEM 5', dot: 'bg-[#7B4DFF]' },
        { label: 'TECH STACK', valueKey: 'skills' as const, dot: 'bg-[#B6F336]' },
        { label: 'SIAP KERJA', value: 'TERSEDIA', dot: 'bg-[#FDE047]' },
      ],
      specialtiesTitle: 'SPESIALISASI END-TO-END',
      specialties: [
        'UI Next.js, React & Tailwind',
        'API Laravel, Express.js & Django',
        'Arsitektur MySQL & SQLite',
      ],
      viewProfile: 'LIHAT PROFIL LENGKAP',
    },
    experience: {
      heading: 'PENGALAMAN',
      viewResume: 'LIHAT CV LENGKAP',
      ctaLines: ['MARI KITA', 'BANGUN', 'SESUATU', 'HEBAT.'],
      getInTouch: 'HUBUNGI SAYA',
    },
    footer: {
      copyright: 'Hak cipta dilindungi.',
      home: 'BERANDA',
      backToHomeAria: 'Kembali ke Beranda',
    },
    modals: {
      aboutPrefix: 'TENTANG //',
      aboutTitle: 'TENTANG SAYA',
      viewResume: 'LIHAT CV LENGKAP',
      getInTouch: 'HUBUNGI SAYA',
      allProjectsTitle: 'SEMUA PROYEK',
      github: 'GITHUB',
      internal: 'INTERNAL',
      viewDetails: 'LIHAT DETAIL',
      projectPrefix: 'PROYEK //',
      liveNow: 'ONLINE',
      localReady: 'SIAP LOKAL',
      internalEnterprise: 'INTERNAL PERUSAHAAN',
      liveDemo: 'LIVE DEMO',
      frontend: 'FRONTEND',
      backend: 'BACKEND',
      sourceCode: 'KODE SUMBER',
      privateRepo: 'REPO PRIVAT / INTERNAL',
      overview: 'RINGKASAN PROYEK',
      uiuxSectionTitle: 'GAMBARAN TAMPILAN UI/UX & SLOT SCREENSHOT',
      wireframeBadge: 'SLOT LAYAR',
      screenshotSlotTitle: 'TEMPAT SCREENSHOT WEBSITE',
      screenshotSlotDesc:
        'Slot gambar sudah disiapkan untuk menampilkan screenshot langsung dari tampilan website ini.',
      screenshotPathPrefix: 'Lokasi gambar:',
      layoutStyleLabel: 'POLA TATA LETAK',
      targetUsersLabel: 'PENGGUNA UTAMA',
      colorPaletteLabel: 'SKEMA WARNA UI',
      userFlowLabel: 'ALUR PENGGUNA UTAMA',
      keyComponentsLabel: 'ELEMEN UI DI HALAMAN INI',
      highlights: 'FITUR UTAMA & ARSITEKTUR',
      techStack: 'TECH STACK',
      specs: 'SPESIFIKASI',
      category: 'KATEGORI',
      platform: 'PLATFORM',
      platformValue: 'Web Full-Stack',
      stackCount: 'JUMLAH STACK',
      technologies: 'Teknologi',
      developer: 'PENGEMBANG',
      contactTitle: 'HUBUNGI SAYA // KONTAK AGIEL',
      collaborate: 'MARI BERKOLABORASI',
      collaborateDesc:
        'Terbuka untuk proyek web full-stack, kolaborasi freelance, maupun kesempatan magang. Silakan hubungi kapan saja!',
      sendMessageTitle: 'KIRIM PESAN',
      sendMessageSub: 'Isi formulir di bawah ini untuk langsung menyusun email.',
      yourName: 'Nama Anda',
      namePlaceholder: 'Budi Santoso',
      emailAddr: 'Alamat Email',
      emailPlaceholder: 'budi@contoh.com',
      messageLabel: 'Detail Proyek / Pesan',
      messagePlaceholder: 'Ceritakan ide, jadwal, atau pertanyaan Anda...',
      emailOpened: 'APLIKASI EMAIL TERBUKA!',
      preparing: 'MENYIAPKAN...',
      sendBtn: 'KIRIM PESAN',
      cvHeaderTitle: 'DAFTAR RIWAYAT HIDUP // AGIEL NAWAWI',
      cvSubtitle: 'Mahasiswa Teknik Informatika Semester 5 | Full-Stack Web Developer',
      printPdf: 'CETAK / SIMPAN PDF',
      downloadPdf: 'UNDUH PDF',
      summary: 'RINGKASAN PROFESIONAL',
      workExp: 'PENGALAMAN KERJA & MAGANG',
      techSkills: 'KEAHLIAN TEKNIS',
      langFrontend: 'Bahasa Pemrograman & Frontend',
      backendDbTools: 'Backend, Basis Data & Tools',
      projectExp: 'PENGALAMAN PROYEK',
      education: 'PENDIDIKAN',
      languages: 'BAHASA',
      toastBlogHeader: 'BLOG // SEGERA HADIR',
      toastDemoHeader: 'STATUS_DEPLOY // SIAP LOKAL',
      toastBlogTitle: 'BLOG TEKNIS SEGERA HADIR!',
      toastDemoTitle: 'PROYEK SELESAI & SIAP!',
      toastBlogStatus: 'STATUS: MENULIS ARTIKEL PERTAMA',
      toastDemoStatus: 'STATUS: BELUM PUBLIK ONLINE',
      toastBlogBody:
        'Artikel seputar rekayasa Full-Stack dengan Next.js, Laravel, Express.js, dan Django sedang dalam tahap penulisan.',
      toastDemoBody:
        'Aplikasi ini dibangun dan dijalankan di lingkungan lokal atau jaringan internal perusahaan sehingga URL demo publik tidak dibuka.',
      toastGotIt: 'MENGERTI',
    },
    veil: {
      hero: 'Kembalikan fokus ke bagian Beranda',
      skills: 'Kembalikan fokus ke bagian Keahlian',
      projects: 'Kembalikan fokus ke bagian Proyek Unggulan',
      about: 'Kembalikan fokus ke bagian Tentang Saya',
      experience: 'Kembalikan fokus ke bagian Pengalaman',
      footer: 'Kembalikan fokus ke bagian Footer',
    },
  },
} as const
