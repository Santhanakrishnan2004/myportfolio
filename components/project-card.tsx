import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  archived: "Archived",
  planned: "Planned",
  "in-progress": "In progress",
};

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg md:p-7">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-[var(--premium)]">
            {project.category}
          </p>
          <h3 className="mt-2 font-display text-2xl tracking-tight text-[var(--text)]">
            {project.title}
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
          {statusLabel[project.status]}
        </span>
      </div>

      <p className="mb-6 flex-grow text-sm leading-relaxed text-[var(--muted)]">
        {project.description}
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-[var(--bg)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 border-t border-[var(--border)] pt-4 text-sm">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-[var(--accent)]"
        >
          Case study <ArrowUpRight size={14} />
        </Link>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--text)]"
          >
            <GithubIcon /> Code
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--text)]"
          >
            Demo <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}