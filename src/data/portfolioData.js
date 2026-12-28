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
    id: "astra",
    name: "ASTRA",
    tagline: "AI/ML-oriented project with web inference service & full-stack integration",
    description: "An AI/ML-oriented project involving a web inference service and full-stack integration. It features automated inference endpoints, health monitoring, and modular API glue connecting machine learning backend logic with modern frontends.",
    problemSolved: "Simplifies deploying and connecting machine learning inference models with modern frontend interfaces with real-time health monitoring.",
    technologies: ["Python", "FastAPI", "Next.js", "API Integration", "Git/GitHub"],
    github: "https://github.com/kratikachauhan1",
    demo: "",
    featured: true,
    imagePlaceholder: "linear-gradient(135deg, #0d172a 0%, #1e1b4b 100%)",
    contribution: {
      title: "Web Inference Service & Full-Stack Glue",
      details: [
        "Demo inference API development",
        "FastAPI integration",
        "Frontend/backend integration",
        "Health monitoring",
        "Deployment-related integration"
      ]
    }
  },
  {
    id: "eat-safe",
    name: "Eat Safe",
    tagline: "Food & allergy-focused web application",
    description: "A food/allergy-focused web application designed to help users identify and manage food-related safety information and ingredient allergens.",
    problemSolved: "Helps users with dietary restrictions or food allergies quickly inspect food safety information.",
    technologies: ["React", "JavaScript", "HTML", "CSS", "Git"],
    github: "https://github.com/kratikachauhan1/EAT-SAFE",
    demo: "",
    featured: true,
    imagePlaceholder: "linear-gradient(135deg, #064e3b 0%, #022c22 100%)",
    contribution: {
      title: "Frontend Developer",
      details: [
        "Designed clean, responsive web user interfaces.",
        "Implemented interactive search and allergen alert filter components."
      ]
    }
  },
  {
    id: "expense-tracker",
    name: "Expense Tracker",
    tagline: "Practical expense tracking & spending management project",
    description: "A practical expense tracking project for managing and organizing personal expenses using Python and Pandas.",
    problemSolved: "Simplifies tracking daily personal expenses, calculating totals, and categorizing spending habits.",
    technologies: ["Python", "Pandas", "File I/O"],
    github: "https://github.com/kratikachauhan1",
    demo: "",
    featured: true,
    imagePlaceholder: "linear-gradient(135deg, #1e3a8a 0%, #172554 100%)",
    contribution: {
      title: "Core Developer",
      details: [
        "Developed Python expense tracking logic.",
        "Utilized Pandas for data parsing and spending breakdown summaries."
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
      role: "ASTRA - Web Inference Service & Full-Stack Glue",
      organization: "ASTRA Repository Project",
      period: "Recent",
      type: "Team Collaboration Project",
      description: "Implemented demo inference API using FastAPI, integrated frontend and backend components, set up health monitoring and deployment-related integration.",
      skillsUsed: ["Python", "FastAPI", "Next.js", "API Integration", "Git/GitHub"]
    },
    {
      role: "Eat Safe - Food/Allergy Web Application",
      organization: "Frontend Web Project",
      period: "Recent",
      type: "Web Application Project",
      description: "Developed food and allergy safety identification web interface with responsive search filtering and ingredient analysis components.",
      skillsUsed: ["React", "JavaScript", "HTML", "CSS", "Git"]
    },
    {
      role: "Expense Tracker & Python Data Processing",
      organization: "Personal Project",
      period: "Recent",
      type: "Data Management Project",
      description: "Built practical personal finance tracker utilizing Python and Pandas for expense categorization and summary reporting.",
      skillsUsed: ["Python", "Pandas", "File I/O"]
    },
    {
      role: "LeetCode 100 Days Challenge & Algorithmic Practice",
      organization: "Independent Learning",
      period: "Ongoing",
      type: "Problem Solving Practice",
      description: "Solved over 126 algorithmic problems on LeetCode with continuous daily problem-solving dedication.",
      skillsUsed: ["C++", "Data Structures", "Algorithms"]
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
