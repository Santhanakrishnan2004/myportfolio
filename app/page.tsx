import Link from "next/link";
import { site } from "@/content/site";
import { stops } from "@/content/stops";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { education, achievements } from "@/content/education";
import { products } from "@/content/products";
import { featuredArticle } from "@/content/blog";
import { layers } from "@/content/skills";
import { Journey } from "@/components/journey";
import { Matchbox, PortraitLabel } from "@/components/matchbox";
import { CopyButton } from "@/components/copy-button";
import { ChennaiTime } from "@/components/chennai-time";

type StopId = (typeof stops)[number]["id"];

/** A yellow railway name board. */
function Board({ id }: { id: StopId }) {
  const s = stops.find((x) => x.id === id)!;
  return (
    <h2 className="board">
      <span lang="ta">{s.ta}</span>
      <span className="en">{s.en}</span>
    </h2>
  );
}

function Job({ job }: { job: (typeof experience)[number] }) {
  return (
    <article className="job">
      <h3>{job.role}</h3>
      <p className="meta">{job.company}, {job.location}. {job.start} to {job.end === "Present" ? "now" : job.end}.</p>
      <p className="lede">{job.description}</p>
      <ul>{job.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <p className="meta">{job.stack.join(", ")}</p>
    </article>
  );
}

export default function HomePage() {
  const now = experience.filter((j) => j.current);
  const iit = experience.filter((j) => !j.current).reverse();
  const outside = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <>
      <a href="#college" className="skip">Skip to content</a>
      <Journey />
      <main>
        <section id="chennai" data-stop className="start">
          <div>
            <p className="hello"><span lang="ta">வணக்கம்</span>, I&apos;m</p>
            <h1>{site.name}</h1>
            <p className="lede">
              {site.role} in {site.location}. I build production systems that turn complex data into
              measurable, real-world outcomes.
            </p>
            <p className="actions">
              <a className="btn" href="#projects">See my projects</a>
              <Link className="btn line-btn" href={site.resumePage}>View résumé</Link>
            </p>
          </div>
          <PortraitLabel />
        </section>

        <section id="college" data-stop className="stop left">
          <Board id="college" />
          <div className="panel green">
            {education.map((e) => (
              <div key={e.degree}>
                <h3>{e.degree}</h3>
                <p className="meta">{e.institution}, {e.location}. {e.start} to {e.end}.</p>
                <p className="lede">{e.details.join(". ")}.</p>
              </div>
            ))}
            <div className="prizes">
              {achievements.map((a) => {
                const [rank, event] = a.title.split(" — ");
                return (
                  <div key={a.title}>
                    <p className="huge">{rank}</p>
                    <h4>{event}</h4>
                    <p>{a.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="iit-madras" data-stop className="stop right">
          <Board id="iit-madras" />
          <div className="panel cream">{iit.map((j) => <Job key={j.role} job={j} />)}</div>
        </section>

        <section id="today" data-stop className="stop left">
          <Board id="today" />
          <div className="panel red">
            <dl className="figures">
              <div><dd className="huge">90%+</dd><dt>of invoices processed with no human touch</dt></div>
              <div><dd className="huge">&lt;20 s</dd><dt>per invoice, down from ~2 minutes</dt></div>
              <div><dd className="huge">30+</dd><dt>entities extracted, at a 90%+ success rate</dt></div>
            </dl>
            {now.map((j) => <Job key={j.role} job={j} />)}
          </div>
        </section>

        <section id="projects" data-stop className="stop wide">
          <Board id="projects" />
          <ul className="labels">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`}><Matchbox slug={p.slug} year={p.year} /></Link>
                <div>
                  <h3 className="sr">{p.title}</h3>
                  <p>{p.description}</p>
                  <p className="links">
                    {p.demo && <a href={p.demo} {...outside} aria-label={`${p.title} demo`}>Demo</a>}
                    {p.github && <a href={p.github} {...outside} aria-label={`${p.title} code`}>Code</a>}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="tools" data-stop className="stop right">
          <Board id="tools" />
          {products.map((p) => (
            <div className="panel blue" key={p.slug}>
              <p className="huge">{p.name}</p>
              <p className="lede">{p.tagline}</p>
              {p.install && <div className="install"><code>{p.install}</code><CopyButton text={p.install} /></div>}
              {p.description.slice(0, 2).map((d) => <p key={d}>{d}</p>)}
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <p className="actions">
                {p.website && <a className="btn" href={p.website} {...outside}>Open docs and playground</a>}
                {p.url && <a className="btn line-btn" href={p.url} {...outside}>View on PyPI</a>}
              </p>
              <a className="story" href={featuredArticle.url} {...outside}>
                <h3>{featuredArticle.title}</h3>
                <p>{featuredArticle.excerpt}</p>
                <span>Read it on {featuredArticle.publication}</span>
              </a>
            </div>
          ))}
          <div className="panel cream">
            <h3>What I work with</h3>
            <dl className="stack">
              {layers.map((l) => <div key={l.title}><dt>{l.title}</dt><dd>{l.items.join(", ")}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="about" data-stop className="stop left">
          <Board id="about" />
          <div className="panel cream about">
            <p className="lede">
              I build systems that turn messy enterprise data into measurable outcomes:
              document-intelligence pipelines, agentic workflows, and RAG architectures that report
              their own numbers rather than claiming success.
            </p>
            <p>
              At Mindsprint, I build agents and document workflows for enterprise automation. The work
              has contributed to 90%+ of invoices being processed with no human touch, per-invoice
              processing dropping from ~2 minutes to under 20 seconds, and fewer invoice mismatches.
            </p>
            <p>
              Before that, at IIT Madras, I built AI chatbots for internal services and a RAG-based
              hall-booking system that takes requirements through conversation and returns available
              halls in real time.
            </p>
            <p>
              I care about engineering judgment as much as engineering output. The interesting question
              isn&apos;t &quot;can it be built&quot;, it&apos;s &quot;how well does it work, compared to
              what, and how do you know?&quot;
            </p>
            <p>
              Outside of work, I build independent developer tools. simplutils, a Python utility library
              I developed with AI tools to make repetitive tasks easier, is published on PyPI. I&apos;m
              also deepening my cloud AI engineering skills.
            </p>
          </div>
        </section>

        <section id="world" data-stop className="end">
          <Board id="world" />
          <p className="greetings" aria-hidden="true">
            <span lang="ta">வணக்கம்</span> <span>Hello</span> <span>Hallo</span>{" "}
            <span>Bonjour</span> <span>Hola</span> <span lang="ja">こんにちは</span> <span lang="ar">مرحبا</span>
          </p>
          <p className="lede">
            I&apos;m interested in AI engineering, agentic systems, RAG architectures, and backend
            infrastructure. Open to conversations, not just opportunities. The fastest way to reach me is
            email.
          </p>
          <p className="mail"><a href={`mailto:${site.email}`}>{site.email}</a> <CopyButton text={site.email} label="Copy email" /></p>
          <ChennaiTime />
          <p className="links">
            <a href={site.socials.github} {...outside}>GitHub</a>
            <a href={site.socials.linkedin} {...outside}>LinkedIn</a>
            <a href={site.socials.instagram} {...outside}>Instagram</a>
            <Link href={site.resumePage}>Résumé</Link>
          </p>
        </section>
      </main>
    </>
  );
}
