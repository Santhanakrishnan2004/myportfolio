import type { Metadata } from "next";
import { Download } from "lucide-react";
import { site } from "@/content/site";
import { experience } from "@/content/experience";
import { education, achievements } from "@/content/education";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Santhana Krishnan Vasudevan — AI Engineer résumé.",
};

const skills = {
  "Languages": ["Python", "SQL", "JavaScript", "Java"],
  "AI / LLM": [
    "LLMs",
    "Agentic AI",
    "Multi-Agent Orchestration",
    "RAG",
    "Tool Calling",
    "MCP",
    "Prompt Engineering",
    "LangGraph",
    "LangChain",
    "ChromaDB",
  ],
  "Evaluation & Observability": ["LLM Evaluation", "LangSmith (tracing, observability)"],
  "Cloud & AI Services": [
    "Azure AI Document Intelligence",
    "Azure Container Apps",
    "Azure AI Apps",
    "AWS (EC2, S3)",
  ],
  "Backend & Data": [
    "FastAPI",
    "Flask",
    "REST APIs",
    "SSE",
    "SQL Server",
    "MySQL",
    "MongoDB",
    "Power BI",
  ],
  "ML & Web": ["Scikit-learn", "TensorFlow", "React"],
  "Tools": ["Docker", "Git", "GitHub"],
};

export default function ResumePage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-display-md text-[var(--text)]">
              Résumé
            </h1>
            <p className="mt-3 text-[var(--muted)]">
              Also available as a PDF for download.
            </p>
          </div>
          <a
            href={site.resumePdf}
            download
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
          >
            <Download size={16} /> Download PDF
          </a>
        </div>
      </Section>

      <Section className="border-t border-[var(--border)] pt-12">
        {/* Header */}
        <div className="border-b border-[var(--border)] pb-8">
          <h2 className="font-display text-2xl text-[var(--text)]">{site.name}</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {site.email} · {site.phone} · {site.location}
          </p>
        </div>

        {/* Summary */}
        <div className="border-b border-[var(--border)] py-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--premium)]">
            Summary
          </h3>
          <p className="mt-3 max-w-editorial text-[var(--text)] leading-relaxed">
            AI engineer with production experience building document-intelligence
            pipelines, LLM-powered agents, and RAG systems for enterprise
            automation. Built agents and document workflows contributing to a
            90%+ touchless processing rate and cutting per-invoice processing
            from ~2 minutes to under 20 seconds. Skilled in Python, backend API development, agent orchestration,
            and cloud AI services, with a focus on reliable, measurable systems.
          </p>
        </div>

        {/* Experience */}
        <div className="border-b border-[var(--border)] py-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--premium)]">
            Experience
          </h3>
          <div className="mt-4 space-y-8">
            {experience.map((job) => (
              <div key={`${job.company}-${job.role}`}>
                <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                  <p className="font-medium text-[var(--text)]">
                    {job.role} — {job.company}
                  </p>
                  <p className="font-mono text-xs text-[var(--muted)]">
                    {job.start} — {job.end}
                  </p>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {job.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm leading-relaxed text-[var(--text)]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="border-b border-[var(--border)] py-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--premium)]">
            Skills
          </h3>
          <div className="mt-4 space-y-3">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <p className="text-sm font-medium text-[var(--text)]">{group}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {items.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="border-b border-[var(--border)] py-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--premium)]">
            Education
          </h3>
          <div className="mt-4 space-y-4">
            {education.map((edu) => (
              <div key={edu.degree}>
                <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                  <p className="font-medium text-[var(--text)]">{edu.degree}</p>
                  <p className="font-mono text-xs text-[var(--muted)]">
                    {edu.start} — {edu.end}
                  </p>
                </div>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {edu.institution} · {edu.location}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {edu.details.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="py-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--premium)]">
            Recognition
          </h3>
          <div className="mt-4 space-y-3">
            {achievements.map((a) => (
              <div key={a.title}>
                <p className="font-medium text-[var(--text)]">{a.title}</p>
                <p className="mt-0.5 text-sm text-[var(--muted)]">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}