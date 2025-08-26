
import { Bot, LineChart, Code, Database, Cloud, Cog } from 'lucide-react';

export const profiles = [
  {
    name: 'Recruiter',
    image: 'https://placehold.co/160x160/0ea5e9/e0f2fe.png',
    dataAiHint: 'blue furry monster'
  },
  {
    name: 'Developer',
    image: 'https://placehold.co/160x160/64748b/e2e8f0.png',
    dataAiHint: 'grey furry monster'
  },
  {
    name: 'Stalker',
    image: 'https://placehold.co/160x160/dc2626/fecaca.png',
    dataAiHint: 'red furry monster'
  },
  {
    name: 'Adventurer',
    image: 'https://placehold.co/160x160/f59e0b/fef3c7.png',
    dataAiHint: 'yellow furry monster'
  }
];

export const projects = {
  "AI & Automations": [
    {
      title: "AI-Powered Customer Support",
      description: "An automated support system that resolves customer queries using a custom-trained language model.",
      techStack: ["Python", "TensorFlow", "FastAPI"],
      link: "#",
      image: "https://placehold.co/400x600.png",
      dataAiHint: "robot support"
    },
    {
      title: "Agentic Web Scraper",
      description: "An AI agent that autonomously browses websites to collect and structure data based on natural language goals.",
      techStack: ["LangChain", "Puppeteer", "Node.js"],
      link: "#",
      image: "https://placehold.co/400x600.png",
      dataAiHint: "data web"
    },
    {
      title: "Sales Process Automation",
      description: "A system that automates lead qualification and follow-up emails, increasing sales team efficiency by 40%.",
      techStack: ["Zapier", "HubSpot API", "GPT-4"],
      link: "#",
      image: "https://placehold.co/400x600.png",
      dataAiHint: "sales chart"
    },
  ],
  "Data Analytics": [
    {
      title: "E-commerce Sales Dashboard",
      description: "A real-time dashboard visualizing sales trends, customer behavior, and inventory levels for an online store.",
      techStack: ["SQL", "Tableau", "Python"],
      link: "#",
      image: "https://placehold.co/400x600.png",
      dataAiHint: "analytics dashboard"
    },
    {
      title: "Customer Churn Prediction",
      description: "A machine learning model that predicts customer churn with 92% accuracy, enabling proactive retention campaigns.",
      techStack: ["Scikit-learn", "Pandas", "Jupyter"],
      link: "#",
      image: "https://placehold.co/400x600.png",
      dataAiHint: "prediction model"
    },
  ],
  "Web & SaaS": [
    {
      title: "Project Management SaaS",
      description: "A multi-tenant SaaS platform for team collaboration, featuring task management, timelines, and reporting.",
      techStack: ["React", "Node.js", "PostgreSQL", "Docker"],
      link: "#",
      image: "https://placehold.co/400x600.png",
      dataAiHint: "software interface"
    },
    {
      title: "Personal Portfolio Website",
      description: "This very website, built to emulate the Netflix experience with AI-powered interactive features.",
      techStack: ["Next.js", "TailwindCSS", "Framer Motion", "Genkit"],
      link: "#",
      image: "https://placehold.co/400x600.png",
      dataAiHint: "code screen"
    },
  ],
};

export const skills = [
  {
    category: "Python",
    level: 95,
    description: "Data analysis, machine learning, and web scraping with Pandas, NumPy, Scikit-learn, and FastAPI.",
    icon: Code,
  },
  {
    category: "SQL",
    level: 90,
    description: "Complex querying, database design, and performance optimization in PostgreSQL and MySQL.",
    icon: Database,
  },
  {
    category: "AI",
    level: 85,
    description: "Building with LLMs, prompt engineering, and utilizing frameworks like LangChain and Genkit.",
    icon: Bot,
  },
  {
    category: "Automations",
    level: 88,
    description: "Creating agentic workflows and integrating APIs (Zapier, HubSpot) to streamline business processes.",
    icon: Cog,
  },
  {
    category: "Web Development",
    level: 80,
    description: "Full-stack development with Next.js/React, Node.js, and modern CSS frameworks like Tailwind.",
    icon: Code,
  },
  {
    category: "Cloud Technologies",
    level: 75,
    description: "Deploying and managing applications on platforms like Vercel, Firebase, and AWS.",
    icon: Cloud,
  },
];
