import { Project, Experience, HighlightStat } from "./types";

export const STATS: HighlightStat[] = [
  {
    value: "9.43",
    label: "B.Tech CGPA",
    detail: "Top 1% Academic Performer in AIML"
  },
  {
    value: "Deloitte",
    label: "Current Role",
    detail: "Data Analyst & AI Consultant"
  },
  {
    value: "5+",
    label: "Production Projects",
    detail: "Shipped voice agents & platforms"
  },
  {
    value: "100+",
    label: "Users Active",
    detail: "Healthcare & collaborative apps"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Data Analyst",
    company: "Deloitte",
    period: "2026 — Present",
    highlights: [
      "Orchestrating and shipping technical analytics dashboards, data visualization suites, and generative AI features for enterprise scaling",
      "Performing advanced data engineering, ETL workflows, and semantic query configurations to optimize business intelligence outputs",
      "Spearheading high-performance React dashboard development, data integration pipelines, and responsive UX optimization",
      "Collaborating with cross-functional client-facing consultancy teams to automate corporate reporting structures and insights"
    ],
    techUsed: ["Data Analytics", "React.js", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Business Intelligence"]
  },
  {
    role: "AI / SDE Intern",
    company: "2Care.ai",
    period: "February 2026 — April 2026",
    highlights: [
      "Built AI voice receptionist platform for healthcare clinics, autonomously handling inbound, outbound calling routines and customer schedules",
      "Managed appointment workflows (booking, cancellation, rescheduling) with secure clinician validation and Cliniko EHR API integration",
      "Developed responsive, secure clinic management dashboard using React frontend and Node.js REST backend",
      "Worked on live, HIPAA-compliant healthcare infrastructure serving real patients"
    ],
    techUsed: ["React.js", "Node.js", "AI Voice Agents", "Cliniko API", "REST APIs", "AWS"]
  },
  {
    role: "Software Developer Intern",
    company: "Devopod",
    period: "March 2025 — August 2025",
    highlights: [
      "Developed high-throughput enterprise ERP platform, covering CRM, HRMS, Inventory, and Finance modules",
      "Architected relational PostgreSQL schemas, write-ahead logs, and database indexes for quick retrieval times",
      "Created highly reusable, customizable, and accessible component libraries under strict design requirements",
      "Standardized cross-team API response protocols, minimizing interface mismatch bugs"
    ],
    techUsed: ["React.js", "Node.js", "PostgreSQL", "Enterprise Suite", "Git / GitHub", "UX Optimization"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "2Care.ai Landing Pages",
    category: "UI/UX Design + Frontend Development",
    description: "Designed and developed modern, high-performance healthcare SaaS landing pages focused on patient conversion, doctor trust, and stellar speed scores.",
    highlights: [
      "Responsive layout optimized across multiple viewports",
      "Premium healthcare color harmonies and dark-glass aesthetics",
      "Under 1.5s load speeds using advanced static pre-rendering",
      "Conversion funnels integrated with CRM webhooks"
    ],
    tech: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    links: {
      demo: "https://2care.ai/in",
      caseStudy: "https://2care.ai/eu"
    },
    bgColor: "from-blue-950/40 to-indigo-950/40"
  },
  {
    id: "project-2",
    title: "Whishpr Mobile App",
    category: "Full Stack Mobile Application",
    description: "An anonymous verified messaging platform for university students focused on secure communication, real-time channels, and safe campus interactions.",
    highlights: [
      "Production-grade mobile UX with custom routing and gestures",
      "Real-time reactive chat streams utilizing socket subscriptions",
      "Fully stateful onboarding with secure university domain check",
      "Robust client-side encryption and safety controls"
    ],
    tech: ["Flutter (Dart)", "Firebase Auth", "Firestore DB", "Node.js"],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.whishpr.app"
    },
    bgColor: "from-purple-950/40 to-slate-950/40"
  },
  {
    id: "project-3",
    title: "Referral Dashboard System",
    category: "Full Stack SaaS Platform",
    description: "A business-grade affiliate and multi-level referral tracker enabling partners to monitor earnings, track links, check performance analytics, and access payouts dynamically.",
    highlights: [
      "Sophisticated dashboard analytics with charts and real-time ledger updates",
      "Complex PostgreSQL backend tracking multi-tier referral trees",
      "Full-featured secure partner authentication and dynamic link generators",
      "Fast client-side searching, sorting, and multi-parameter filtering"
    ],
    tech: ["React.js", "Node.js", "PostgreSQL", "Express.js"],
    links: {
      demo: "https://referraldashboard-five.vercel.app/"
    },
    bgColor: "from-cyan-950/40 to-zinc-950/40"
  },
  {
    id: "project-4",
    title: "AI Voice Receptionist",
    category: "Voice Assistant AI Agent",
    description: "Autonomously handles clinic calling, guides patient requests, schedules clinics, and manages medical CRM calendars with natural, responsive voice dialogue.",
    highlights: [
      "Integrates with Cliniko API to safely check slot openings and record bookings",
      "Real-time voice activity detection (VAD), TTS synthesis, and modern STT parsers",
      "Robust state machine preserving patient request context across phone handovers",
      "Autonomous handling of cancellations, rescheduling, and common clinical FAQs"
    ],
    tech: ["React.js", "Node.js", "AI Agents", "Cliniko API", "Twilio Voice"],
    bgColor: "from-indigo-950/40 to-cyan-950/40"
  },
  {
    id: "project-5",
    title: "LLM Insight Extractor",
    category: "RAG Document Intelligence",
    description: "Enterprise RAG document intelligence platform extracting structured diagnostic intelligence and tabular reports from dense, unstructured files.",
    highlights: [
      "Advanced hybrid semantic indexing with dense and sparse embeddings",
      "Context retrieval filtering with top-k vector re-ranking",
      "Flawlessly compiles unformatted raw data into validated JSON schemes",
      "Local developer sandbox powered by Llama 3 models"
    ],
    tech: ["LangChain", "Ollama", "Vector Databases", "Llama 3", "Python"],
    links: {
      github: "https://github.com/Yashwanth1124/llm-project"
    },
    bgColor: "from-emerald-950/40 to-slate-950/40"
  },
  {
    id: "project-6",
    title: "Learning Path Generator",
    category: "Multi-Agent AI Roadmapper",
    description: "Personalized course generator that employs multi-agent cooperative networks to construct deep, customized academic roadmaps for any technical concept.",
    highlights: [
      "Multi-agent task distribution and quality review loops using LangGraph",
      "Matches curriculum items with active YouTube video IDs and Notion page exports",
      "Self-updating milestones that adjust to real-time skill score logs",
      "Gemini API semantic analysis for high-relevance topic structuring"
    ],
    tech: ["LangGraph", "LangChain", "Gemini API", "Python", "React.js"],
    links: {
      github: "https://github.com/Yashwanth1124/Learning-Path-Generator"
    },
    bgColor: "from-amber-950/40 to-zinc-950/40"
  }
];

export const SKILL_GROUPS = [
  {
    name: "AI & GenAI",
    icon: "Sparkles",
    skills: ["LLMs", "Agentic AI", "RAG Systems", "LangChain", "LangGraph", "Prompt Engineering", "Vector Databases"]
  },
  {
    name: "Programming Languages",
    icon: "Code",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "Dart (Flutter)", "Java"]
  },
  {
    name: "Backend & Clouds",
    icon: "Server",
    skills: ["Full stack development", "Node.js", "Express.js", "FastAPI", "PostgreSQL", "Firebase / Firestore", "AWS"]
  },
  {
    name: "Frontend & UI Design",
    icon: "Layout",
    skills: ["Frontend Developer", "UI/UX Designer", "Figma Design", "React.js", "HTML", "CSS", "Tailwind CSS", "Figma", "Responsive Web"]
  }
];

export const ACHIEVEMENTS = [
  {
    title: "98.41 Percentile",
    issuer: "Naukri Campus Young Turks",
    description: "Demonstrated superior technical prowess, programming speed, and engineering aptitude scale.",
    icon: "Award"
  },
  {
    title: "Top 1% globally – TCS CodeVita",
    issuer: "Tata Consultancy Services",
    description: "Round 2 qualifier in a premier global coding contest with over 100,000 international participants.",
    icon: "Code2"
  },
  {
    title: "Salesforce Agentblazer",
    issuer: "Salesforce",
    description: "Recognized as an expert in building AI tools, customer flows, and CRM orchestrations.",
    icon: "Zap"
  },
  {
    title: "AWS Academy Certified Practitioner",
    issuer: "Amazon Web Services",
    description: "Cloud Foundations practitioner, representing complete competence in scalable cloud infrastructures.",
    icon: "Cloud"
  },
  {
    title: "Top 1% Academic Performer / Dean's List",
    issuer: "AIML Engineering College",
    description: "Maintained an exceptional 9.43 cumulative CGPA across 8 rigorous technical semesters.",
    icon: "GraduationCap"
  },
  {
    title: "NASSCOM Generative AI Literacy",
    issuer: "NASSCOM",
    description: "Certified proficiency in enterprise applications, prompt design, and foundation model fine-tuning.",
    icon: "Cpu"
  }
];
