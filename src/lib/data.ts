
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
      image: "https://placehold.co/1280x720.png",
      dataAiHint: "robot support"
    },
    {
      title: "Agentic Web Scraper",
      description: "An AI agent that autonomously browses websites to collect and structure data based on natural language goals.",
      techStack: ["LangChain", "Puppeteer", "Node.js"],
      link: "#",
      image: "https://placehold.co/1280x720.png",
      dataAiHint: "data web"
    },
    {
      title: "Sales Process Automation",
      description: "A system that automates lead qualification and follow-up emails, increasing sales team efficiency by 40%.",
      techStack: ["Zapier", "HubSpot API", "GPT-4"],
      link: "#",
      image: "https://placehold.co/1280x720.png",
      dataAiHint: "sales chart"
    },
  ],
  "Web & SaaS": [
    {
      title: "DataSpark",
      description: "An AI-powered SaaS that transforms raw datasets into formulas, insights, and visualizations through a conversational interface.",
      techStack: ["Next.js", "Genkit", "Google AI", "Clerk", "Recharts", "Tailwind CSS"],
      link: "https://data-spark.vercel.app/",
      image: "https://github.com/user-attachments/assets/69fbb6ba-ab3b-4a22-97e1-f0860c612730",
      dataAiHint: "data analytics dashboard"
    },
    {
      title: "ReplyRocket",
      description: "Generate smart, context-aware, and tonally perfect replies for any platform — in seconds.",
      techStack: ["Next.js", "Firebase", "Tailwind CSS", "shadcn/ui"],
      link: "https://reply-rocket.vercel.app/",
      image: "https://github.com/user-attachments/assets/35797dfd-5810-4ca7-977c-0bfed30c4e38",
      dataAiHint: "ai message replies"
    },
    {
      title: "Personal Portfolio Website",
      description: "This very website, built to emulate the Netflix experience with AI-powered interactive features.",
      techStack: ["Next.js", "TailwindCSS", "Framer Motion", "Genkit"],
      link: "#",
      image: "https://placehold.co/1280x720.png",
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
