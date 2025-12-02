import { Project, SkillCategory, ExperienceItem, BlogPost } from './types';
import { 
  Database, 
  Brain, 
  TrendingUp, 
  Code2, 
  BarChart3, 
  Cloud,
  Layers,
  Cpu,
  Globe
} from 'lucide-react';

export const HERO_CONTENT = {
  name: "Oliver Hoffmann",
  tagline: "Data Engineer • AI/ML Builder • Quant & Systems Thinker • Entrepreneur in Analytics",
  subtext: "I build systems, automate workflows, design intelligent tools, and explore data-driven ventures.",
  ctaPrimary: "View Portfolio",
  ctaSecondary: "Download CV",
  ctaContact: "Contact Me"
};

export const ABOUT_CONTENT = {
  bio: `I am a Data Engineer and Quantitative Analyst with a passion for building robust, intelligent systems. With an MSc in Business Intelligence from Aarhus University and practical experience at industry leaders like Vestas, I bridge the gap between complex data infrastructure and actionable business strategy.

  My work focuses on the intersection of AI/ML, financial modeling, and software engineering. Whether I'm designing automated compliance classifiers using LLMs, modeling market volatility, or building SaaS tools, I am driven by a love for aesthetics, efficiency, and systems thinking.`,
  education: "MSc Business Intelligence, Aarhus University"
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Data Engineering",
    skills: ["SQL", "Airflow", "ETL", "PostgreSQL", "MS SQL", "Docker", "Linux"]
  },
  {
    title: "Machine Learning & AI",
    skills: ["Python", "Hugging Face", "Transformers", "RAG", "LangChain", "LangGraph", "TensorFlow", "scikit-learn"]
  },
  {
    title: "Quant & Finance",
    skills: ["Monte Carlo", "VaR", "Options", "Volatility Modeling", "Bayesian Networks", "Risk Modeling"]
  },
  {
    title: "Software Engineering",
    skills: ["Python", "TypeScript", "REST APIs", "CI/CD", "Git"]
  },
  {
    title: "BI & Analytics",
    skills: ["Power BI", "DAX", "R Shiny", "Forecasting", "Statistical Analysis"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure", "GCP", "GitHub Actions", "Containerization"]
  }
];

export const PROJECTS: Project[] = [
  // A. Professional
  {
    id: 'p1',
    title: "Compliance Doc Classifier",
    description: "Automated compliance document classification system leveraging NLP and Large Language Models to streamline legal workflows.",
    techStack: ["Python", "LLMs", "LangChain", "Azure"],
    category: "Professional"
  },
  {
    id: 'p2',
    title: "Technician Analytics System",
    description: "A comprehensive analytics platform for Vestas offshore technicians to optimize maintenance schedules and safety.",
    techStack: ["Power BI", "SQL", "Azure Data Factory"],
    category: "Professional"
  },
  // B. AI / Quant
  {
    id: 'q1',
    title: "PPO Trading Agent",
    description: "Reinforcement learning agent utilizing Proximal Policy Optimization for automated trading strategies in simulated markets.",
    techStack: ["Python", "PyTorch", "OpenAI Gym"],
    category: "AI/Quant"
  },
  {
    id: 'q2',
    title: "Quant Proofbook",
    description: "A systemic collection of quantitative proofs and models, digitizing complex financial theories for quick reference and testing.",
    techStack: ["R", "Shiny", "LaTeX"],
    category: "AI/Quant"
  },
  {
    id: 'q3',
    title: "Alfred (Personal AI)",
    description: "A personal AI agent designed to handle scheduling, knowledge retrieval, and workflow automation.",
    techStack: ["LangGraph", "Python", "Local LLMs"],
    category: "AI/Quant"
  },
  // C. Entrepreneurial
  {
    id: 'e1',
    title: "Secure Viewer SaaS",
    description: "A B2B SaaS platform ensuring secure, trackable document viewing for sensitive corporate communications.",
    techStack: ["React", "Node.js", "AWS"],
    category: "Entrepreneurial"
  },
  {
    id: 'e2',
    title: "Sports Marketplace",
    description: "A centralized platform for niche sports equipment trading, connecting buyers and sellers with verified listings.",
    techStack: ["Next.js", "Supabase", "Stripe"],
    category: "Entrepreneurial"
  },
  {
    id: 'e3',
    title: "eBay Sourcing Engine",
    description: "Algorithmic sourcing tool that identifies arbitrage opportunities by analyzing historical price data and seller trends.",
    techStack: ["Python", "Selenium", "Pandas"],
    category: "Entrepreneurial"
  },
  // D. Tools
  {
    id: 't1',
    title: "RAG Book Summarizer",
    description: "Retrieval-Augmented Generation tool that ingests PDFs/EPUBs and provides context-aware summaries and Q&A.",
    techStack: ["Python", "Pinecone", "OpenAI"],
    category: "Tools"
  },
  {
    id: 't2',
    title: "Airfare Prediction Model",
    description: "Time-series forecasting model to predict optimal flight booking windows based on historical pricing data.",
    techStack: ["Python", "Prophet", "Scikit-learn"],
    category: "Tools"
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'job1',
    role: "BI Developer / Student Data Engineer",
    company: "Vestas",
    period: "2022 - Present",
    description: "Developing scalable data pipelines and BI solutions for the global leader in sustainable energy solutions. Focusing on predictive maintenance and operational analytics.",
    highlight: true
  },
  {
    id: 'edu1',
    role: "MSc Business Intelligence",
    company: "Aarhus University",
    period: "2022 - 2024",
    description: "Specialized in Data Science, Advanced Analytics, and Machine Learning application in business contexts.",
    highlight: false
  },
  {
    id: 'job2',
    role: "Business Development",
    company: "WakeUpData",
    period: "2020 - 2022",
    description: "Managed client relationships and technical onboarding for product feed management solutions in the e-commerce sector.",
    highlight: false
  },
  {
    id: 'edu2',
    role: "BSc Financial Management",
    company: "Aarhus University",
    period: "2019 - 2022",
    description: "Foundation in corporate finance, econometrics, and financial modeling.",
    highlight: false
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: "Building 'Alfred': The Architecture of a Personal AI Agent",
    excerpt: "Exploring the move from simple chatbots to agentic workflows using LangGraph and local LLMs.",
    date: "Oct 12, 2023",
    readTime: "8 min read",
    tags: ["AI", "Agents", "LangChain"]
  },
  {
    id: '2',
    title: "Volatility Modeling with Bayesian Networks",
    excerpt: "A deep dive into using probabilistic graphical models to estimate market risk in uncertain environments.",
    date: "Sep 28, 2023",
    readTime: "12 min read",
    tags: ["Quant", "Math", "Finance"]
  },
  {
    id: '3',
    title: "Why Systems Thinking Beats Goal Setting",
    excerpt: "Applying engineering principles to personal productivity and life strategy for long-term compounding.",
    date: "Aug 15, 2023",
    readTime: "6 min read",
    tags: ["Strategy", "Productivity"]
  },
  {
    id: '4',
    title: "The Tech Stack for Solo Founders in 2024",
    excerpt: "My opinionated list of tools for shipping SaaS products quickly without drowning in complexity.",
    date: "Jul 02, 2023",
    readTime: "10 min read",
    tags: ["Entrepreneurship", "SaaS"]
  }
];

export const CONTACT_INFO = {
  email: "hello@oliverhoffmann.dev", // Placeholder
  linkedin: "https://linkedin.com/in/placeholder",
  github: "https://github.com/placeholder"
};

export const SECTION_ICONS = {
  Data: Database,
  AI: Brain,
  Quant: TrendingUp,
  Dev: Code2,
  BI: BarChart3,
  Cloud: Cloud
};