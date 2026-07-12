import type {
  BlogPost,
  Certification,
  ExperienceItem,
  Project,
  SkillCategory,
  SocialLink,
  Testimonial,
  TimelineEvent,
} from "@/types";

export const SITE = {
  name: "Sathyamoorthi V",
  shortName: "Sathyamoorthi",
  title: "AI Engineer & Full Stack Developer",
  tagline:
    "I design and ship production-ready AI systems — RAG platforms, agentic workflows, and enterprise full-stack products.",
  location: "Chennai, Tamil Nadu, India",
  email: "sathyamoorthysathya832@gmail.com",
  phone: "+91 9361679602",
  resumeUrl:
    "https://drive.google.com/uc?export=download&id=1EEC7z0QaF_WCcTsNauggHNwtTJ0NNasY",
  githubUsername: "sathyamoorthysathya",
  githubUrl: "https://github.com/sathyamoorthysathya",
  linkedinUrl: "https://www.linkedin.com/in/sathyamoorthi-v-084539277",
  yearsExperience: 1.5,
  projectsShipped: 12,
  profileImage: "/images/profile.png",
  heroImage: "/images/profile.png",
  url: "https://sathyamoorthy.github.io",
  keywords: [
    "AI Engineer",
    "Full Stack Developer",
    "LLM Engineer",
    "RAG",
    "Generative AI",
    "FastAPI",
    "React",
    "Next.js",
  ],
} as const;

export const HERO_ROLES = [
  "AI Engineer",
  "Full Stack Developer",
  "Generative AI Engineer",
  "LLM Engineer",
  "Enterprise AI Developer",
] as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Contact" },
] as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: SITE.githubUrl,
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: SITE.linkedinUrl,
    icon: "linkedin",
  },
  {
    label: "Email",
    href: `mailto:${SITE.email}`,
    icon: "email",
  },
  {
    label: "Phone",
    href: `tel:${SITE.phone.replace(/\s/g, "")}`,
    icon: "phone",
  },
];

export const ABOUT = {
  intro:
    "I'm an AI Engineer and Full Stack Developer with 1.5 years of hands-on experience building production AI systems — from RAG pipelines and multi-agent workflows to enterprise web platforms. I care less about demos and more about systems that survive real users, real documents, and real latency budgets.",
  objective:
    "Build reliable, observable, and scalable AI products that turn unstructured enterprise knowledge into actionable intelligence.",
  mission:
    "Ship AI that engineers and business teams can trust — grounded answers, measurable evaluation, and clean APIs.",
  vision:
    "Become a specialist in enterprise agentic systems: retrieval, tool-use, evaluation, and human-in-the-loop workflows.",
  strengths: [
    "Production RAG & retrieval systems",
    "LLM integration with tool calling & structured outputs",
    "FastAPI backends with clean service boundaries",
    "React / Next.js interfaces for AI products",
    "Evaluation mindset for AI quality & latency",
  ],
  education: {
    degree: "Bachelor of Engineering (CSE)",
    institution: "Anna University",
    period: "2019 – 2023",
    score: "82%",
  },
  languages: ["English", "Tamil"],
  interests: ["Coding", "Teaching", "Traveling", "Music"],
};

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2019",
    title: "Started B.E. Computer Science",
    description:
      "Built foundations in algorithms, databases, and software engineering at Anna University.",
  },
  {
    year: "2022",
    title: "Academic AI & CV projects",
    description:
      "Shipped personal assistant and number-plate detection systems using Python, OpenCV, and SQL.",
  },
  {
    year: "2023",
    title: "Graduated & entered industry",
    description:
      "Moved from academic projects into professional full-stack and AI engineering work.",
  },
  {
    year: "2024–2025",
    title: "Enterprise AI platforms",
    description:
      "Designed RAG systems, document intelligence pipelines, and LLM-powered compliance workflows.",
  },
  {
    year: "2026",
    title: "Agentic AI & evaluation focus",
    description:
      "Deepening multi-agent systems, MCP tooling, GraphRAG, and production AI evaluation.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Angular", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["FastAPI", "Flask", "Django", "Node.js", "REST APIs"],
  },
  {
    title: "AI & LLMs",
    skills: [
      "Generative AI",
      "Large Language Models",
      "Prompt Engineering",
      "Context Engineering",
      "LLM Integration",
      "Function Calling",
      "Structured Outputs",
      "Tool Calling",
    ],
  },
  {
    title: "Agents & Retrieval",
    skills: [
      "AI Agents",
      "Multi-Agent Systems",
      "Agentic AI",
      "MCP",
      "RAG",
      "GraphRAG",
      "Vector-less RAG",
      "PageIndex AI",
      "Knowledge Retrieval",
      "Semantic Search",
      "Hybrid Search",
      "Embeddings",
      "Document Intelligence",
    ],
  },
  {
    title: "Testing & Quality",
    skills: [
      "API Testing",
      "AI Evaluation",
      "RAG Evaluation",
      "Performance Testing",
      "Integration Testing",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: ["Docker", "AWS", "Amazon S3", "Git", "GitHub", "Vercel"],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "enterprise-ai-tax-compliance",
    title: "Enterprise AI Platform for Tax & Compliance",
    tagline: "Enterprise AI · Tax Notice Analysis · GraphRAG · Multi-Agent Systems",
    problem:
      "Tax and compliance teams handle high volumes of notices, filings, and unstructured documents with slow manual review and limited auditability.",
    solution:
      "Designed and developed an Enterprise AI Platform for Tax & Compliance using Generative AI, Large Language Models (LLMs), GraphRAG, AI Agents, Multi-Agent Systems, and Intelligent Document Processing.",
    impact: [
      "Accelerated tax notice analysis with AI-assisted document understanding",
      "Improved knowledge retrieval accuracy through GraphRAG and agent workflows",
      "Enabled scalable, auditable compliance operations across structured and unstructured data",
    ],
    features: [
      "Enterprise AI Platform",
      "Tax Notice Analysis",
      "Intelligent Document Processing",
      "GraphRAG",
      "AI Agents",
      "Multi-Agent Systems",
      "Knowledge Retrieval",
      "LLM Integration",
      "Prompt Engineering",
      "FastAPI Backend",
      "React Frontend",
      "PostgreSQL",
      "Neo4j",
      "Docker",
      "AWS S3",
    ],
    architecture: [
      "React.js frontend for analyst workflows and case review",
      "FastAPI backend for LLM orchestration and agent coordination",
      "PostgreSQL for transactional case and document metadata",
      "Neo4j graph store powering GraphRAG knowledge retrieval",
      "Multi-agent pipelines for tax notice analysis and document processing",
      "AWS S3 for document storage with Dockerized deployment",
    ],
    challenges: [
      {
        challenge: "Complex tax notices require multi-step reasoning across documents",
        solution:
          "Used multi-agent systems with GraphRAG to retrieve related entities and ground LLM answers.",
      },
      {
        challenge: "Compliance workflows need explainable, production-ready AI",
        solution:
          "Combined Intelligent Document Processing, prompt engineering, and structured retrieval with FastAPI + React delivery.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "React.js",
      "PostgreSQL",
      "Neo4j",
      "RAG",
      "GraphRAG",
      "LLMs",
      "AI Agents",
      "Docker",
      "AWS",
    ],
    image: "/images/project-tax-compliance.png",
    demoUrl: "#contact",
    githubUrl: SITE.githubUrl,
    featured: true,
    category: "Enterprise AI",
  },
  {
    slug: "document-intelligence-platform",
    title: "Enterprise AI Document Intelligence Platform",
    tagline: "Vector-less RAG · PageIndex AI · Document Chat · Summarization",
    problem:
      "Enterprises need reliable Q&A and summaries across PDF, DOCX, Excel, TXT, and business documents without brittle vector-only retrieval pipelines.",
    solution:
      "Developed an Enterprise AI Document Intelligence Platform that enables users to upload PDF, DOCX, Excel, TXT, and business documents, ask natural language questions, and generate AI-powered answers and document summaries. Designed and implemented a Vector-less RAG architecture using PageIndex AI for page-level contextual retrieval without relying on traditional vector databases. Integrated Large Language Models (LLMs) to deliver intelligent document understanding, contextual question answering, knowledge retrieval, and automated document summarization.",
    impact: [
      "Enabled natural-language Q&A and summaries across mixed business document formats",
      "Reduced dependency on vector databases with PageIndex-based Vector-less RAG",
      "Improved document understanding with OCR, metadata extraction, and contextual retrieval",
    ],
    features: [
      "Document Upload",
      "PDF Processing",
      "OCR",
      "Metadata Extraction",
      "PageIndex AI",
      "Vector-less RAG",
      "Intelligent Retrieval",
      "LLM Integration",
      "AI-powered Document Chat",
      "Contextual Question Answering",
      "Document Summary",
      "Knowledge Retrieval",
      "FastAPI",
      "PostgreSQL",
      "React.js",
      "Docker",
    ],
    architecture: [
      "React.js workspace for upload, chat, and summary workflows",
      "FastAPI REST APIs for ingestion, retrieval, and LLM orchestration",
      "PageIndex AI for page-level contextual retrieval (Vector-less RAG)",
      "OCR + metadata extraction for document intelligence",
      "PostgreSQL for document metadata and conversation state",
      "AWS S3 storage with Dockerized services",
    ],
    challenges: [
      {
        challenge: "Traditional vector indexes add operational overhead for changing document sets",
        solution:
          "Implemented Vector-less RAG with PageIndex AI for page-level contextual retrieval.",
      },
      {
        challenge: "Users need both deep answers and concise document summaries",
        solution:
          "Separated contextual Q&A and summarization flows on a shared FastAPI + LLM pipeline.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "React.js",
      "PostgreSQL",
      "PageIndex AI",
      "RAG",
      "Vector-less RAG",
      "Large Language Models",
      "REST APIs",
      "Docker",
      "AWS S3",
    ],
    image: "/images/project-document-intelligence.png",
    demoUrl: "#contact",
    githubUrl: SITE.githubUrl,
    featured: true,
    category: "Generative AI",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Enterprise AI Product Engineering",
    role: "AI Engineer / Full Stack Developer",
    period: "2025 – Present",
    location: "Chennai, India",
    type: "Full-time",
    summary:
      "Building production AI systems across retrieval, LLM orchestration, and full-stack delivery for enterprise workflows.",
    responsibilities: [
      "Design RAG and document intelligence pipelines with FastAPI backends",
      "Integrate LLMs with tool calling, structured outputs, and evaluation loops",
      "Ship React / Next.js interfaces for analysts and operators",
      "Collaborate on architecture, testing strategy, and deployment readiness",
    ],
    achievements: [
      "Delivered end-to-end AI platforms for tax/compliance and document Q&A",
      "Introduced citation grounding and evaluation checks to reduce hallucinations",
      "Improved developer velocity with reusable API and UI patterns",
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "AWS",
      "LLMs",
      "RAG",
    ],
  },
  {
    company: "Independent / Self-Directed Engineering",
    role: "Full Stack & AI Builder",
    period: "2023 – 2024",
    location: "Chennai, India",
    type: "Freelance",
    summary:
      "Shipped multiple Python and web products while transitioning into AI engineering — from Django apps to LLM prototypes.",
    responsibilities: [
      "Built CRUD platforms, dashboards, and API-backed web apps",
      "Explored LLM integrations, prompt patterns, and retrieval prototypes",
      "Practiced Git workflows, testing, and clean project structure",
    ],
    achievements: [
      "Completed 10+ personal and client-facing projects",
      "Grew from web development foundations into AI systems engineering",
    ],
    stack: ["Python", "Django", "Flask", "SQL", "JavaScript", "React", "Git"],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Generative AI & LLM Applications",
    issuer: "Professional Development",
    year: "2025",
  },
  {
    title: "Python Full Stack Development",
    issuer: "Professional Development",
    year: "2024",
  },
  {
    title: "Cloud & API Fundamentals (AWS / REST)",
    issuer: "Professional Development",
    year: "2024",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "production-rag-checklist",
    title: "A Production RAG Checklist for Enterprise Teams",
    excerpt:
      "What separates a demo chatbot from a retrieval system that survives audits, latency budgets, and messy documents.",
    tags: ["RAG", "LLMs", "Evaluation"],
    readTime: "7 min",
    date: "2026-03-12",
  },
  {
    slug: "graphrag-when-it-helps",
    title: "When GraphRAG Actually Helps (And When It Doesn't)",
    excerpt:
      "A practical take on entity graphs, multi-hop questions, and the operational cost of richer retrieval.",
    tags: ["GraphRAG", "Knowledge Retrieval"],
    readTime: "6 min",
    date: "2026-02-04",
  },
  {
    slug: "building-reliable-ai-agents",
    title: "Building Reliable AI Agents with Tools and Guardrails",
    excerpt:
      "Tool calling, MCP-style interfaces, and evaluation loops that keep agentic workflows from going off the rails.",
    tags: ["AI Agents", "MCP", "Tool Calling"],
    readTime: "8 min",
    date: "2026-01-18",
  },
  {
    slug: "vectorless-rag-pageindex",
    title: "Vector-less RAG and PageIndex Thinking",
    excerpt:
      "Why structure-aware retrieval can beat brittle embedding pipelines for hierarchical enterprise documents.",
    tags: ["Vector-less RAG", "PageIndex AI", "Document Intelligence"],
    readTime: "5 min",
    date: "2025-12-09",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Product Lead",
    role: "Engineering Collaborator",
    company: "Enterprise AI Initiative",
    quote:
      "Sathyamoorthi ships with an engineer’s discipline — clear APIs, grounded LLM answers, and interfaces stakeholders can actually use.",
  },
  {
    name: "Tech Mentor",
    role: "Senior Engineer",
    company: "Peer Network",
    quote:
      "He learns fast and thinks in systems. The jump from full-stack foundations into production RAG work has been impressive.",
  },
  {
    name: "Project Stakeholder",
    role: "Operations Reviewer",
    company: "Compliance Workflow Pilot",
    quote:
      "The platform didn’t feel like a chatbot experiment. Source citations and review flows made the AI trustworthy enough to pilot.",
  },
];

/** Knowledge base used by the on-site AI assistant */
export const AI_KNOWLEDGE = {
  identity: `${SITE.name} is an ${SITE.title} based in ${SITE.location} with ${SITE.yearsExperience} years of experience building production AI systems and full-stack products.`,
  strengths: ABOUT.strengths,
  stackSummary:
    "Core stack: Python, FastAPI, React, TypeScript, Next.js, PostgreSQL, AWS, Docker, LLMs, RAG, agents, evaluation.",
  projects: PROJECTS.map((p) => ({
    title: p.title,
    summary: p.solution,
    stack: p.stack,
  })),
  contact: {
    email: SITE.email,
    phone: SITE.phone,
    linkedin: SITE.linkedinUrl,
    github: SITE.githubUrl,
    resume: SITE.resumeUrl,
  },
  faq: [
    {
      q: "How many years of experience do you have?",
      a: `I have ${SITE.yearsExperience} years of professional experience building AI and full-stack systems.`,
    },
    {
      q: "What kind of roles are you targeting?",
      a: "AI Engineer, LLM / RAG Engineer, Full Stack Developer roles focused on production Generative AI systems.",
    },
    {
      q: "Where are you based?",
      a: `I'm based in ${SITE.location} and open to remote or hybrid opportunities.`,
    },
  ],
};
