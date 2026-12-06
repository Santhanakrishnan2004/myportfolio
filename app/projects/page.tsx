import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { Eyebrow } from "@/components/eyebrow";
import { Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI and machine learning projects, backend engineering, and experiments.",
};

const categories = [
  "All",
  "AI & Machine Learning",
  "Backend Engineering",
  "Experiments",
] as const;

export default function ProjectsPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Reveal>
          <Eyebrow>Projects</Eyebrow>
          <h1 className="mt-4 max-w-editorial font-display text-display-lg text-[var(--text)]">
            Work that ships
          </h1>
          <p className="mt-6 max-w-editorial text-lg text-[var(--muted)]">
            Models, systems, and experiments — each with a case study explaining
            what it does, how it works, and what it&apos;s measured against.
          </p>
        </Reveal>
      </Section>

      {categories
        .filter((c) => c !== "All")
        .map((category) => {
          const inCategory = projects.filter((p) => p.category === category);
          if (inCategory.length === 0) return null;
          return (
            <Section
              key={category}
              className="border-t border-[var(--border)] py-16 lg:py-20"
            >
              <Reveal>
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-2xl tracking-tight text-[var(--text)]">
                    {category}
                  </h2>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {String(inCategory.length).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {inCategory.map((project, i) => (
                  <Reveal key={project.slug} delay={i * 0.05}>
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </Section>
          );
        })}
    </>
  );
}