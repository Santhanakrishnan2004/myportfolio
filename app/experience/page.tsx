import type { Metadata } from "next";
import { experience } from "@/content/experience";
import { education, achievements } from "@/content/education";
import { Eyebrow } from "@/components/eyebrow";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience building production AI systems at Mindsprint and IIT Madras.",
};

export default function ExperiencePage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Reveal>
          <Eyebrow>Experience</Eyebrow>
          <h1 className="mt-4 max-w-editorial font-display text-display-lg text-[var(--text)]">
            Where I&apos;ve built
          </h1>
          <p className="mt-6 max-w-editorial text-lg text-[var(--muted)]">
            Production AI systems across enterprise document automation, agentic
            workflows, and RAG architectures.
          </p>
        </Reveal>
      </Section>

      <Section className="border-t border-[var(--border)] pt-0">
        <div className="divide-y divide-[var(--border)]">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.role}`} delay={i * 0.05}>
              <article className="grid gap-8 py-12 lg:grid-cols-[280px_1fr] lg:gap-16">
                <div>
                  <p className="font-mono text-xs text-[var(--premium)]">
                    {job.start} — {job.end}
                  </p>
                  <h2 className="mt-3 font-display text-2xl tracking-tight text-[var(--text)]">
                    {job.role}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {job.company} · {job.location}
                  </p>
                  {job.current && (
                    <span className="mt-3 inline-block rounded-full bg-[var(--accent)]/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--accent)]">
                      Current
                    </span>
                  )}
                </div>

                <div>
                  <p className="mb-4 text-[var(--muted)]">{job.description}</p>
                  <ul className="space-y-2.5">
                    {job.highlights.map((h, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-sm leading-relaxed text-[var(--text)]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <Eyebrow>Education</Eyebrow>
              <h2 className="mt-3 font-display text-display-md text-[var(--text)]">
                Academic background
              </h2>
              <div className="mt-8 space-y-6">
                {education.map((edu) => (
                  <div key={edu.degree}>
                    <h3 className="font-display text-xl text-[var(--text)]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {edu.institution} · {edu.start} — {edu.end}
                    </p>
                    <ul className="mt-3 space-y-1 text-sm text-[var(--muted)]">
                      {edu.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <Eyebrow>Recognition</Eyebrow>
              <h2 className="mt-3 font-display text-display-md text-[var(--text)]">
                Hackathons
              </h2>
              <div className="mt-8 space-y-6">
                {achievements.map((a) => (
                  <div
                    key={a.title}
                    className="border-l-2 border-[var(--accent)] pl-5"
                  >
                    <h3 className="font-medium text-[var(--text)]">{a.title}</h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">{a.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}