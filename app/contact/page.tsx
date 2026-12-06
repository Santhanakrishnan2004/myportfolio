import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { Eyebrow } from "@/components/eyebrow";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch — AI engineering, agentic systems, and infrastructure work.",
};

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "@Santhanakrishnan2004", href: site.socials.github },
  {
    label: "LinkedIn",
    value: "santhanakrishnan-v",
    href: site.socials.linkedin,
  },
  { label: "Instagram", value: "@santhana_krishnan.v", href: site.socials.instagram },
];

export default function ContactPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 max-w-editorial font-display text-display-lg text-[var(--text)]">
            Let&apos;s build something.
          </h1>
          <p className="mt-6 max-w-editorial text-lg text-[var(--muted)]">
            I&apos;m interested in AI engineering, agentic systems, RAG
            architectures, and backend infrastructure. Open to conversations,
            not just opportunities. The fastest way to reach me is email.
          </p>
        </Reveal>
      </Section>

      <Section className="border-t border-[var(--border)] pt-0">
        <Reveal>
          <a
            href={`mailto:${site.email}`}
            className="group flex items-center justify-between gap-6 border-b border-[var(--border)] py-8 transition-colors hover:border-[var(--accent)]"
          >
            <div className="flex items-center gap-4">
              <Mail size={20} className="text-[var(--accent)]" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                  Email
                </p>
                <p className="mt-1 font-display text-xl text-[var(--text)]">
                  {site.email}
                </p>
              </div>
            </div>
            <ArrowUpRight
              size={20}
              className="text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
            />
          </a>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {channels.slice(1).map((channel, i) => (
            <Reveal key={channel.label} delay={0.05 * (i + 1)}>
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-6 border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    {channel.label}
                  </p>
                  <p className="mt-2 text-[var(--text)]">{channel.value}</p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}