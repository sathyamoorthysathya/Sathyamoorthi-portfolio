export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email" | "phone" | "youtube" | "instagram";
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  impact: string[];
  features: string[];
  architecture: string[];
  challenges: { challenge: string; solution: string }[];
  stack: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: "Enterprise AI" | "Generative AI" | "AI Platform" | "Document Intelligence" | "RAG" | "Full Stack";
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  type: "Full-time" | "Contract" | "Freelance" | "Internship";
  summary: string;
  responsibilities: string[];
  achievements: string[];
  stack: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  date: string;
};

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
};
