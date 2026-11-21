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
  email: "adityamoitra86@gmail.com",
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
    subtitle: "Eco-Hospitality Web Experience",
    category: "Website Development",
    status: "Live Website",
    description: "Developed a real-world resort website with visitor-focused information, responsive presentation and user-experience considerations.",
    longDescription: "Hill Queen Eco Resorts is a comprehensive digital hospitality platform designed to immerse potential travelers in the tranquil mountain atmosphere. The website features room showcases, amenity tours, online booking inquiries, location directions, and high-performance visual presentation optimized for ultra-fast loading across all devices.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "HTML5", "UX Design"],
    features: [
      "Dynamic room discovery and tariff showcase",
      "Interactive booking & inquiry modal system",
      "Optimized photo presentations with responsive layout",
      "Mobile-first responsive presentation for travelers",
      "Structured content architecture for local tourism discovery"
    ],
    liveUrl: "#",
    githubUrl: "#",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "resort"
  },
  {
    id: "ayudar",
    number: "02",
    title: "AYUDAR",
    subtitle: "Animal Welfare & Rescue NGO Platform",
    category: "Animal Welfare NGO Website",
    status: "Project Preview",
    description: "Animal rescue reporting, adoption, donation, shelter, cow-care and volunteer information sections.",
    longDescription: "Ayudar is an empowering humanitarian and animal welfare digital portal designed to mobilize volunteers, accept secure donor contributions, and provide an emergency rescue reporting pipeline. Dedicated sections highlight cow-care sanctuaries (Gaushala), pet adoption profiles, shelter programs, and transparent impact statistics.",
    technologies: ["JavaScript", "HTML5", "CSS3 / Tailwind", "Responsive Web Design"],
    features: [
      "Emergency animal rescue reporting flow with geo-tagging support",
      "Shelter pet adoption directory with personality badges",
      "Dedicated Gaushala & cow-care rehabilitation showcase",
      "Community donation gateway integration placeholders",
      "Volunteer onboarding and awareness outreach hub"
    ],
    liveUrl: "#",
    githubUrl: "#",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "ngo"
  },
  {
    id: "chatbox",
    number: "03",
    title: "CHATBOX",
    subtitle: "Web-Based Chat Application",
    category: "Web-Based Chat Application",
    status: "Project Preview",
    description: "A web-based chat application with a dedicated login interface and responsive user-friendly design.",
    longDescription: "ChatBox delivers instant messaging in a refined dark aesthetic. Built with dedicated user authentication, active conversation threads, typing indicators, and clean message history, it prioritizes privacy, minimal latency, and zero visual clutter.",
    technologies: ["JavaScript", "Node.js", "Express.js", "CSS3", "HTML5"],
    features: [
      "Secure credential authentication and registration flow",
      "Clean conversation sidebar with active status indicators",
      "Real-time message dispatch and message bubble formatting",
      "Optimized for desktop and handheld smartphone screens",
      "Designed for seamless WebSocket and MongoDB backend persistence"
    ],
    liveUrl: "#",
    githubUrl: "#",
    accentColor: "#E50914",
    gradient: "from-red-950/50 via-surface to-background",
    mockupType: "chat"
  },
  {
    id: "organiq",
    number: "04",
    title: "ORGANIQ",
    subtitle: "Modern Organic Lifestyle Web App",
    category: "Frontend Web Application",
    status: "Frontend Web App",
    description: "Multi-page application built using HTML, CSS, JavaScript and Tailwind CSS, with interactive components and responsive layouts.",
    longDescription: "Organiq is a sleek multi-page digital catalog and e-commerce experience celebrating sustainable, organic agriculture. Includes dynamic category filtering, interactive product inspection cards, nutritious recipe inspirations, and cart preview interactions.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    features: [
      "Multi-page architecture with smooth page transitions",
      "Interactive component library with stark editorial accents",
      "Dynamic catalog filters by seasonal harvests and categories",
      "Interactive shopping cart and inquiry experience",
      "Mobile-optimized grid layouts and micro-interactions"
    ],
    liveUrl: "#",
    githubUrl: "#",
    accentColor: "#E50914",
    gradient: "from-red-950/40 via-surface to-background",
    mockupType: "browser"
  },
  {
    id: "sports-club",
    number: "05",
    title: "SPORTS CLUB WEBSITE",
    subtitle: "Athletic Club & Membership Portal",
    category: "Full-Stack Architecture",
    status: "Architecture",
    description: "A multi-page sports club website with homepage, functional pages and contact section, structured for Node.js and MongoDB backend integration.",
    longDescription: "A high-energy, modern sports club portal created for athletic teams, academy members, and event organizers. Featuring fixtures, player rosters, membership registration tiers, facility bookings, and contact management structured for Node.js API endpoints and MongoDB document storage.",
    technologies: ["Node.js", "MongoDB", "Express.js", "HTML5", "Tailwind CSS"],
    features: [
      "Event schedule, match fixtures, and tournament calendar",
      "Club membership registration with interactive plan selection",
      "Academy training program directory and coach profiles",
      "Backend architecture ready for MongoDB schema integration",
      "Contact and membership query validation handlers"
    ],
    liveUrl: "#",
    githubUrl: "#",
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
