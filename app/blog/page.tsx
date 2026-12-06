import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredArticle } from "@/content/blog";
import { Eyebrow } from "@/components/eyebrow";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on building simplutils and making everyday Python development a little less repetitive.",
};

export default function BlogPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Reveal>
          <Eyebrow>Writing</Eyebrow>
          <h1 className="mt-4 max-w-editorial font-display text-display-lg text-[var(--text)]">
            Notes from building
          </h1>
          <p className="mt-6 max-w-editorial text-lg text-[var(--muted)]">
            Stories, lessons, and ideas from the things I make. Read the full
            article on its original publication.
          </p>
        </Reveal>
      </Section>

      <Section className="border-t border-[var(--border)] pt-0">
        <Reveal>
          <article className="grid gap-8 border-b border-[var(--border)] py-12 md:grid-cols-[180px_1fr] md:gap-12 lg:py-16">
            <div className="flex items-start md:justify-center">
              <span className="grid h-20 w-20 place-items-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] font-display text-4xl text-[var(--accent)]">
                01
              </span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow>{featuredArticle.publication}</Eyebrow>
                <span className="h-1 w-1 rounded-full bg-[var(--border)]" />
                <span className="font-mono text-xs text-[var(--muted)]">
                  Featured article
                </span>
              </div>
              <h2 className="mt-4 max-w-4xl font-display text-3xl tracking-tight text-[var(--text)] md:text-4xl">
                {featuredArticle.title}
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--text)]">
                {featuredArticle.description}
              </p>
              <p className="mt-3 max-w-3xl leading-relaxed text-[var(--muted)]">
                {featuredArticle.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {featuredArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={featuredArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
                >
                  Read the article on DEV <ArrowUpRight size={16} />
                </a>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  Explore simplutils <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      </Section>
    </>
  );
}
