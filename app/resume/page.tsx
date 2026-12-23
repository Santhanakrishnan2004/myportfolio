import type { Metadata } from "next";
import { site } from "@/content/site";
import { experience } from "@/content/experience";
import { education, achievements } from "@/content/education";
import { resumeSkills } from "@/content/skills";
import { InnerHeader } from "@/components/inner-header";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Santhana Krishnan Vasudevan — AI Engineer résumé.",
};

export default function ResumePage() {
  return (
    <>
      <InnerHeader />
      <main className="sheet">
        <div className="resume-top">
          <h1>Résumé</h1>
          <p className="lede">
            {site.name}<br />
            {site.email}, {site.phone}, {site.location}
          </p>
          <p className="actions">
            <a className="btn" href={site.resumePdf} download>Download PDF</a>
          </p>
        </div>
        <div className="resume">
          <h2>Summary</h2>
          <div>
            <p>
              AI engineer with production experience building document-intelligence pipelines,
              LLM-powered agents, and RAG systems for enterprise automation. Built agents and document
              workflows contributing to a 90%+ touchless processing rate and cutting per-invoice
              processing from ~2 minutes to under 20 seconds. Skilled in Python, backend API
              development, agent orchestration, and cloud AI services, with a focus on reliable,
              measurable systems.
            </p>
          </div>
          <h2>Experience</h2>
          <div>
            {experience.map((job) => (
              <article key={job.role}>
                <h3>{job.role}, {job.company}</h3>
                <p className="meta">{job.start} to {job.end}</p>
                <ul>{job.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              </article>
            ))}
          </div>
          <h2>Skills</h2>
          <div>
            {Object.entries(resumeSkills).map(([group, items]) => (
              <p key={group}><strong>{group}</strong><br />{items.join(", ")}</p>
            ))}
          </div>
          <h2>Education</h2>
          <div>
            {education.map((e) => (
              <article key={e.degree}>
                <h3>{e.degree}</h3>
                <p className="meta">{e.start} to {e.end}</p>
                <p>{e.institution}, {e.location}. {e.details.join(". ")}.</p>
              </article>
            ))}
          </div>
          <h2>Recognition</h2>
          <div>
            {achievements.map((a) => <p key={a.title}><strong>{a.title}</strong><br />{a.detail}</p>)}
          </div>
        </div>
      </main>
    </>
  );
}
