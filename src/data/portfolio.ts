/**
 * Single Source of Truth for Kundan Deshmukh's Portfolio.
 * Edit this file to update copy, projects, links, and dates
 * without touching any UI components.
 */

export interface NavItem {
  label: string;
  href: string;
  count?: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: string[];
  previewTag: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Internship" | "Project";
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  imageSrc: string;
  imageAlt: string;
  gallery?: Array<{ src: string; caption: string }>;
  liveUrl?: string;
  githubUrl?: string;
  role: string;
  timeline: string;
  isPlaceholder?: boolean;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  relatedProjectIds?: string[];
  isPlaceholderPeriod?: boolean;
}

export interface SocialLink {
  name: string;
  href: string;
  handle: string;
  isPlaceholder?: boolean;
}

export interface PortfolioData {
  meta: {
    siteTitle: string;
    siteDescription: string;
    siteUrl: string;
    availabilityText: string;
    isAvailable: boolean;
  };
  nav: NavItem[];
  hero: {
    displayLeft: string;
    displayRight: string;
    name: string;
    role: string;
    intro: string;
    portraitSrc: string;
    portraitAlt: string;
    portraitIsPlaceholder: boolean;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string; isDownload?: boolean };
  };
  about: {
    sectionLabel: string;
    watermark: string;
    bio: string;
    location: string;
    languages: LanguageItem[];
    interests: string[];
    education: {
      degree: string;
      institution: string;
      location: string;
      status: string;
      cgpa: string;
    };
    skillsSectionLabel: string;
    skillsWatermark: string;
    skillCategories: SkillCategory[];
  };
  projectsSection: {
    sectionLabel: string;
    watermark: string;
    viewAllLabel: string;
  };
  projects: ProjectItem[];
  experience: {
    sectionLabel: string;
    watermark: string;
    summaryBadge: string;
    items: ExperienceItem[];
  };
  resume: {
    sectionLabel: string;
    title: string;
    description: string;
    fileUrl: string;
    fileName: string;
    lastUpdated: string;
    isPlaceholder: boolean;
  };
  contact: {
    availabilityText: string;
    headline: string;
    subtext: string;
    email: string;
    emailIsPlaceholder: boolean;
    socials: SocialLink[];
  };
  footer: {
    copyrightName: string;
    locationNote: string;
  };
}

export const portfolioData: PortfolioData = {
  meta: {
    siteTitle: "Kundan Deshmukh — Web Developer & Final-Year B.Tech IT Student",
    siteDescription:
      "Portfolio of Kundan Deshmukh, final-year B.Tech Information Technology student at G.H. Raisoni College of Engineering & Management, Pune (CGPA 8.8/10), building web applications and exploring AI/ML.",
    siteUrl: "https://kundan-portfolio.vercel.app",
    availabilityText: "Open to Software Roles & Master's",
    isAvailable: true,
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work", count: "04" },
    { label: "Skills", href: "#skills", count: "04" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    displayLeft: "HELLO, I'M",
    displayRight: "KUNDAN",
    name: "Kundan Deshmukh",
    role: "Web Developer & B.Tech IT Final-Year",
    intro:
      "Motivated IT undergraduate from Pune, Maharashtra, building practical full-stack web apps, Java/C++ solutions, and AI-powered prototypes.",
    portraitSrc: "/images/kundan-portrait.jpg",
    portraitAlt:
      "Studio portrait of Kundan Deshmukh, web developer and B.Tech IT student",
    portraitIsPlaceholder: false,
    primaryCta: {
      label: "View Work",
      href: "#work",
    },
    secondaryCta: {
      label: "Download Resume",
      href: "/Kundan-Deshmukh-Resume.pdf",
      isDownload: true,
    },
  },

  about: {
    sectionLabel: "/ABOUT ME",
    watermark: "PROFILE",
    bio: "I am a final-year B.Tech Information Technology student at G.H. Raisoni College of Engineering & Management, Pune (2023–2027, CGPA 8.8/10). Previously a Web Development Intern at Codexxa Business Solutions, I enjoy building full-stack web applications, Java and C++ software, and intelligent automation prototypes while preparing for software engineering roles and a Master's degree in Germany.",
    location: "Pune, Maharashtra, India",
    languages: [
      { name: "English", level: "Professional" },
      { name: "Hindi", level: "Fluent" },
      { name: "Marathi", level: "Fluent" },
      { name: "German", level: "A1 Completed • A2 In Progress" },
    ],
    interests: [
      "Full Stack Development",
      "Java & C++",
      "AI-Powered Apps",
      "DSA & Problem Solving",
      "Master's in Germany",
    ],
    education: {
      degree: "B.E. / B.Tech in Information Technology",
      institution: "G.H. Raisoni College of Engineering & Management",
      location: "Pune, Maharashtra",
      status: "2023 – 2027 • Fourth Year",
      cgpa: "8.8 / 10.0",
    },
    skillsSectionLabel: "/CAPABILITIES & SKILLS",
    skillsWatermark: "SKILLS",
    skillCategories: [
      {
        id: "languages-concepts",
        title: "LANGUAGES & CORE CS",
        summary:
          "Strong programming foundations across C++, Java, Python, JavaScript, and SQL paired with core computer science subjects.",
        skills: [
          "C++",
          "Java",
          "Python",
          "JavaScript",
          "SQL",
          "DSA",
          "OOP",
          "DBMS",
          "OS & Computer Networks",
        ],
        previewTag: "C++ • Java • Python • DSA",
      },
      {
        id: "frontend",
        title: "FRONTEND & WEB UI",
        summary:
          "Responsive, user-friendly web interfaces built with React, Next.js, Tailwind CSS, HTML5, CSS3, and modern JavaScript.",
        skills: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
        ],
        previewTag: "React • Next.js • HTML/CSS",
      },
      {
        id: "backend-db",
        title: "BACKEND & DATABASES",
        summary:
          "Server-side web workflows, relational database connectivity, REST APIs, URL routing, caching, and rate limiting.",
        skills: [
          "PHP",
          "REST APIs",
          "MySQL",
          "Node.js",
          "Base62 & LRU Caching",
        ],
        previewTag: "PHP • MySQL • Node.js",
      },
      {
        id: "tools-platforms",
        title: "TOOLS & PLATFORMS",
        summary:
          "Daily development stack for version control, local server testing, IDE workflows, deployment, and embedded prototyping.",
        skills: [
          "Git",
          "GitHub",
          "VS Code",
          "XAMPP",
          "IntelliJ IDEA",
          "Vercel",
          "ESP32 & MPU6050",
        ],
        previewTag: "Git • Vercel • IntelliJ",
      },
    ],
  },

  projectsSection: {
    sectionLabel: "/SELECTED WORK",
    watermark: "PORTFOLIO",
    viewAllLabel: "View All Work",
  },

  projects: [
    {
      id: "instantprop",
      title: "InstantProp — Smart Property Discovery Platform",
      category: "Internship",
      shortDescription:
        "A real estate & rental discovery web application built for finding verified homes, apartments, villas, and commercial spaces across Pune.",
      fullDescription:
        "Built during my Web Development Internship at Codexxa Business Solutions. InstantProp pairs an editorial property showcase with multi-filter search (property type, city/area, keyword), category browsing (Apartment, Bungalow, Office Space, Villa), featured Pune neighborhood listings, and a Post Property submission flow.",
      techStack: ["React", "Vite", "Node.js", "HTML / CSS / JS"],
      imageSrc: "/images/projects/instantprop/instantprop-1.png",
      imageAlt:
        "InstantProp hero interface featuring property type, location, and keyword search",
      gallery: [
        {
          src: "/images/projects/instantprop/instantprop-1.png",
          caption: "Hero search interface by property type, location, and keyword",
        },
        {
          src: "/images/projects/instantprop/instantprop-2.png",
          caption: "Property category cards and featured Pune rental listings",
        },
        {
          src: "/images/projects/instantprop/instantprop-3.png",
          caption: "Detailed property cards with furnishing status and monthly rent",
        },
        {
          src: "/images/projects/instantprop/instantprop-4.png",
          caption: "Verified properties value section and Popular Areas in Pune West",
        },
      ],
      githubUrl: "https://github.com/kundan9797",
      role: "Web Development Intern",
      timeline: "Codexxa Business Solutions • [PLACEHOLDER: Dates]",
      isPlaceholder: false,
      highlights: [
        "Built multi-criteria search across property categories, locations, and keywords.",
        "Designed category browsing cards and featured property grids for Pune neighborhoods.",
        "Structured separate frontend (React/Vite) and backend (Node.js) modules.",
      ],
    },
    {
      id: "vanish",
      title: "Vanish — Self-Destructing Short-URL Platform",
      category: "Internship",
      shortDescription:
        "A privacy-first URL shortener creating self-destructing links with expiration timers, click-burn limits, and safe /peek destination previews.",
      fullDescription:
        "Developed during my Web Development Internship at Codexxa Business Solutions. Vanish lets users create short links with optional custom aliases, time-based expiry (returning 410 Gone after expiration), or burn-after-click limits—paired with /peek destination previews, browser-stored management keys, scrambled Base62 bijection codes, an O(1) LRU cache, and sliding-window rate limits.",
      techStack: ["Node.js", "Base62 Encoding", "O(1) LRU Cache", "HTML / CSS / JS"],
      imageSrc: "/images/projects/vanish/vanish-1.png",
      imageAlt:
        "Vanish self-destructing URL shortener hero with custom alias, timer, and burn-after-clicks controls",
      gallery: [
        {
          src: "/images/projects/vanish/vanish-1.png",
          caption: "URL shortener with custom alias, expiry timer, and burn-after-clicks",
        },
        {
          src: "/images/projects/vanish/vanish-2.png",
          caption: "Browser-stored private link management with Copy, Peek, Stats, and Delete",
        },
        {
          src: "/images/projects/vanish/vanish-3.png",
          caption: "Privacy-first features: 410 Gone self-destruct and /peek preview",
        },
        {
          src: "/images/projects/vanish/vanish-4.png",
          caption: "Under the hood: scrambled Base62 codes, O(1) LRU cache, and sliding-window limits",
        },
      ],
      githubUrl: "https://github.com/kundan9797",
      role: "Web Development Intern",
      timeline: "Codexxa Business Solutions • [PLACEHOLDER: Dates]",
      isPlaceholder: false,
      highlights: [
        "Supports time-based expiration and click-limit self-destruction (410 Gone).",
        "Provides /peek destination previews and browser-local management keys with no user accounts.",
        "Implements scrambled Base62 code generation, O(1) LRU caching, and sliding-window rate limiting.",
      ],
    },
    {
      id: "travel-india",
      title: "Travel India — Travel and Tourism Website",
      category: "Project",
      shortDescription:
        "A responsive travel and tourism website featuring structured destination pages, user authentication, search filtering, and MySQL-backed modules.",
      fullDescription:
        "Built a full-stack responsive travel and tourism platform using PHP, HTML, CSS, JavaScript, and MySQL. Includes dedicated Home, Destination, Package, Login, and Registration modules backed by MySQL database connectivity along with destination search, filtering, and booking-related functionality.",
      techStack: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
      imageSrc: "/images/projects/travel-india.svg",
      imageAlt:
        "Travel India web application architectural preview showing destination search, packages, and auth modules",
      githubUrl: "https://github.com/kundan9797",
      role: "Full-Stack Developer",
      timeline: "2025",
      isPlaceholder: false,
      highlights: [
        "Developed a responsive travel and tourism website with user-friendly navigation and structured destination information.",
        "Implemented Home, Destination, Package, Login, and Registration modules with MySQL database connectivity.",
        "Added destination search, filtering, and booking-related functionality to improve website usability.",
      ],
    },
    {
      id: "air-mouse",
      title: "Air Mouse Project (Prototype / Learning)",
      category: "Project",
      shortDescription:
        "A wireless gesture-based cursor control prototype built using an ESP32 microcontroller, MPU6050 motion sensor, and Bluetooth HID.",
      fullDescription:
        "Hardware-software prototype exploring wireless human-computer interaction. Combines an ESP32 with an MPU6050 accelerometer/gyroscope sensor to capture motion gestures and translate them into Bluetooth HID cursor movements.",
      techStack: ["ESP32", "MPU6050", "Embedded Systems", "Bluetooth HID"],
      imageSrc: "/images/projects/air-mouse.svg",
      imageAlt:
        "Air Mouse hardware architecture diagram connecting MPU6050 sensor to ESP32 over Bluetooth HID",
      githubUrl: "https://github.com/kundan9797",
      role: "Prototype Builder",
      timeline: "2026",
      isPlaceholder: false,
      highlights: [
        "Developed an air mouse prototype using ESP32 and MPU6050 sensor for gesture-based cursor control.",
        "Explored motion tracking, gesture recognition, and Bluetooth HID communication concepts.",
        "Integrated IoT hardware components and sensor-based input mechanisms for wireless human-computer interaction.",
      ],
    },
  ],

  experience: {
    sectionLabel: "/EXPERIENCE",
    watermark: "EXPERIENCE",
    summaryBadge: "B.Tech IT • CGPA 8.8 / 10",
    items: [
      {
        id: "codexxa",
        organization: "Codexxa Business Solutions",
        role: "Web Development Intern",
        period: "[PLACEHOLDER: Start – End Month, Year]",
        location: "[PLACEHOLDER: Location / Remote]",
        summary:
          "Worked on production web applications including InstantProp and Vanish (self-destructing short-URL platform).",
        highlights: [
          "Built responsive property search and listing interfaces for InstantProp.",
          "Developed Vanish, a privacy-first short-URL platform with expiry timers, /peek previews, and caching.",
        ],
        relatedProjectIds: ["instantprop", "vanish"],
        isPlaceholderPeriod: true,
      },
      {
        id: "ghrcem",
        organization: "G.H. Raisoni College of Engineering & Management",
        role: "B.E. / B.Tech in Information Technology (Fourth Year)",
        period: "2023 – 2027 • CGPA 8.8 / 10.0",
        location: "Pune, Maharashtra, India",
        summary:
          "Undergraduate coursework in DSA, OOP, DBMS, Operating Systems, Computer Networks, and AI-based systems.",
        highlights: [
          "Current CGPA: 8.8 / 10.0 (Fourth Year).",
          "German Language Proficiency: Completed A1 Level, currently pursuing A2.",
          "Built academic and hackathon projects spanning full-stack web apps, Java, and embedded/AI prototypes.",
        ],
      },
    ],
  },

  resume: {
    sectionLabel: "/RESUME",
    title: "Curriculum Vitae",
    description:
      "Download my latest resume covering B.Tech IT academics (8.8/10 CGPA), technical skills, academic projects, German A1/A2 proficiency, and internship work.",
    fileUrl: "/Kundan-Deshmukh-Resume.pdf",
    fileName: "Kundan-Deshmukh-Resume.pdf",
    lastUpdated: "Updated PDF attached • Kundan-Deshmukh-Resume.pdf",
    isPlaceholder: false,
  },

  contact: {
    availabilityText: "Open to Software Roles & Master's in Germany",
    headline: "LET'S BUILD SOMETHING.",
    subtext:
      "Whether it's a software engineering role, internship, or academic collaboration—feel free to reach out.",
    email: "kundandeshmukh9797@gmail.com",
    emailIsPlaceholder: false,
    socials: [
      {
        name: "GitHub",
        href: "https://github.com/kundan9797",
        handle: "@kundan9797",
        isPlaceholder: false,
      },
      {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/kundan-deshmukh-154433261",
        handle: "in/kundan-deshmukh-154433261",
        isPlaceholder: false,
      },
      {
        name: "Email",
        href: "mailto:kundandeshmukh9797@gmail.com",
        handle: "kundandeshmukh9797@gmail.com",
        isPlaceholder: false,
      },
    ],
  },

  footer: {
    copyrightName: "Kundan Deshmukh",
    locationNote: "Based in Pune, Maharashtra, India",
  },
};
