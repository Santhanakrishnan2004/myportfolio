import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/eyebrow";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { LayerStack } from "@/components/layer-stack";

export const metadata: Metadata = {
  title: "About",
  description:
    "AI engineer focused on production systems, agentic workflows, and measurable outcomes.",
};

export default function AboutPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Reveal>
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-4 max-w-editorial font-display text-display-lg text-[var(--text)]">
            Systems that prove themselves
          </h1>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal delay={0.1}>
            <div className="space-y-6 text-[var(--text)] leading-relaxed">
              <p>
                I&apos;m Santhana Krishnan Vasudevan, an AI engineer based in Chennai.
                I build systems that turn messy enterprise data into measurable
                outcomes — document-intelligence pipelines, agentic workflows,
                and RAG architectures that report their own numbers rather than
                claiming success.
              </p>
              <p>
                At Mindsprint, I build agents and document workflows for
                enterprise automation. The work has contributed to 90%+ of
                invoices being processed with no human touch, per-invoice
                processing dropping from ~2 minutes to under 20 seconds, and
                fewer invoice mismatches.
              </p>
              <p>
                Before that, at IIT Madras, I built AI chatbots for internal
                services and a RAG-based hall-booking system that takes
                requirements through conversation and returns available halls in
                real time.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-6 text-[var(--text)] leading-relaxed">
              <p>
                I care about engineering judgment as much as engineering output.
                The interesting question isn&apos;t &quot;can it be built&quot; — it&apos;s &quot;how well
                does it work, compared to what, and how do you know?&quot; That&apos;s why
                my portfolio projects include measurement harnesses rather than
                just demos.
              </p>
              <p>
                Outside of work, I&apos;m building independent developer tools.
                simplutils, a Python utility library I developed with AI tools
                to make repetitive tasks easier, is now published on PyPI.
                EasyAPI remains a separate work in progress.
              </p>
              <p>
                I&apos;m currently deepening my cloud AI engineering skills and
                planning two flagship technical-lab projects:
                an agentic codebase maintainer and a RAG evaluation harness.
              </p>
              <div className="pt-4">
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
                >
                  View résumé <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <Reveal>
          <Eyebrow>Engineering stack</Eyebrow>
          <h2 className="mt-3 max-w-editorial font-display text-display-md text-[var(--text)]">
            Four layers, one system
          </h2>
          <p className="mt-6 max-w-editorial text-[var(--muted)]">
            My work sits across the intelligence models that reason, the backend
            that serves them, the cloud that runs them, and the data that grounds
            them.
          </p>
        </Reveal>
        <div className="mt-12">
          <LayerStack />
        </div>
      </Section>
    </>
  );
}