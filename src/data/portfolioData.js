/**
 * Kratika Chauhan Portfolio Data Configuration
 * 
 * Edit this central file to update your personal details, skills, projects,
 * education, achievements, certifications, and social links.
 */

export const personalData = {
  name: "Kratika Chauhan",
  initials: "KC",
  role: "BTech CSE Student | Developer | Problem Solver",
  headline: "Computer Science & Engineering Student Building Full-Stack & AI-Powered Software",
  location: "Greater Noida, Uttar Pradesh, India",
  email: "chauhankratika07@gmail.com",
  profileImage: "/images/profile/kratika.jpeg",
  profileImageFallback: "/images/profile/kratika-profile.jpg",
  
  bio: "I am a Computer Science and Engineering student at Galgotia College of Engineering and Technology. I enjoy building practical projects, learning modern technologies, solving DSA problems, and continuously improving my development skills.",
  
  aboutMe: {
    greeting: "Hi, I'm Kratika",
    intro: "I’m a Computer Science and Engineering student at Galgotia College of Engineering and Technology. I thrive on translating algorithmic concepts into functional, real-world software applications.",
    educationContext: "BTech CSE at Galgotia College of Engineering and Technology (2025 – 2029), Knowledge Park 2, Greater Noida.",
    techInterests: [
      "Full-Stack Web Development (React, FastAPI, Flask, Next.js)",
      "Data Structures & Algorithms (C++, Problem Solving)",
      "Applied AI/ML & OCR/NLP Software Systems",
      "Collaborative Software Engineering & Git Version Control"
    ],
    infoCards: [
      { label: "Education", value: "BTech CSE", detail: "2025 – 2029 • 8.4 CGPA" },
      { label: "College", value: "Galgotia College of Engg & Tech", detail: "Knowledge Park 2" },
      { label: "Location", value: "Greater Noida, UP, India", detail: "Active Student" },
      { label: "Core Focus", value: "Software Dev • DSA • Web/AI", detail: "Hands-on Projects" }
    ],
    learningFocus: "Currently deepening expertise in full-stack system design, applied AI/ML integrations, and continuous C++ problem-solving on LeetCode.",
    growthMindset: "Focusing on continuous skill acquisition, practical software construction, and preparing for engineering internships and technical roles."
  },

  resumePath: "/resume/Kratika-Chauhan-Resume.pdf",
  web3formsAccessKey: "", // Optional: add free key from https://web3forms.com for instant inbox delivery

  socials: {
    github: "https://github.com/kratikachauhan1",
    linkedin: "https://www.linkedin.com/in/kratika-chauhan-/",
    leetcode: "https://leetcode.com/u/kratikaa_chauhan/",
    leetcodeUsername: "kratikaa_chauhan",
    email: "chauhankratika07@gmail.com"
  }
};

export const skillsData = [
  {
    category: "Programming",
    icon: "Code2",
    skills: [
      { name: "C++", level: "DSA & Problem Solving", tag: "Core Language" },
      { name: "Python", level: "AI/ML & Backend Logic", tag: "Core Language" },
      { name: "JavaScript", level: "Web Scripting & UI", tag: "Frontend & Logic" }
    ]
  },
  {
    category: "Web Development",
    icon: "Globe",
    skills: [
      { name: "React", level: "Reactive Component UI", tag: "Frontend Library" },
      { name: "JavaScript", level: "DOM & ES6+ Logic", tag: "Core Scripting" },
      { name: "HTML", level: "Semantic Web Structure", tag: "Markup" },
      { name: "CSS", level: "Responsive Styling & Layouts", tag: "Styling" }
    ]
  },
  {
    category: "DSA & Computer Science",
    icon: "Cpu",
    skills: [
      { name: "Data Structures", level: "Arrays, Trees, Graphs, Lists", tag: "Core CS" },
      { name: "Algorithms", level: "Sorting, Searching, Dynamic Prog", tag: "Problem Solving" },
      { name: "Problem Solving", level: "126+ LeetCode Solved", tag: "Active Practice" }
    ]
  },
  {
    category: "AI / Machine Learning",
    icon: "BrainCircuit",
    skills: [
      { name: "AI/ML Fundamentals", level: "Core Concepts & Inference", tag: "AI/ML" },
      { name: "Python", level: "Data Processing & Scripts", tag: "ML Language" }
    ]
  },
  {
    category: "Tools & Workflow",
    icon: "Wrench",
    skills: [
      { name: "Git", level: "Version Control", tag: "Workflow" },
      { name: "GitHub", level: "Repository Collaboration", tag: "Version Control" },
      { name: "VS Code", level: "Primary Development IDE", tag: "IDE Setup" }
    ]
  }
];

export const projectsData = [
  {
    id: "brief-ready",
    name: "BriefReady",
    timeline: "Dec 2026",
    tagline: "Client & meeting intelligence workspace with Chrome extension & AI extraction",
    description: "A full-stack client and project intelligence workspace for freelancers and small agencies. Combines a Manifest V3 Chrome extension for Google Meet audio capture, post-meeting Groq Whisper transcription, optional Google Gemini evidence-backed requirement extraction, and PDF brief export.",
    problemSolved: "Eliminates missed client requirements from discovery calls by pairing stereo meeting transcription with verbatim quote-backed requirement tracking.",
    technologies: ["Python", "FastAPI", "React", "Chrome Extension (MV3)", "Groq Whisper API", "Google Gemini API", "Docker"],
    github: "https://github.com/kratikachauhan1/Brief-Ready",
    demo: "",
    featured: true,
    imagePlaceholder: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
    contribution: {
      title: "Full-Stack & AI Integration",
      details: [
        "Built Manifest V3 Chrome extension to capture Google Meet calls and split stereo audio channels.",
        "Integrated Groq Whisper (whisper-large-v3) post-meeting transcription with automatic chunking.",
        "Added optional Google Gemini requirement extraction classified into STATED, UNCLEAR, MISSING, and CONFLICT with verbatim quotes.",
        "Implemented human-in-the-loop review workflows, checklists, and PDF brief export."
      ]
    }
  },
  {
    id: "allerguard",
    name: "AllerGuard",
    timeline: "Nov – Dec 2026",
    tagline: "Personalized allergy awareness & multi-category ingredient screening platform",
    description: "A Flask and PostgreSQL web application helping individuals and families maintain personal allergy profiles and screen ingredient lists across Food (FDA Big 9+), Cosmetics & Skincare, Medication, Environmental, and Custom allergens alongside symptom journaling.",
    problemSolved: "Centralizes multi-category allergen tracking and ingredient screening in one platform so users with multiple sensitivities can check products safely.",
    technologies: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "Alembic", "Tesseract OCR", "pytest"],
    github: "https://github.com/kratikachauhan1/AllerGuard",
    demo: "",
    featured: true,
    imagePlaceholder: "linear-gradient(135deg, #3b0764 0%, #1e1b4b 100%)",
    contribution: {
      title: "Full-Stack Developer",
      details: [
        "Designed categorized allergen taxonomy across Food, Skin/Contact, Medication, and Environmental triggers.",
        "Built relational PostgreSQL database models and Alembic schema migrations.",
        "Implemented secure user authentication, CSRF protection (Flask-WTF), and symptom journaling.",
        "Added automated test suites using pytest."
      ]
    }
  },
  {
    id: "eat-safe",
    name: "EAT SAFE",
    timeline: "Sep – Oct 2026",
    tagline: "AI-powered personalized allergen detection from food labels",
    description: "A multi-user assistive food-label screening application enabling users to configure personalized allergen profiles, upload or photograph food packaging labels, run OpenCV preprocessing and Tesseract OCR, and match ingredients against 17+ FSSAI-aligned allergen categories.",
    problemSolved: "Helps users with food allergies quickly scan packaging labels or barcodes to detect explicit and precautionary allergens before purchasing.",
    technologies: ["Python", "Flask", "OpenCV", "Tesseract OCR", "PostgreSQL", "Open Food Facts API", "pytest"],
    github: "https://github.com/kratikachauhan1/EAT-SAFE",
    demo: "",
    featured: true,
    imagePlaceholder: "linear-gradient(135deg, #064e3b 0%, #022c22 100%)",
    contribution: {
      title: "Full-Stack & OCR Pipeline Developer",
      details: [
        "Built OpenCV image preprocessing and Tesseract OCR text extraction with deterministic NLP phrase matching.",
        "Integrated Open Food Facts API barcode lookup with fallback to physical label camera scanning.",
        "Implemented background scan queue polling, CSRF protection, rate limiting, and per-user data isolation."
      ]
    }
  }
];

export const dsaData = {
  platform: "LeetCode",
  username: "kratikaa_chauhan",
  profileUrl: "https://leetcode.com/u/kratikaa_chauhan/",
  problemsSolved: 255,
  achievementBadge: "100 Days Badge 2026",
  primaryLanguage: "C++ & Python",
  topicsCovered: [
    "Data Structures",
    "Algorithms",
    "Problem Solving",
    "Arrays & Strings",
    "Binary Trees",
    "Dynamic Programming"
  ]
};

export const educationData = [
  {
    degree: "BTech – Computer Science & Engineering",
    institution: "Galgotia College of Engineering and Technology",
    location: "Knowledge Park 2, Greater Noida",
    duration: "2025 – 2029",
    status: "CGPA: 8.4",
    highlights: [
      "CGPA: 8.4",
      "Pursuing Bachelor of Technology in Computer Science & Engineering",
      "Coursework in Programming, Mathematics, Data Structures, and Software Engineering",
      "Building practical web, OCR/NLP, and AI inference software projects"
    ]
  },
  {
    degree: "Class XII (Higher Secondary)",
    institution: "Senior Secondary School",
    location: "Uttar Pradesh, India",
    duration: "2024",
    status: "Percentage: 93%",
    highlights: [
      "Secured 93% in Class XII Board Examinations",
      "Strong foundation in Science, Mathematics, and Computer Science fundamentals"
    ]
  },
  {
    degree: "Class X (Secondary)",
    institution: "Secondary School",
    location: "Uttar Pradesh, India",
    duration: "2022",
    status: "Percentage: 92%",
    highlights: [
      "Secured 92% in Class X Board Examinations"
    ]
  }
];

export const experienceData = {
  title: "Projects & Learning Journey",
  summary: "Actively building real-world software projects, refining problem-solving skills through algorithmic coding, and collaborating on technical repositories.",
  timeline: [
    {
      role: "BriefReady - Client & Meeting Intelligence Workspace",
      organization: "Full-Stack & AI Project",
      period: "Dec 2026",
      type: "Full-Stack AI Application",
      description: "Built a workspace combining a Chrome MV3 Google Meet recorder, Groq Whisper transcription, optional Google Gemini requirement extraction, and PDF brief export.",
      skillsUsed: ["Python", "FastAPI", "React", "Groq Whisper", "Gemini API", "Docker"]
    },
    {
      role: "AllerGuard - Multi-Category Allergy Screening Platform",
      organization: "Full-Stack Web Project",
      period: "Nov – Dec 2026",
      type: "Web & Database Application",
      description: "Engineered a Flask & PostgreSQL platform for Food, Cosmetics, Medication, and Environmental allergy profiles with Alembic migrations and pytest suites.",
      skillsUsed: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "Tesseract OCR", "pytest"]
    },
    {
      role: "EAT SAFE - Food Label Allergen Screening Platform",
      organization: "Computer Vision & Web Project",
      period: "Sep – Oct 2026",
      type: "Assistive AI/OCR Project",
      description: "Developed an assistive food-label scanner using OpenCV, Tesseract OCR, deterministic NLP matching, and Open Food Facts barcode lookup.",
      skillsUsed: ["Python", "Flask", "OpenCV", "Tesseract OCR", "PostgreSQL"]
    },
    {
      role: "LeetCode 255+ Problems & 100 Days Badge 2026",
      organization: "Independent Problem Solving",
      period: "Ongoing",
      type: "DSA & Competitive Practice",
      description: "Solved 255+ algorithmic problems (78 Easy, 125 Medium, 52 Hard) across 184+ active days on LeetCode.",
      skillsUsed: ["C++", "Python", "Data Structures", "Algorithms"]
    }
  ]
};

export const achievementsData = [
  {
    title: "100 Days Badge 2026 — LeetCode",
    issuer: "LeetCode Milestone",
    date: "Sep 2026",
    description: "Earned the 100 Days Badge 2026 on LeetCode with 184+ total active coding days.",
    icon: "Flame"
  },
  {
    title: "50 Days Badge 2026 & June Challenge",
    issuer: "LeetCode Badges",
    date: "Jun 2026",
    description: "Earned the 50 Days Badge 2026 and June LeetCoding Challenge badge for consistent daily problem solving.",
    icon: "Award"
  },
  {
    title: "255+ LeetCode Problems Solved",
    issuer: "LeetCode Practice",
    date: "Ongoing",
    description: "Solved 255+ algorithmic problems (78 Easy, 125 Medium, 52 Hard) across Data Structures & Algorithms.",
    icon: "Target"
  }
];

export const certificationsData = [];
