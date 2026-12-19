"use client";

import { motion } from "framer-motion";

const layers = [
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

export function LayerStack() {
  return (
    <div className="space-y-4">
      {layers.map((layer, i) => (
        <motion.div
          key={layer.title}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="border border-[var(--border)] bg-[var(--surface)] p-6 lg:p-8"
          style={{ marginLeft: `${i * 8}px` }}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-[var(--premium)]">0{i + 1}</span>
              <h3 className="font-display text-xl tracking-tight text-[var(--text)]">
                {layer.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 md:max-w-[60%] md:justify-end">
              {layer.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}