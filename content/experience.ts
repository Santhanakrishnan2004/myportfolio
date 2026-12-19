export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  description: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: "Mindsprint",
    role: "Junior Data Scientist",
    location: "Chennai, India",
    start: "Mar 2026",
    end: "Present",
    current: true,
    description:
      "Building production AI systems for enterprise document automation and agentic workflows.",
    highlights: [
      "Built agents for an enterprise invoice-to-pay workflow that reached a 90%+ touchless processing rate.",
      "Designed document extraction and verification workflows that cut per-invoice processing from ~2 minutes to under 20 seconds.",
      "Built a vendor-matching workflow, reducing invoice mismatches from 40–50 per week to 1–3 per week.",
      "Created a helpdesk email workflow that categorizes messages and prepares response drafts for human approval.",
      "Developed document extraction for 30+ entity types with a 90%+ success rate.",
      "Built document-processing pipelines that reduced manual data entry across invoice and business workflows.",
      "Deployed enterprise AI applications to cloud environments and integrated backend APIs.",
    ],
    stack: [
      "Document AI",
      "LLM applications",
      "Cloud deployment",
      "API integration",
      "OCR",
    ],
  },
  {
    company: "IIT Madras (ICSR)",
    role: "Junior Data Analyst",
    location: "Chennai, India",
    start: "Aug 2025",
    end: "Mar 2026",
    description:
      "Built AI chatbots and RAG systems for IITM internal services and faculty discovery.",
    highlights: [
      "Developed AI chatbots for IITM internal sites, including a faculty FAQ chatbot covering ICSR services and projects, and a faculty search system.",
      "Built a hall-booking RAG system that takes requirements through conversation, queries a backend API, and returns available halls in real time.",
      "Built and deployed FastAPI services powering chatbot interactions and backend data access.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "LangChain", "React.js", "SQL Server"],
  },
  {
    company: "IIT Madras (ICSR)",
    role: "Data Science Intern",
    location: "Chennai, India",
    start: "May 2025",
    end: "Jul 2025",
    description:
      "Engineered a RAG-based QA system for internal knowledge retrieval across datasets and web sources.",
    highlights: [
      "Engineered a RAG-based QA system with LangChain, ChromaDB, and Gemini, improving knowledge retrieval efficiency by 60% across internal datasets and web sources.",
    ],
    stack: ["LangChain", "ChromaDB", "Gemini", "Power BI", "Python", "SQL Server", "Flask"],
  },
];