import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, getProject } from "@/content/projects";
import { Eyebrow } from "@/components/eyebrow";
import { Section } from "@/components/section";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <Section className="pt-12 lg:pt-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--accent)]"
        >
          <ArrowLeft size={14} /> All projects
        </Link>
      </Section>

      <Section className="pt-4 lg:pt-8">
        <Eyebrow>{project.category}</Eyebrow>
        <h1 className="mt-4 max-w-editorial font-display text-display-lg text-[var(--text)]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-editorial text-lg text-[var(--muted)]">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              <GithubIcon /> Source
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
            >
              Live demo <ArrowUpRight size={14} />
            </a>
          )}
          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-wider text-[var(--muted)]">
            {project.status}
          </span>
          <span className="font-mono text-xs text-[var(--muted)]">
            {project.year}
          </span>
        </div>
      </Section>

      <Section className="border-t border-[var(--border)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Eyebrow>Stack</Eyebrow>
            <ul className="mt-4 space-y-2">
              {project.stack.map((tech) => (
                <li key={tech} className="text-sm text-[var(--text)]">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>About this project</Eyebrow>
            <p className="mt-4 text-[var(--text)] leading-relaxed">
              {project.longDescription ?? project.description}
            </p>
            {project.highlights && project.highlights.length > 0 && (
              <>
                <h3 className="mt-10 font-display text-xl text-[var(--text)]">
                  Highlights
                </h3>
                <ul className="mt-4 space-y-2">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-[var(--text)]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}