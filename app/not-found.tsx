import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-content flex-col items-center justify-center px-6 py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--premium)]">
        404
      </p>
      <h1 className="mt-4 font-display text-display-lg text-[var(--text)]">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-[var(--muted)]">
        The page you&apos;re looking for doesn&apos;t exist — or hasn&apos;t been built yet.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
      >
        <ArrowLeft size={14} /> Back home
      </Link>
    </div>
  );
}