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
    company: "Mindsprint (a Wipro company)",
    role: "Junior Data Scientist",
    location: "Chennai, India",
    start: "Mar 2026",
    end: "Present",
    current: true,
    description:
      "Building multi-agent AI systems at Mindsprint, across several projects: vendor lookup, invoice extraction and helpdesk management.",
    highlights: [
      "Multi-agent invoice automation: built agents for an invoice-to-pay workflow that now processes 90%+ of invoices with no human touch.",
      "Invoice extraction service: Azure AI Document Intelligence extracts fields and bounding boxes. Together with AI verification, it cut per-invoice processing from ~2 minutes to under 20 seconds.",
      "Vendor lookup: an LLM cross-checks vendor codes and names against master records.",
      "Helpdesk management: built a fully AI-driven system for ticket handling.",
      "Multi-entity document extraction: covers 30+ entities with a 90%+ extraction success rate.",
      "Built OCR pipelines for invoices, receipts and business documents, removing manual data entry from the accounts-payable workflow.",
      "Deployed and scaled the extraction and verification agent on Azure Container Apps; it passed load testing at ~1,000 invoices per entity with zero errors.",
    ],
    stack: [
      "Python",
      "LLMs",
      "Azure AI Document Intelligence",
      "Azure Container Apps",
      "FastAPI",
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