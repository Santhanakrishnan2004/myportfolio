import type { Metadata } from "next";
import { labProjects } from "@/content/lab";
import { Eyebrow } from "@/components/eyebrow";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Technical experiments in agentic AI, RAG evaluation, and AI infrastructure.",
};

function statusStyle(status: string) {
  switch (status) {
    case "live":
      return "border-[var(--accent)] text-[var(--accent)]";
    case "in-progress":
      return "border-[var(--premium)] text-[var(--premium)]";
    default:
      return "border-[var(--border)] text-[var(--muted)]";
  }
}

export default function LabPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Reveal>
          <Eyebrow>Technical lab</Eyebrow>
          <h1 className="mt-4 max-w-editorial font-display text-display-lg text-[var(--text)]">
            Experiments, in public
          </h1>
          <p className="mt-6 max-w-editorial text-lg text-[var(--muted)]">
            Research-shaped work in agentic AI, RAG evaluation, and AI
            infrastructure. Each project reports its own methodology and
            benchmark numbers rather than claiming success. Tables are filled in
            as the work lands.
          </p>
        </Reveal>
      </Section>

      <Section className="border-t border-[var(--border)] pt-0">
        <div className="divide-y divide-[var(--border)]">
          {labProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              <article className="py-16 lg:py-20">
                <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[var(--premium)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-2xl tracking-tight text-[var(--text)]">
                        {project.title}
                      </h2>
                    </div>
                    <p className="mt-4 text-[var(--text)] leading-relaxed">
                      {project.oneLiner}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span
                      className={`mt-6 inline-block rounded-full border px-3 py-1 text-xs uppercase tracking-wider ${statusStyle(
                        project.status,
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <div>
                    <p className="text-[var(--text)] leading-relaxed">
                      {project.description}
                    </p>

                    <h3 className="mt-10 font-display text-lg text-[var(--text)]">
                      Methodology
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {project.methodology.map((m, idx) => (
                        <li
                          key={idx}
                          className="flex gap-3 text-sm leading-relaxed text-[var(--text)]"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>

                    {project.benchmarkColumns && (
                      <div className="mt-10">
                        <h3 className="font-display text-lg text-[var(--text)]">
                          Benchmarks
                        </h3>
                        {project.benchmarkRows &&
                        project.benchmarkRows.length > 0 ? (
                          <div className="mt-4 overflow-x-auto border border-[var(--border)]">
                            <table className="w-full text-sm">
                              <thead className="bg-[var(--surface)]">
                                <tr>
                                  {project.benchmarkColumns.map((col) => (
                                    <th
                                      key={col}
                                      className="px-4 py-2 text-left font-mono text-xs uppercase tracking-wider text-[var(--muted)]"
                                    >
                                      {col}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[var(--border)]">
                                {project.benchmarkRows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className="px-4 py-2 text-[var(--text)]"
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="mt-4 border border-dashed border-[var(--border)] p-8 text-center">
                            <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                              Benchmark table
                            </p>
                            <p className="mt-3 text-sm text-[var(--muted)]">
                              Results will be published here once the harness is
                              complete and has run against the target corpus.
                            </p>
                            <p className="mt-2 text-xs text-[var(--muted)]">
                              Planned columns:{" "}
                              {project.benchmarkColumns.join(" · ")}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}