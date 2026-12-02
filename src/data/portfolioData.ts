import { Project, Experience, EducationItem, TrainingItem, SkillCategory } from '@/types';

export const PERSONAL_INFO = {
  name: "Aditya Moitra",
  headline: "DIGITAL CREATOR. DEVELOPER. TECHNOLOGY ENTHUSIAST.",
  title: "Web Developer & Creative Technologist",
  tagline: "I build digital experiences, manage technology and create meaningful digital solutions.",
  about: {
    lead: "I'm Aditya Moitra, a BCA graduate with practical experience in web development, IT operations, technical support and digital marketing.",
    p1: "I enjoy building websites, exploring new technologies, creating digital content and turning ideas into practical solutions.",
    p2: "I believe in continuous learning, creativity and building things that make an impact."
  },
  location: "West Bengal, India",
  phone: "+91 8389012967",
  whatsapp: "https://wa.me/918389012967",
  email: "adityamoitra86@gmail.com",
  github: "https://github.com/adityam86",
  linkedin: "https://linkedin.com/in/aditya-moitra-143a28338",
  resumePath: "/Aditya_Moitra_Resume.pdf",
  portraitPath: "/images/aditya-portrait.webp",
  availableForWork: true,
  year: "2026",
};

export const EXPERIENCES: Experience[] = [
  {
    id: "tripmozy",
    company: "TripMozy",
    role: "Technical Executive & Digital Marketing",
    period: "1 June 2026 – Present",
    type: "Full-time / Current",
    location: "West Bengal, India",
    current: true,
    responsibilities: [
      "Maintain and update the company website to support its online presence and day-to-day digital requirements.",
      "Design promotional posters and social media creatives for travel packages and marketing activities.",
      "Support digital marketing activities, including Meta Ads and online promotions.",
      "Assist with the company's technical operations and digital platforms."
    ],
    skills: ["Website Maintenance", "Meta Ads", "Digital Marketing", "Graphic Design", "Technical Operations"]
  },
  {
    id: "hotel-atithi",
    company: "Hotel Atithi",
    role: "IT Head (Executive)",
    period: "1 January 2026 – 1 April 2026",
    type: "Executive Role",
    location: "West Bengal, India",
    current: false,
    responsibilities: [
      "Handled day-to-day IT activities and technical support for hotel operations.",
      "Assisted with hardware, software and system troubleshooting; provided technical assistance.",
      "Helped maintain the smooth functioning of IT systems and equipment."
    ],
    skills: ["IT Operations", "Hardware Support", "Network Troubleshooting", "System Administration"]
  }
];

export const EDITORIAL_SKILL_CATEGORIES = [
  {
    category: "Web Development",
    description: "Full-stack web engineering with modern responsive standards.",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "HTML5 / CSS3",
      "REST APIs",
      "Python (Basic)",
      "Java (Basic)"
    ]
  },
  {
    category: "UI/UX Design",
    description: "Designing modern, intuitive and responsive user interfaces.",
    skills: [
      "Component Architecture",
      "Design Systems",
      "Wireframing & Prototyping",
      "Responsive Layouts",
      "Visual Hierarchy",
      "Micro-Interactions",
      "Accessibility Standards"
    ]
  },
  {
    category: "Digital Marketing",
    description: "Strategic campaign execution and brand growth channels.",
    skills: [
      "Meta Ads Management",
      "Campaign Strategy",
      "Promotional Creatives",
      "Audience Targeting",
      "Website Analytics",
      "Social Media Branding",
      "Conversion Optimization"
    ]
  },
  {
    category: "IT Operations",
    description: "Infrastructure support, system maintenance and troubleshooting.",
    skills: [
      "Hardware Troubleshooting",
      "System Administration",
      "Software Deployment",
      "Network Support",
      "Equipment Maintenance",
      "Technical Problem Solving",
      "IT Documentation"
    ]
  },
  {
    category: "Photography & Video Editing",
    description: "Visual storytelling and creative multimedia production.",
    skills: [
      "Visual Storytelling",
      "Creative Composition",
      "Promotional Poster Design",
      "Photo Retouching",
      "Social Media Graphics",
      "Digital Content Creation",
      "Video Layouts & Timing"
    ]
  }
];

export const SOFT_SKILLS = [
  "Communication",
  "Problem Solving",
  "Teamwork",
  "Leadership",
  "Time Management",
  "Adaptability"
];

export const SPOKEN_LANGUAGES = [
  { language: "English", level: "Professional Working Proficiency" },
  { language: "Hindi", level: "Fluent" },
  { language: "Bengali", level: "Native / Bilingual" }
];

export const PROJECTS: Project[] = [
  {
    id: "hill-queen",
    number: "01",
    title: "HILL QUEEN ECO RESORTS",
    subtitle: "Luxury Nature Resort Platform — Purulia",
    category: "Full-Stack Web Platform",
    status: "Live Website",
    description: "Production hospitality website for Hill Queen Eco Resort in Murguma, Purulia with room tariffs, categorized galleries, an owner Admin Dashboard, and direct WhatsApp & telephone booking enquiries.",
    longDescription: "Hill Queen Eco Resort is a full-stack hospitality web application engineered with Next.js App Router, TypeScript, Tailwind CSS, and Prisma ORM. Guests can explore luxury nature cottages near Murguma Dam, inspect verified tariffs, browse resort photography, and initiate pre-filled WhatsApp enquiries, while the owner manages pricing, galleries, and contact details via an authenticated admin dashboard.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma ORM"],
    features: [
      "Verified cottage tariffs and scenic Ajodhya Hills gallery",
      "Automated pre-filled WhatsApp & direct phone enquiry flow",
      "Protected /admin dashboard for tariffs, media, and settings CRUD",
      "JWT/JOSE HTTP-only cookie authentication with rate limiting",
      "Responsive mobile-first layout deployed live on Vercel"
    ],
    liveUrl: "https://www.hillqueenecoresorts.com",
    githubUrl: "https://github.com/adityam86/hill-queen-eco-resort",
    imagePath: "/images/projects/hill-queen.jpg",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "resort"
  },
  {
    id: "ayudar",
    number: "02",
    title: "AYUDAR",
    subtitle: "Animal Welfare & Rescue Foundation Portal",
    category: "Animal Welfare NGO Website",
    status: "Live Website",
    description: "Full-stack animal welfare platform serving Raniganj, Asansol & Durgapur with emergency rescue reporting, pet adoption, Gaushala cow-care, volunteer onboarding, and Razorpay donations.",
    longDescription: "Ayudar ('The voice of Animals') is a full-stack humanitarian and animal welfare platform built with Next.js, TypeScript, Tailwind CSS, Prisma ORM, Leaflet maps, and Razorpay. It streamlines emergency rescue dispatch across Raniganj, Asansol, and Durgapur, showcases shelter adoption profiles and cow sanctuaries, and includes an admin portal with audit logging.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma ORM", "Leaflet", "Razorpay"],
    features: [
      "Emergency animal rescue reporting workflow with Leaflet location maps",
      "Shelter pet adoption directory & dedicated Gaushala cow-care sanctuary",
      "Verified Razorpay donation integration & 80G tax-exemption info",
      "Volunteer onboarding and outreach management workflows",
      "Database-backed admin dashboard with encrypted session security"
    ],
    liveUrl: "https://www.ayudarindia.com",
    githubUrl: "https://github.com/adityam86/Animal-NGO-Website-",
    imagePath: "/images/projects/ayudar.jpg",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "ngo"
  },
  {
    id: "chatbox",
    number: "03",
    title: "CHATBOX",
    subtitle: "Real-Time Web Messaging Application",
    category: "Real-Time Chat Application",
    status: "Live Website",
    description: "WhatsApp-inspired real-time messaging app ('Conversations, without the clutter') powered by React, Socket.IO, Express, and MySQL with online presence, typing status, and read receipts.",
    longDescription: "ChatBox is a full-stack real-time chat monorepo pairing a React + Vite client with an Express, Socket.IO, and MySQL server. It supports user discovery, instant two-way messaging, live online/typing presence, single/double delivery & read tick receipts, JWT authentication, Helmet security headers, and Docker deployment.",
    technologies: ["React", "Vite", "Socket.IO", "Node.js", "Express.js", "MySQL", "JWT"],
    features: [
      "Instant bidirectional messaging via Socket.IO WebSockets",
      "User discovery, 1-on-1 conversations, and live typing indicators",
      "WhatsApp-style sent, delivered, and read receipt tick statuses",
      "JWT authentication, bcrypt hashing, and Helmet HTTP hardening",
      "Normalized MySQL database schema with migration support"
    ],
    liveUrl: "https://client-tau-ashen-85.vercel.app",
    githubUrl: "https://github.com/adityam86/chatbox",
    imagePath: "/images/projects/chatbox.png",
    accentColor: "#E50914",
    gradient: "from-red-950/50 via-surface to-background",
    mockupType: "chat"
  },
  {
    id: "apna-bazar",
    number: "04",
    title: "APNA BAZAR",
    subtitle: "Full-Stack Indian Grocery Store",
    category: "E-Commerce Web Application",
    status: "Live Website",
    description: "Modern full-stack Indian grocery marketplace covering Staples & Grains, Spices & Masalas, Dairy & Fresh, Sweets & Snacks, and Beverages with interactive cart and checkout workflows.",
    longDescription: "Apna Bazar is a full-stack Indian grocery e-commerce monorepo built with React (Vite), Redux Toolkit, Tailwind CSS, Express.js, and Socket.IO. Features real-time product filtering across regional Indian grocery categories, interactive CartModal and CheckoutForm workflows, theme toggling, and resilient client-side demo catalog fallback.",
    technologies: ["React", "Vite", "Redux Toolkit", "Tailwind CSS", "Express.js", "Socket.IO"],
    features: [
      "Curated catalogs across Staples, Spices, Dairy, Snacks, and Beverages",
      "Interactive product search, category filters, and Redux cart state",
      "Express.js REST routes for product catalog and order processing",
      "Resilient client-side catalog fallback when backend API is offline",
      "Frontend live on Vercel with Docker Compose support"
    ],
    liveUrl: "https://grocery-store-frontend-steel.vercel.app",
    githubUrl: "https://github.com/adityam86/grocery-store",
    imagePath: "/images/projects/apna-bazar.png",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "grocery"
  },
  {
    id: "blue-eagle-esports",
    number: "05",
    title: "BLUE EAGLE ESPORTS",
    subtitle: "Tournament & Athlete Management Platform",
    category: "Full-Stack Competition Platform",
    status: "Live Website",
    description: "Tournament and athlete management platform featuring public competitions, athlete & coach directories, Razorpay registration workflows, certificate verification, and admin controls.",
    longDescription: "Blue Eagle Esports is a full-stack sports and esports competition portal developed with React, Vite, Redux Toolkit, Tailwind CSS, Mongoose/MongoDB, Recharts, and Razorpay. Includes OTP verification, athlete and coach profiles, achievements showcase, paid tournament registration, digital certificate lookup, and an integrated admin management suite.",
    technologies: ["React", "Vite", "Redux Toolkit", "Tailwind CSS", "Mongoose", "Razorpay"],
    features: [
      "Public competitions hub with athlete, coach, and achievements directories",
      "Account registration with OTP verification & password recovery flows",
      "Tournament entry registration integrated with Razorpay checkout",
      "Public digital certificate authenticity lookup (/verify-certificate)",
      "Protected user dashboard and admin suite for managing competitions & payments"
    ],
    liveUrl: "https://blue-eagle-esports.vercel.app",
    githubUrl: "https://github.com/adityam86/blue-eagle-esports",
    imagePath: "/images/projects/blue-eagle.png",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "sports"
  },
  {
    id: "shree-vinayak-solar",
    number: "06",
    title: "SHREE VINAYAK SOLAR",
    subtitle: "Solar Catalogue & Exhibition Portal — Rajasthan",
    category: "Client Commercial Website",
    status: "Live Website",
    description: "Multi-page client exhibition and equipment catalogue built for Shree Vinayak Solar featuring TOPCon systems across Tier-1 brands (Luminous, Havells, Eastman, Tata), instant search/filtering, PM Surya Ghar subsidy specs, and WhatsApp enquiry automation.",
    longDescription: "Shree Vinayak Solar is a zero-dependency client showcase and solar equipment catalogue engineered with pure HTML5, CSS3, and modular Vanilla JavaScript. Covers solar panels, inverters, batteries, and accessories with real-time search/brand filtering, technical spec tables, interactive quantity counters, and validated pre-filled WhatsApp quotation flows.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "SVG Graphics"],
    features: [
      "Interactive multi-category catalogue across Panels, Inverters, Batteries & Accessories",
      "Real-time search, brand filtering, and price/alphabetical sorting",
      "N-Type TOPCon & Tier-1 brand setup showcase (Luminous, Havells, Eastman, Tata)",
      "Validated 10-digit Indian mobile WhatsApp quote generation modal",
      "Zero-dependency offline-capable architecture with modular config"
    ],
    liveUrl: "https://shree-vinayak-solar-demo.vercel.app",
    imagePath: "/images/projects/shree-vinayak-solar.jpg",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "browser"
  },
  {
    id: "organiq",
    number: "07",
    title: "ORGANIQ",
    subtitle: "Modern Organic Lifestyle Web App",
    category: "Frontend Web Application",
    status: "Frontend Web App",
    description: "Multi-page application built using HTML, CSS, JavaScript and Tailwind CSS, with interactive components and responsive layouts.",
    longDescription: "Organiq is a multi-page digital catalog and storefront experience celebrating organic lifestyle products. Built with HTML5, CSS3, JavaScript, and Tailwind CSS, featuring interactive UI components, category browsing, and responsive grid layouts.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    features: [
      "Multi-page architecture with structured navigation",
      "Interactive component library with editorial accents",
      "Category filtering across organic product collections",
      "Mobile-optimized responsive grid layouts"
    ],
    imagePath: "/images/projects/organiq.jpg",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "browser"
  },
  {
    id: "sports-club",
    number: "08",
    title: "SPORTS CLUB WEBSITE",
    subtitle: "Athletic Club & Membership Portal",
    category: "Full-Stack Architecture",
    status: "Architecture",
    description: "A multi-page sports club website with homepage, functional pages and contact section, structured for Node.js and MongoDB backend integration.",
    longDescription: "A multi-page sports club portal created for athletic teams, academy members, and event organizers. Featuring fixtures, academy sections, membership pages, and contact management structured for Node.js API endpoints and MongoDB document storage.",
    technologies: ["Node.js", "MongoDB", "Express.js", "HTML5", "Tailwind CSS"],
    features: [
      "Multi-page club layout with fixtures and event schedules",
      "Membership registration and academy training directory",
      "Structured backend readiness for Node.js and MongoDB integration",
      "Contact section and query handling layout"
    ],
    imagePath: "/images/projects/sports-club.jpg",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "sports"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Advance Information and Management Studies",
    period: "2022 – 2025",
    details: "Foundations in computer science, software engineering, database management, and web programming.",
    type: "degree"
  },
  {
    id: "hs",
    degree: "Higher Secondary (12th)",
    institution: "S.K.S Public School",
    period: "2021 – 2022",
    details: "Senior secondary education with focus on analytical coursework and academic fundamentals.",
    type: "school"
  },
  {
    id: "sec",
    degree: "Secondary (10th)",
    institution: "S.K.S Public School",
    period: "2019 – 2020",
    details: "Secondary education with distinction in core science and mathematics foundations.",
    type: "school"
  }
];

export const TRAINING: TrainingItem[] = [
  {
    id: "linkwide",
    title: "Data Entry & Excel Training",
    organization: "Linkwide Technologies",
    period: "March 2023",
    topics: [
      "Data entry and dataset organization",
      "Sorting, filtering, and advanced Excel formulas",
      "Report preparation and structured data management"
    ]
  },
  {
    id: "iem",
    title: "Online Training Program",
    organization: "IEM Skill Build",
    period: "July 2024 – August 2024",
    topics: [
      "Project Management methodologies & agile collaboration",
      "Cloud Computing fundamentals & architecture",
      "Internet of Things (IoT) systems and sensors",
      "Hands-on project assignments and collaborative team tasks"
    ]
  }
];

export const NAV_LINKS = [
  { label: "INDEX", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EDUCATION", href: "#education" },
  { label: "CONTACT", href: "#contact" }
];
