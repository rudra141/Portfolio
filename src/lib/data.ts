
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
  "AI PROJECTS": [
    {
      title: "Water-Well-Predictor",
      description: "An innovative project designed to assist in making informed decisions about water well construction suitability and groundwater quality. .",
      techStack: ["Python", "Machine Learning", "Flask"],
      link: "https://github.com/rudra141/Water-Well-Predictor",
      image: "https://github.com/user-attachments/assets/7a878555-10d5-4a4b-98aa-400a11b04c5b",
      dataAiHint: "Water Quality Predictor"
    },
    {
      title: "AeroAgent",
      description: "AeroAgent is an expert-level agentic AI workflow designed to simulate and optimize airport operations.",
      techStack: ["Agentic AI", "LSTM", "MILP" , "Streamlit"],
      link: "https://github.com/rudra141/AeroAgent",
      image: "https://github.com/user-attachments/assets/8220ba3a-8d4c-4588-b6c2-8fee7fa17b80g",
      dataAiHint: "Agentic AI for Airport Operations"
    },
    {
      title: "SKYGUARD",
      description: "A system that automates lead qualification and follow-up emails, increasing sales team efficiency by 40%.",
      techStack: ["YOLO NAS", "python", "Flask", "WebSocket"],
      link: "https://github.com/rudra141/SkyGuard",
      image: "https://github.com/user-attachments/assets/d04e5595-6eeb-40f9-9a23-259b21b83599",
      dataAiHint: "AI for Drone Detection"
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
    category: "Machine Learning",
    level: 90,
    description: "Developing and deploying models for classification, regression, and clustering tasks.",
    icon: Bot,
  },
  {
    category: "Deep Learning",
    level: 85,
    description: "Building and training neural networks for computer vision (YOLO) and sequential data (LSTM).",
    icon: Bot,
  },
  {
    category: "Generative AI",
    level: 88,
    description: "Building with LLMs, prompt engineering, and utilizing frameworks like Genkit and LangChain.",
    icon: Bot,
  },
  {
    category: "Agentic AI",
    level: 85,
    description: "Designing and implementing autonomous AI agents that can reason, plan, and execute tasks.",
    icon: Bot,
  },
  {
    category: "Automations",
    level: 88,
    description: "Creating agentic workflows and integrating APIs (n8n, Zapier, Make) to streamline business processes.",
    icon: Cog,
  },
  {
    category: "MLOps",
    level: 80,
    description: "CI/CD pipelines, model deployment, monitoring, and infrastructure management for ML systems.",
    icon: Code,
  },
  {
    category: "Cloud Technologies",
    level: 75,
    description: "Deploying and managing applications on platforms like Vercel, Firebase, and AWS.",
    icon: Cloud,
  },
  {
    category: "Web & SaaS Development",
    level: 92,
    description: "Building full-stack, scalable SaaS applications with modern technologies like Next.js, Firebase, and Tailwind CSS.",
    icon: Code,
  },
];
