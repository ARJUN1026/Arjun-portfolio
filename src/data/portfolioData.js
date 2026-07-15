// ============================================================
// portfolioData.js — Centralized configuration for Arjun Prasad Jada's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Arjun Prasad Jada",
  firstName: "Arjun",
  brandName: "Arjun",
  title: "AI/ML & Full Stack Developer",
  location: "Dehradun, India",
  phone: "+91 9121686956",
  emails: {
    primary: "arjunjadayadav@gmail.com",
    secondary: "",
  },
  summary:
    "Aspiring software engineer and motivated B.Tech AI & Machine Learning student with solid skills in Python, React, and Generative AI. Passionate about building intelligent, scalable full-stack applications with clean architecture and modern tech stacks.",
  resumeUrl: "/Arjun_Resume_2026.pdf",
};

export const socialLinks = {
  github: "https://github.com/arjun1026",
  linkedin: "https://linkedin.com/in/arjun1026",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Arjun Prasad Jada",
  titleHighlight: "AI/ML & Full Stack Developer",
  subtitle:
    "I build AI-powered web applications using React, Node.js, Python, and Generative AI (RAG, LLMs).",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:arjunjadayadav@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Arjun,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Arjun_Resume_2026.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Arjun Prasad Jada</span>, an aspiring software engineer based in Dehradun, India, dedicated to crafting intelligent, functional, and highly scalable AI-integrated applications.`,
  techStack: ["Python", "React", "Generative AI"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack AI applications.",
  cards: [
    {
      number: "01",
      title: "Research & Modeling",
      text: "I start by understanding goals, data structures, and AI models to lay a solid foundation for the intelligent features.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, intuitive interfaces, and pixel-perfect wireframes that guarantee an engaging user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends, responsive frontends, and integrating LLMs and RAG systems using modern tech stacks.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment to cloud infrastructure.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "HTML", level: 95 },
        { name: "CSS3", level: 90 }
      ]
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "React.js", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "Tailwind CSS", level: 92 },
        { name: "Socket.io", level: 75 }
      ]
    },
    {
      title: "AI/ML",
      skills: [
        { name: "Generative AI", level: 88 },
        { name: "RAG Systems", level: 85 },
        { name: "NLP", level: 80 },
        { name: "Vector Databases", level: 82 }
      ]
    },
    {
      title: "Databases & Messaging",
      skills: [
        { name: "MongoDB", level: 88 },
        { name: "SQL / MySQL", level: 85 },
        { name: "SQLite", level: 80 },
        { name: "Redis", level: 75 }
      ]
    },
    {
      title: "Tools & Version Control",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Postman", level: 88 },
        { name: "Pytest", level: 82 },
        { name: "Jira", level: 80 }
      ]
    },
    {
      title: "Zoho & Automation",
      skills: [
        { name: "Zoho Creator", level: 80 },
        { name: "Deluge Scripting", level: 78 },
        { name: "Workflow Automation", level: 85 }
      ]
    }
  ]
};

export const contentCreation = {
  badge: "AI & Generation",
  heading: "AI Demonstrations & Creative Media",
  description: "Beyond traditional coding, I explore generative AI models, video generation, and prompt engineering.",
  categories: [
    {
      title: "AI Video Generation",
      description: "Crafting animations and visually stunning media using models like Kling AI and Sora.",
      stats: "Generative Media",
      icon: "🎥"
    },
    {
      title: "Smart Automations",
      description: "Building automated agents that interpret natural language into responsive user interfaces.",
      stats: "Web Builders",
      icon: "⚡"
    },
    {
      title: "Mock Interview Simulations",
      description: "Orchestrating RAG systems to create realistic, voice-based interview environments.",
      stats: "AI Avatars",
      icon: "🧠"
    },
    {
      title: "Prompt Engineering",
      description: "Designing structured prompts for LLMs to ensure precise and deterministic outputs.",
      stats: "LLM Orchestration",
      icon: "🔧"
    }
  ]
};

export const leadershipList = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified",
    description: "Earned Generative AI Professional certification, demonstrating expertise in AI/ML concepts, LLMs, and cloud-based generative AI solutions.",
    role: "Certified Professional",
    badge: "Certification"
  },
  {
    title: "Kaggle Python Coder Badge",
    description: "Earned the Kaggle Python Coder Badge, demonstrating strong proficiency in Python programming, problem-solving, and practical coding skills for data science.",
    role: "Python Coder",
    badge: "Achievement"
  },
  {
    title: "Generative AI Mega Workshop",
    description: "Completed the Generative AI Mega Workshop by NxtWave, building a Generative AI application and gaining hands-on experience in AI development.",
    role: "Workshop Graduate",
    badge: "Training"
  }
];

export const internshipsList = [
  {
    organization: "Codec Technologies Pvt. Ltd.",
    role: "Full Stack Developer Intern",
    duration: "June 2025 - August 2025",
    skills: ["Web Development", "API Integration", "Database Management", "Application Debugging"],
    tech: ["Frontend", "Backend", "REST APIs", "Version Control"]
  }
];

export const softSkillsList = [
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both business and technical contexts." },
  { name: "Problem-Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks, generative models, and automation tools." },
  { name: "Time-Management", icon: "⏰", desc: "Balancing academic studies with practical software development and internships." },
  { name: "Critical Thinking", icon: "🧠", desc: "Evaluating architectural trade-offs and ensuring robust security in applications." }
];

export const projects = [
  {
    id: "hiresense-ai",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "HireSense AI",
    description:
      "AI-powered mock interview platform with resume upload, coding rounds, secure authentication, and voice-based interviews using a RAG system for role-specific question generation, real-time evaluation, adaptive AI memory, and personalized performance feedback.",
    techTags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Endee Vector DB",
      "Gemini AI",
      "JWT",
      "REST APIs"
    ],
    links: {
      github: "https://github.com/arjun1026",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "nxtbuild-ai",
    number: "02",
    badge: "⚡ Innovative",
    title: "NxtBuild AI",
    description:
      "Built a full-stack AI web app builder that converts natural language prompts into responsive websites with Gemini AI, live preview, code editor, project management, secure authentication, and one-click HTML download.",
    techTags: ["React.js", "Node.js", "MongoDB", "Gemini AI", "JWT", "HTML5", "CSS3"],
    links: {
      github: "https://github.com/arjun1026",
      frontendDemo: null,
      backendApi: null,
    },
    isFlagship: false,
  }
];

export const certificates = {
  featured: [
    {
      name: "Oracle Cloud Infrastructure 2025 Generative AI",
      issuer: "Oracle",
      icon: "☁️",
      link: "/certificates/oracle certification.pdf"
    },
    {
      name: "Python Coder Badge",
      issuer: "Kaggle",
      icon: "🐍",
      link: "/certificates/Python Coder.png"
    },
    {
      name: "Generative AI Mega Workshop",
      issuer: "NxtWave",
      icon: "🧠",
      link: "/certificates/gen Ai.png"
    },
    {
      name: "AWS Workshop",
      issuer: "Amazon Web Services",
      icon: "☁️",
      link: "/certificates/aws workshop.png"
    },
    {
      name: "UI-UX Workshop",
      issuer: "Design",
      icon: "🎨",
      link: "/certificates/UI-UX WORKSHOP.png"
    },
    {
      name: "Microsoft Copilot Workshop",
      issuer: "Microsoft",
      icon: "🤖",
      link: "/certificates/mcp workshop.png"
    },
    {
      name: "Power BI Workshop",
      issuer: "Data Analytics",
      icon: "📊",
      link: "/certificates/power BI.png"
    }
  ],
  viewAllUrl: null,
};

export const education = {
  degree: "B.Tech – AI & Machine Learning",
  institution: "Uttaranchal University",
  cgpa: "8.3",
  graduation: "2027",
  twelfth: "Harvest Senior Secondary School",
  tenth: "CBSE",
};

export const footerContent = {
  taglines: [
    "Software Engineering & Web Dev",
    "Python · React · Generative AI",
    "AI-Powered Applications",
  ],
  credential: "B.Tech AI/ML · CGPA 8.3",
  copyright: `© ${new Date().getFullYear()} Arjun Prasad Jada | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
