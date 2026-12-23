import Link from "next/link";
import { InnerHeader } from "@/components/inner-header";

export default function NotFound() {
  return (
    <>
      <InnerHeader />
      <main className="sheet">
        <h1>No train stops here</h1>
        <p className="lede">This page does not exist.</p>
        <p className="actions"><Link href="/" className="btn">Go back to Chennai</Link></p>
      </main>
    </>
  );
}
