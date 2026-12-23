/** Grouped stack shown on the home page. */
export const layers = [
  {
    title: "AI & Intelligence",
    items: ["LLMs", "Agentic AI", "Multi-Agent Orchestration", "RAG", "Tool Calling", "MCP", "LangGraph", "LangChain"],
  },
  {
    title: "Backend & Systems",
    items: ["Python", "FastAPI", "Flask", "REST APIs", "SSE", "SQL Server", "MySQL", "MongoDB"],
  },
  {
    title: "Cloud & Infrastructure",
    items: ["Azure AI Document Intelligence", "Azure Container Apps", "AWS (EC2, S3)", "Docker", "OCR Pipelines"],
  },
  {
    title: "Evaluation & Observability",
    items: ["LLM Evaluation", "LangSmith tracing", "Load testing"],
  },
  {
    title: "Data & Engineering",
    items: ["ChromaDB", "Scikit-learn", "TensorFlow", "Power BI", "Pandas"],
  },
];

/** Full skills list shown on the résumé page. */
export const resumeSkills: Record<string, string[]> = {
  Languages: ["Python", "SQL", "JavaScript"],
  "AI / LLM": ["LLMs", "Agentic AI", "Multi-Agent Orchestration", "RAG", "Tool Calling", "MCP", "Prompt Engineering", "LangGraph", "LangChain", "ChromaDB"],
  "Evaluation & Observability": ["LLM Evaluation", "LangSmith (tracing, observability)"],
  "Cloud & AI Services": ["Azure AI Document Intelligence", "Azure Container Apps", "Azure AI Apps", "AWS (EC2, S3)"],
  "Backend & Data": ["FastAPI", "Flask", "REST APIs", "SSE", "SQL Server", "MySQL", "MongoDB", "Power BI"],
  "ML & Web": ["Scikit-learn", "TensorFlow", "React"],
  Tools: ["Docker", "Git", "GitHub"],
};
