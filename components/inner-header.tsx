import Link from "next/link";
import { site } from "@/content/site";

export function InnerHeader() {
  return (
    <header className="line inner">
      <Link href="/">{site.shortName}</Link>
      <nav aria-label="Main">
        <Link href="/#projects">Projects</Link>
        <Link href="/#world">Contact</Link>
        <Link href={site.resumePage}>Résumé</Link>
      </nav>
    </header>
  );
}
