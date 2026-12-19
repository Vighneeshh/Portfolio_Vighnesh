// ============================================================
//  PORTFOLIO CONFIG — edit this ONE file to update your site.
//  No other file needs to be touched for personal information.
// ============================================================

export const portfolio = {
  // ── Personal ─────────────────────────────────────────────
  personal: {
    name: "Vighnesh Gupta",
    /** Used in the navbar logo / initials badge */
    initials: "VG",
    /** Rotating titles shown under your name in Hero */
    titles: [
      "Software Engineer",
      "Full Stack & AI Developer",
      "Deep RL & LLM Researcher",
      "Competitive Programmer",
    ],
    tagline:
      "Final-Year ECE Undergrad @ NIT Raipur. Building AI-powered full-stack platforms, real-time IoT systems, and energy-efficient Deep RL architectures.",
    email: "gupta29vighnesh@gmail.com",
    phone: "+91-7389415152",
    location: "Raipur, India",
    /** Google Drive folder / PDF link — ensure sharing is set to "Anyone with the link" */
    resumeUrl:
      "https://drive.google.com/drive/folders/1d-nKjn0e5OEwOKwbth8AR6BXdXFFIG3A",
    /** Text inside the availability badge in the Hero section */
    availabilityText: "Available for Software Engineering Opportunities",
  },

  // ── Social Links ──────────────────────────────────────────
  // Leave a field as "" to hide that icon in the Footer/Contact.
  socials: {
    github: "https://github.com/Vighneeshh",
    linkedin: "" as string,
    twitter: "" as string,
  },

  // ── Experience (Internships) ──────────────────────────────
  experience: [
    {
      company: "Anatech Consultancy",
      role: "Software Engineering Intern",
      period: "1st June – 30th June 2026",
      location: "Nagpur, India · Remote / Onsite",
      badge: "Certified Internship",
      summary:
        "Integral part of the company's AI product development initiatives, responsible for designing and building an end-to-end AI-powered customer support plugin for WordPress tailored for a pharmacy e-commerce platform.",
      highlights: [
        {
          label: "Backend Architecture",
          detail:
            "Designed the plugin's core PHP architecture, including custom MySQL database schema design and WordPress hook-based lifecycle management.",
        },
        {
          label: "AI Integration",
          detail:
            "Integrated Google Gemini API to automatically summarize customer emails, detect sentiment, assign priority levels, and generate draft responses.",
        },
        {
          label: "REST API Development",
          detail:
            "Built and secured custom WordPress REST API endpoints (ticket management, analytics, reply handling) using Nonce-based authentication to prevent CSRF vulnerabilities.",
        },
        {
          label: "Frontend Development",
          detail:
            "Built an interactive React-based admin dashboard (using WordPress's native wp.element) featuring a split-pane ticket viewer and custom SVG-based analytics visualizations.",
        },
        {
          label: "System Design",
          detail:
            "Implemented background task scheduling (WP-Cron) for automated email ingestion, along with a simulation mode for reliable testing and demonstration.",
        },
      ],
      techStack: [
        "PHP",
        "React (wp.element)",
        "MySQL",
        "WordPress REST API",
        "Google Gemini API",
        "WP-Cron",
        "SVG Analytics",
      ],
    },
    {
      company: "Indian Railways",
      role: "Technical Intern",
      period: "9th May – 6th June 2025",
      location: "India",
      badge: "",
      summary:
        "Analyzed mission-critical national railway IT platforms and SQL-based relational database control architectures.",
      highlights: [
        {
          label: "Enterprise IT Systems",
          detail:
            "Analyzed core large-scale railway IT systems including PRS (Passenger Reservation System), IPAS (Integrated Payroll & Accounting System), and HRMS.",
        },
        {
          label: "Relational Data Control",
          detail:
            "Examined SQL-based relational database schemas, transactional workflows, and data governance control frameworks.",
        },
      ],
      techStack: [
        "SQL",
        "Relational Databases",
        "PRS / IPAS / HRMS",
        "Data Control Frameworks",
      ],
    },
  ],

  // ── Leadership & Responsibility ───────────────────────────
  leadership: [
    {
      organization: "Entrepreneurship Cell, NIT Raipur",
      role: "Overall Coordinator",
      period: "July 2026 – Present",
      description:
        "Leading strategic planning, overall cross-functional team management, and execution of campus-wide entrepreneurship and startup initiatives.",
    },
    {
      organization: "Entrepreneurship Cell · Atal Tinkering Lab (ATL)",
      role: "Speaker & Mentor",
      period: "October 2025",
      description:
        "Hosted an interactive Entrepreneurship Cell mentorship and innovation session on Atal Tinkering Lab (ATL).",
    },
  ],

  // ── Publications & Research ───────────────────────────────
  research: [
    {
      title: "Multi-Actor DRL with LLM for Sparse Hybrid RIS-IAB Networks",
      venue: "IEEE Research Paper",
      status: "Submitted / Under Review",
      summary:
        "Co-authored an IEEE research paper proposing Multi-Actor Deep Reinforcement Learning integrated with DistilBERT and DDPG, applying nonlinear optimization to energy-efficient Sparse Hybrid RIS-IAB wireless networks and achieving 17.4% and 42.1% improvements in energy efficiency.",
      metrics: [
        { value: "+42.1%", label: "Peak Energy Efficiency Gain" },
        { value: "+17.4%", label: "Baseline Network Improvement" },
        { value: "DistilBERT + DDPG", label: "LLM-Guided Multi-Actor DRL" },
      ],
      tags: [
        "Deep Reinforcement Learning",
        "DistilBERT (LLM)",
        "DDPG",
        "Nonlinear Optimization",
        "Sparse Hybrid RIS-IAB",
        "IEEE",
      ],
      githubUrl: "https://github.com/Vighneeshh/Hybrid-RIS",
    },
  ],

  // ── Projects ──────────────────────────────────────────────
  projects: [
    {
      title: "Drone Security Analyst Agent",
      description:
        "AI security agent for a patrolling drone that fuses telemetry with video frames to track every entity across the day, learn the site's normal patterns, and raise deduplicated security & safety alerts with escalation. Features a frame-by-frame semantic index, a ReAct Q&A agent with cited frames, live SSE replay, and a Gemini VLM cascade that runs only on hard frames with full offline fallback.",
      techStack: [
        "Python",
        "FastAPI",
        "React",
        "Gemini API",
        "ReAct Agent",
        "SSE",
        "Docker",
      ],
      githubUrl: "https://github.com/Vighneeshh/Drone-Security-Agent",
      liveUrl: "https://drone-security-agent-55nt.onrender.com",
    },
    {
      title: "CRM Roles & Permission Management",
      description:
        "Multi-tenant mini-CRM where each organisation builds reusable permission templates — action rights, record-level lead visibility, and field-level hiding — with no hard-coded roles. Every rule is enforced on the backend, applies live without re-login, and is backed by an audit log and 47 attack-style API tests against real PostgreSQL.",
      techStack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma",
        "Vitest",
      ],
      githubUrl:
        "https://github.com/Vighneeshh/crm-rbac-assignment-Vighnesh-Gupta29",
      liveUrl: "",
    },
    {
      title: "ContraScan AI",
      description:
        "Automated legal-compliance audit platform with an interactive RAG workspace. Built with FastAPI, React (Vite), and MySQL — featuring PDF parsing, vector embeddings via Gemini text-embedding-004, optimized in-MySQL Cosine Similarity search without an external vector DB, and real-time streaming chat via SSE.",
      techStack: [
        "FastAPI",
        "React",
        "TypeScript",
        "MySQL",
        "Gemini API",
        "RAG",
        "SSE",
      ],
      githubUrl: "https://github.com/Vighneeshh/ContraScan-AI",
      liveUrl: "",
    },
    {
      title: "Smart Home Automation System",
      description:
        "Distributed, multi-tier IoT home automation platform with real-time control. Built a responsive React & Node.js dashboard communicating over MQTT pub-sub messaging with distributed ESP32 nodes for live appliance control, multi-floor sensor visualization, and AI-powered usage analytics.",
      techStack: ["React", "Node.js", "Tailwind CSS", "MQTT", "ESP32", "IoT"],
      githubUrl: "https://github.com/Vighneeshh/SmartHome",
      liveUrl: "https://smarthome-lovat.vercel.app/",
    },
    {
      title: "News Aggregator",
      description:
        "Personalized full-stack news aggregator and AI summarizer powered by OpenAI GPT-3.5 and NewsAPI, featuring live headline fetching, real-time search, category filters, article bookmarking, and instant modal summaries.",
      techStack: [
        "React",
        "Tailwind CSS",
        "Express.js",
        "Node.js",
        "OpenAI GPT-3.5",
        "NewsAPI",
      ],
      githubUrl: "https://github.com/Vighneeshh/News--Aggregator",
      liveUrl: "https://news-aggregator-9g8t.vercel.app/",
    },
    {
      title: "Apple iPhone 15 Pro Showcase",
      description:
        "Interactive 3D product showcase clone of Apple's iPhone 15 Pro website featuring fluid GSAP scroll-triggered animations, custom video carousels, and interactive Three.js / React Three Fiber 3D models across Titanium finishes.",
      techStack: [
        "React",
        "Three.js",
        "React Three Fiber",
        "GSAP",
        "Tailwind CSS",
        "Vite",
      ],
      githubUrl: "https://github.com/Vighneeshh/AppleiPhone",
      liveUrl: "https://applei-phone.vercel.app/",
    },
  ],

  // ── Coding Profiles ───────────────────────────────────────
  codingProfiles: {
    leetcode: {
      handle: "clarion007",
      url: "https://leetcode.com/u/clarion007/",
      stats: {
        problemsSolved: "600+",
        peakRating: "1,825",
        topPercentile: "Top 8.9%",
      },
    },
    codeforces: {
      handle: "Clarion007",
      url: "https://codeforces.com/profile/Clarion007",
      stats: {
        problemsSolved: "165+",
        maxRating: "1,272",
        rank: "Pupil",
      },
    },
    gfg: {
      handle: "gupta29vrmpu",
      url: "https://www.geeksforgeeks.org/profile/gupta29vrmpu?tab=activity",
      stats: {
        codingScore: "266",
        problemsSolved: "73+",
        instituteRank: "#1493",
      },
    },
  },

  // ── Skills ────────────────────────────────────────────────
  skills: [
    "C++",
    "C",
    "Python",
    "SQL",
    "JavaScript",
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "FastAPI",
    "PHP",
    "WordPress REST API",
    "MySQL",
    "GenAI & LLMs",
    "RAG",
    "MQTT & ESP32 (IoT)",
    "Three.js & GSAP",
    "Git & GitHub",
  ],

  // ── Core CS Fundamentals ──────────────────────────────────
  fundamentals: [
    "Data Structures & Algorithms",
    "Object-Oriented Design",
    "Operating Systems",
    "DBMS",
    "Computer Networks",
    "Complexity Analysis",
  ],

  // ── About & Education ─────────────────────────────────────
  about: {
    education: {
      institution: "National Institute of Technology, Raipur",
      degree: "B.Tech in Electronics and Communication Engineering",
      period: "2023 – 2027",
      score: "CGPA: 8.00",
      location: "Raipur, India",
    },
    /** Each string is a separate paragraph */
    bio: [
      "I'm a final-year Electronics and Communication Engineering undergraduate at NIT Raipur (2023–2027) who loves building end-to-end AI-powered web platforms, real-time IoT systems, and scalable backend services — from custom RAG pipelines running directly in MySQL to production AI support tools.",
      "Beyond full-stack engineering, I co-authored an IEEE research paper integrating Multi-Actor Deep Reinforcement Learning with DistilBERT and DDPG for energy-efficient Hybrid RIS-IAB networks, and serve as the Overall Coordinator of the Entrepreneurship Cell at NIT Raipur.",
      "Outside of projects and research, I actively practice algorithmic problem-solving with 600+ problems solved on LeetCode (Peak Rating: 1825), 300+ on Codestudio, and Pupil rank on Codeforces.",
    ],
  },

  // ── Contact Form ─────────────────────────────────────────
  // Accepts either a plain email address (delivered via https://formsubmit.co — the first
  // submission sends you an activation email you must confirm once) or a full endpoint URL
  // such as https://formspree.io/f/xxxxxxx. Leave blank to simulate submissions in dev.
  contact: {
    formEndpoint: "gupta29vighnesh@gmail.com",
  },

  // ── Navigation ────────────────────────────────────────────
  // Used by both Navbar and Footer. Edit here, updates everywhere.
  navigation: [
    { id: "home", label: "Home" },
    { id: "experience", label: "Experience" },
    { id: "research", label: "Research" },
    { id: "projects", label: "Projects" },
    { id: "profiles", label: "Profiles" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],

  // ── Site Metadata ─────────────────────────────────────────
  site: {
    title: "Vighnesh Gupta — Portfolio",
    description:
      "Portfolio of Vighnesh Gupta — ECE Undergrad @ NIT Raipur, Software Engineering Intern, Full-Stack & GenAI Developer, and IEEE Deep RL Researcher.",
    siteUrl: "",
    /** Path to your Open Graph / social preview image */
    ogImage: "",
  },

  // ── Section Copy ──────────────────────────────────────────
  // Edit section headings, eyebrows, and descriptions here.
  sections: {
    hero: {
      primaryCta: "View Projects",
      secondaryCta: "Download Resume",
      scrollHint: "scroll to explore",
    },
    experience: {
      eyebrow: "Experience",
      title: "Where I've shipped real impact",
      description:
        "Production software engineering internships and campus leadership across AI tooling, enterprise systems, and entrepreneurship.",
      leadershipLabel: "Positions of Responsibility & Mentorship",
    },
    research: {
      eyebrow: "Publications & Research",
      title: "Advancing intelligent wireless networks",
      description:
        "Peer-reviewed research bridging Multi-Actor Deep Reinforcement Learning, Large Language Models, and next-generation wireless architectures.",
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Projects I'm proud of",
      description:
        "Full-stack builds spanning AI drone-security agents, multi-tenant RBAC systems, RAG legal tech, distributed ESP32 IoT automation, AI media aggregation, and interactive 3D web experiences.",
    },
    profiles: {
      eyebrow: "Coding Profiles",
      title: "Where I sharpen the craft",
      description:
        "Consistent problem-solving across LeetCode, Codeforces, and GeeksforGeeks — 900+ algorithmic problems solved across platforms.",
    },
    about: {
      eyebrow: "About",
      title: "A bit about me",
      educationLabel: "Education",
      skillsLabel: "Stack & Tools",
      fundamentalsLabel: "CS Fundamentals",
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Let's build something exceptional",
      description:
        "Have an opportunity, research collaboration, or project in mind? My inbox is always open.",
      reachMeLabel: "Reach me",
    },
  },
} as const;

export type Portfolio = typeof portfolio;
