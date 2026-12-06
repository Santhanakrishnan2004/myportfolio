import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { products, type ProductStatus } from "@/content/products";
import { Eyebrow } from "@/components/eyebrow";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Independent developer tools and products — EasyAPI and simplutils.",
};

function statusCopy(status: ProductStatus) {
  switch (status) {
    case "live":
      return { label: "Live", tone: "accent" };
    case "private":
      return { label: "Private → Open Source planned", tone: "premium" };
    case "planned":
      return { label: "Planned", tone: "muted" };
    default:
      return { label: status, tone: "muted" };
  }
}

export default function ProductsPage() {
  return (
    <>
      <Section className="pt-16 lg:pt-24">
        <Reveal>
          <Eyebrow>Products</Eyebrow>
          <h1 className="mt-4 max-w-editorial font-display text-display-lg text-[var(--text)]">
            Developer tools, made practical
          </h1>
          <p className="mt-6 max-w-editorial text-lg text-[var(--muted)]">
            Independent tools built to solve practical development problems.
            Explore published packages and work in progress.
          </p>
        </Reveal>
      </Section>

      <Section className="border-t border-[var(--border)] pt-0">
        <div className="divide-y divide-[var(--border)]">
          {products.map((product, i) => {
            const s = statusCopy(product.status);
            return (
              <Reveal key={product.slug} delay={i * 0.05}>
                <article className="py-16 lg:py-20">
                  <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
                    {/* Left: identity */}
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="font-display text-display-md tracking-tight text-[var(--text)]">
                          {product.name}
                        </h2>
                      </div>
                      <p className="mt-4 text-lg text-[var(--text)]">
                        {product.tagline}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        <span
                          className={`rounded-full border px-3 py-1 text-xs uppercase tracking-wider ${
                            s.tone === "accent"
                              ? "border-[var(--accent)] text-[var(--accent)]"
                              : s.tone === "premium"
                              ? "border-[var(--premium)] text-[var(--premium)]"
                              : "border-[var(--border)] text-[var(--muted)]"
                          }`}
                        >
                          {s.label}
                        </span>
                        <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
                          {product.license}
                        </span>
                        {product.plannedSubdomain && (
                          <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--muted)]">
                            {product.plannedSubdomain}
                          </span>
                        )}
                      </div>

                      {product.install && (
                        <div className="mt-8 border border-[var(--border)] bg-[var(--surface)] p-4">
                          <p className="text-xs uppercase tracking-wider text-[var(--muted)]">
                            Install
                          </p>
                          <code className="mt-2 block font-mono text-sm text-[var(--text)]">
                            {product.install}
                          </code>
                        </div>
                      )}

                      {(product.website || product.url) && (
                        <div className="mt-6 flex flex-wrap gap-3">
                          {product.website && (
                            <a
                              href={product.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
                            >
                              Open docs &amp; playground <ArrowUpRight size={16} />
                            </a>
                          )}
                          {product.url && (
                            <a
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              View on PyPI <ArrowUpRight size={16} />
                            </a>
                          )}
                        </div>
                      )}

                      {product.status === "private" && (
                        <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">
                          Currently private. Follow{" "}
                          <a
                            href="https://github.com/Santhanakrishnan2004"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--accent)] underline"
                          >
                            @Santhanakrishnan2004 on GitHub
                          </a>{" "}
                          for the release announcement.
                        </p>
                      )}
                    </div>

                    {/* Right: description + features */}
                    <div>
                      <div className="space-y-4 text-[var(--text)] leading-relaxed">
                        {product.description.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>

                      <h3 className="mt-10 font-display text-xl text-[var(--text)]">
                        What&apos;s inside
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {product.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex gap-3 text-sm leading-relaxed text-[var(--text)]"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}