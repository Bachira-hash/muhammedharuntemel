export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export interface EducationMilestone {
  year: string;
  title: string;
  institution: string;
  description: string;
  badge?: string;
  highlights?: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  skills: string[];
}

export const PORTFOLIO_DATA = {
  // Personal Info
  name: "Muhammed Harun",
  surname: "Temel",
  fullName: "Muhammed Harun Temel",
  monogram: "MHT",
  role: "Information Systems Student | Software & Indie Game Developer",
  shortBio: "Undergraduate Information Systems student in Zonguldak, Türkiye. Focused on bridging software engineering and business logic—building modern web applications, writing clean Python algorithms, and developing indie games for Steam.",
  detailedBio: [
    "Hello! I am an undergraduate Information Systems student at Zonguldak Bülent Ecevit University, Türkiye, driven by a practical, logic-first approach to systems thinking, programming, and digital product creation.",
    "My academic and personal focus bridges software engineering and business logic—designing responsive web architectures with HTML5, CSS3, and React/TypeScript, developing clean algorithmic toolkits in Python, and understanding computational architecture.",
    "In parallel with my studies, I actively plan and develop commercial-focused indie games targeting release on Steam, combining custom game logic, systems analysis, and creative asset pipelines crafted with GIMP. Beyond visual and software work, I also bring intermediate-level experience in audio mixing and mastering—balancing vocals and tracks with EQ, compression, and loudness normalization for music and game/media projects."
  ],
  status: {
    available: true,
    message: "Based in Zonguldak, Türkiye • Open to internships & collaborations",
  },
  location: "Zonguldak, Türkiye",
  timezone: "UTC+3 (TRT)",
  email: "harunyutub123@gmail.com",
  resumeUrl: "#", // Replace with your resume link or /resume.pdf
  
  // Social Links
  socials: [
    {
      name: "GitHub",
      url: "https://github.com",
      icon: "Github",
      label: "github.com/profile",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: "Linkedin",
      label: "linkedin.com/in/profile",
    },
    {
      name: "X (Twitter)",
      url: "https://x.com",
      icon: "Twitter",
      label: "@harun_dev",
    },
    {
      name: "Email",
      url: "mailto:harunyutub123@gmail.com",
      icon: "Mail",
      label: "harunyutub123@gmail.com",
    },
  ],

  // Education & Milestones
  education: [
    {
      year: "Undergraduate",
      title: "B.S. in Information Systems",
      institution: "Zonguldak Bülent Ecevit University, Türkiye",
      description: "Gaining a rigorous, logic-driven foundation in computing systems, algorithmic problem solving, software design, and business information integration.",
      badge: "In Progress",
      highlights: [
        "Programming Fundamentals (Python, Logic & Problem Solving)",
        "Web Development (HTML5, CSS3, JavaScript/TypeScript)",
        "Computer Architecture & Hardware Fundamentals",
        "Systems Analysis, Design & Indie Game Production",
      ],
    },
  ],

  // Key Milestones
  milestones: [
    {
      year: "Active",
      title: "Steam Commercial Indie Game",
      description: "Planning and developing a commercial-focused indie game project targeted for Steam.",
    },
    {
      year: "2024",
      title: "Python Algorithmic Toolkit",
      description: "Engineered CLI base-conversion and computational problem-solving utilities.",
    },
    {
      year: "2024",
      title: "Web Architecture Showcase",
      description: "Built clean, responsive web user interfaces following modern design standards.",
    },
  ],

  // Quick stats shown in Hero / About
  stats: [
    { label: "Target Platform", value: "Steam" },
    { label: "Core Tooling", value: "Python" },
    { label: "Frontend", value: "HTML/CSS" },
    { label: "Design Tool", value: "GIMP" },
  ],
};
