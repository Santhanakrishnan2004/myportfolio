"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { education, achievements } from "@/content/education";
import { products } from "@/content/products";
import { featuredArticle } from "@/content/blog";
import { labProjects } from "@/content/lab";
import { Eyebrow } from "@/components/eyebrow";
import { Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { LayerStack } from "@/components/layer-stack";
import { Reveal } from "@/components/reveal";
import { SplitText } from "@/components/split-text";
import { Magnetic } from "@/components/magnetic";
import { Marquee } from "@/components/marquee";

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const featured = projects.filter((p) => p.featured);
  const additionalProjects = projects.filter((p) => !p.featured).slice(0, 4);
  const impactMetrics = [
    {
      value: "90%+",
      label: "touchless invoice processing",
      context: "Enterprise invoice automation",
    },
    {
      value: "<20s",
      label: "per invoice, down from ~2 minutes",
      context: "AI extraction and verification",
    },
    {
      value: "30+",
      label: "entities extracted",
      context: "90%+ success rate",
    },
  ];
  const marqueeItems = [
    "LLMs",
    "Agentic AI",
    "LangGraph",
    "FastAPI",
    "Cloud AI",
    "RAG",
    "Python",
    "ChromaDB",
    "Docker",
    "Multi-Agent",
  ];

  return (
    <>
      {/* HERO */}
      <section
        ref={heroRef}
        className="hero-stage relative isolate flex min-h-[calc(100svh-72px)] items-center overflow-hidden border-b border-[var(--border)]"
      >
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="relative mx-auto grid w-full max-w-content items-center gap-12 px-6 pb-24 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8 lg:py-20"
        >
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              </span>
              <Eyebrow>AI Engineer · Chennai, India</Eyebrow>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-3xl font-display text-[clamp(3.75rem,8vw,6.5rem)] leading-[0.86] tracking-[-0.065em] text-[var(--text)]"
            >
              <span className="block">Santhana</span>
              <span className="block">Krishnan</span>
              <span className="block text-[var(--accent)]">Vasudevan</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8 max-w-xl"
            >
              <p className="text-base leading-relaxed text-[var(--text)] md:text-lg">
                I’m an AI engineer building production systems that turn
                complex data into measurable, real-world outcomes.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                Currently at Mindsprint, working across document intelligence,
                agentic workflows, and RAG architectures.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-transform hover:scale-[1.03]"
                  >
                    Explore projects <ArrowRight size={16} />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--premium)] hover:text-[var(--premium)]"
                  >
                    View résumé
                  </Link>
                </Magnetic>
              </div>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="hero-visual relative mx-auto aspect-square w-full max-w-[500px] overflow-hidden rounded-[2rem] border border-[var(--border)]"
            aria-label="Portrait and production AI system performance highlight"
          >
            <div className="hero-photo-backdrop absolute inset-[8%_15%_12%_15%] rotate-[-5deg] rounded-[2rem] bg-[var(--accent)]" aria-hidden="true" />
            <div className="absolute inset-[7%_16%_13%_14%] rotate-[3deg] overflow-hidden rounded-[2rem] border-[6px] border-[var(--surface)] shadow-2xl">
              <Image
                src="/profile1.jpeg"
                alt="Santhana smiling and giving a thumbs-up"
                fill
                priority
                sizes="(max-width: 1024px) 85vw, 40vw"
                className="object-cover object-[center_28%]"
              />
            </div>
            <span className="absolute right-[7%] top-[13%] z-10 grid h-20 w-20 rotate-[9deg] place-items-center rounded-full border-4 border-[var(--surface)] bg-[var(--accent)] px-2 text-center font-mono text-[9px] font-bold uppercase leading-tight tracking-wide text-[var(--accent-foreground)] shadow-lg sm:h-24 sm:w-24 sm:text-[10px]">
              AI, but make it useful
            </span>
            <span className="absolute left-[8%] top-[18%] z-10 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text)] shadow-md">
              Builder mode: on
            </span>
            <div className="absolute left-6 top-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] sm:left-8 sm:top-8">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Chennai · India
            </div>
            <div className="hero-metric absolute bottom-5 left-5 right-5 rounded-2xl border border-[var(--border)] p-5 sm:bottom-8 sm:left-8 sm:right-8 sm:p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                Enterprise invoice automation
              </p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-5xl leading-none tracking-tight text-[var(--text)] sm:text-6xl">
                    90<span className="text-[var(--accent)]">%+</span>
                  </p>
                  <p className="mt-2 text-xs text-[var(--muted)]">
                    touchless processing rate
                  </p>
                </div>
                <span className="mb-1 rounded-full border border-[var(--premium)]/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[var(--premium)]">
                  In production
                </span>
              </div>
            </div>
          </motion.aside>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-[var(--muted)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={14} />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* MARQUEE */}
      <Marquee items={marqueeItems} speed={40} />

      {/* IMPACT */}
      <Section className="py-12 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
          {impactMetrics.map((metric, i) => (
            <Reveal key={metric.value} delay={i * 0.06}>
              <div className="border-l-2 border-[var(--accent)] pl-5">
                <p className="font-display text-4xl tracking-tight text-[var(--text)] md:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-medium text-[var(--text)]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {metric.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* SELECTED WORK */}
      <Section>
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <h2 className="mt-3 font-display text-display-md text-[var(--text)]">
                <SplitText text="Systems, not screenshots" />
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm text-[var(--accent)]"
            >
              All projects
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {additionalProjects.length > 0 && (
          <div className="mt-16">
            <Reveal>
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-4">
                <h3 className="font-display text-2xl tracking-tight text-[var(--text)]">
                  More work
                </h3>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {String(additionalProjects.length).padStart(2, "0")} projects
                </span>
              </div>
            </Reveal>
            <div className="divide-y divide-[var(--border)]">
              {additionalProjects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.04}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid gap-3 py-5 transition-colors sm:grid-cols-[80px_1fr_auto] sm:items-center sm:gap-6"
                  >
                    <span className="font-mono text-xs text-[var(--premium)]">
                      {project.year}
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                        {project.category}
                      </p>
                      <h4 className="mt-1 font-display text-xl text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                        {project.title}
                      </h4>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="hidden text-[var(--muted)] transition-colors group-hover:text-[var(--accent)] sm:block"
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* EXPERIENCE */}
      <Section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Experience</Eyebrow>
              <h2 className="mt-3 font-display text-display-lg text-[var(--text)]">
                Built in the real world
              </h2>
            </div>
            <Link
              href="/experience"
              className="group inline-flex items-center gap-2 text-sm text-[var(--accent)]"
            >
              Full experience
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.role}`} delay={i * 0.06}>
              <article className="grid gap-5 py-7 md:grid-cols-[220px_1fr] md:gap-10">
                <div>
                  <p className="font-mono text-xs text-[var(--premium)]">
                    {job.start} — {job.end}
                  </p>
                  <h3 className="mt-2 font-display text-xl text-[var(--text)]">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {job.company} · {job.location}
                  </p>
                </div>
                <div>
                  <p className="text-sm leading-relaxed text-[var(--text)]">
                    {job.highlights[0]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.stack.slice(0, 5).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* STACK */}
      <Section>
        <Reveal>
          <Eyebrow>Stack</Eyebrow>
          <h2 className="mt-3 max-w-editorial font-display text-display-lg text-[var(--text)]">
            Tools for systems that ship
          </h2>
          <p className="mt-5 max-w-editorial text-[var(--muted)]">
            From retrieval and orchestration to backend APIs and cloud
            infrastructure, these are the tools I use to take ideas into
            production.
          </p>
        </Reveal>
        <div className="mt-10">
          <LayerStack />
        </div>
      </Section>

      {/* PRODUCTS + LAB — editorial spread */}
      <Section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <Reveal>
          <Eyebrow>Building</Eyebrow>
          <h2 className="mt-3 font-display text-display-lg text-[var(--text)]">
            <SplitText text="Products and experiments" />
          </h2>
        </Reveal>

        <div className="mt-16 divide-y divide-[var(--border)]">
          {products.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.05}>
              <Link
                href={product.website ?? product.url ?? "/products"}
                target={product.website || product.url ? "_blank" : undefined}
                rel={product.website || product.url ? "noopener noreferrer" : undefined}
                className="group grid gap-8 py-12 transition-colors lg:grid-cols-[100px_1fr_1.6fr] lg:gap-16 lg:py-16"
              >
                <span className="font-display text-6xl text-[var(--border)] transition-colors group-hover:text-[var(--accent)] lg:text-8xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-3xl text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {product.name}
                  </h3>
                  <span className="mt-3 inline-block rounded-full border border-[var(--premium)] px-3 py-1 text-[10px] uppercase tracking-wider text-[var(--premium)]">
                    {product.status === "live"
                      ? product.website
                        ? "Live · Docs & PyPI"
                        : "Published · PyPI"
                      : product.status === "private"
                        ? "Private · Open source planned"
                        : "Planned"}
                  </span>
                </div>
                <p className="text-[var(--muted)]">{product.tagline}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16">
            <div className="flex items-end justify-between">
              <Eyebrow>Technical lab</Eyebrow>
              <Link
                href="/lab"
                className="group inline-flex items-center gap-2 text-sm text-[var(--accent)]"
              >
                Visit the lab
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {labProjects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.08}>
                  <div className="group border border-[var(--border)] p-6 transition-colors hover:border-[var(--accent)]">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[var(--premium)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h4 className="font-display text-lg text-[var(--text)]">
                        {project.title}
                      </h4>
                      <span className="ml-auto rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                        {project.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {project.oneLiner}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* WRITING */}
      <Section className="border-t border-[var(--border)]">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Writing</Eyebrow>
              <h2 className="mt-3 max-w-editorial font-display text-display-lg text-[var(--text)]">
                The story behind simplutils
              </h2>
            </div>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-sm text-[var(--accent)]"
            >
              Visit the blog
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <a
            href={featuredArticle.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 grid gap-6 border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)] sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow>{featuredArticle.publication}</Eyebrow>
                <span className="font-mono text-xs text-[var(--muted)]">
                  Python · Productivity · Open source
                </span>
              </div>
              <h3 className="mt-4 max-w-4xl font-display text-2xl tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)] md:text-3xl">
                {featuredArticle.title}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
                {featuredArticle.excerpt}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
              Read on DEV <ArrowUpRight size={16} />
            </span>
          </a>
        </Reveal>
      </Section>

      {/* EDUCATION + RECOGNITION */}
      <Section className="border-t border-[var(--border)]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow>Education</Eyebrow>
            <h2 className="mt-3 font-display text-display-md text-[var(--text)]">
              Foundations in engineering
            </h2>
            <div className="mt-8 space-y-6">
              {education.map((item) => (
                <div key={item.degree} className="border-l-2 border-[var(--border)] pl-5">
                  <h3 className="font-display text-xl text-[var(--text)]">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {item.institution} · {item.location}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--premium)]">
                    {item.start} — {item.end}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow>Recognition</Eyebrow>
            <h2 className="mt-3 font-display text-display-md text-[var(--text)]">
              Selected achievements
            </h2>
            <div className="mt-8 space-y-6">
              {achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="border-l-2 border-[var(--accent)] pl-5"
                >
                  <h3 className="font-medium text-[var(--text)]">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    {achievement.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* CTA */}
      <Section className="border-t border-[var(--border)]">
        <Reveal>
          <div className="text-center">
            <Eyebrow>Get in touch</Eyebrow>
            <h2 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-[var(--text)]">
              <SplitText text="Building something" />
              <br />
              <span className="text-[var(--accent)]">
                <SplitText text="serious?" delay={0.1} />
              </span>
            </h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
              <Magnetic>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-foreground)]"
                >
                  Contact me <ArrowRight size={16} />
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  {site.email}
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}