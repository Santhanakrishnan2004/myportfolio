import type { Metadata, Viewport } from "next";
import { Mukta, Mukta_Malar, Yatra_One } from "next/font/google";
import { Petals } from "@/components/petals";
import "./globals.css";

// Yatra One comes from the hand-painted signs of the Mumbai local railway.
const sign = Yatra_One({ weight: "400", subsets: ["latin"], variable: "--font-sign", display: "swap" });
const text = Mukta({ weight: ["400", "600", "800"], subsets: ["latin"], variable: "--font-text", display: "swap" });
const tamil = Mukta_Malar({ weight: "800", subsets: ["tamil"], variable: "--font-tamil", display: "swap" });

const description =
  "AI engineer building production document-intelligence pipelines, agentic systems, and RAG architectures with measurable outcomes.";

export const metadata: Metadata = {
  metadataBase: new URL("https://santhanakrishnan.dev"),
  title: {
    default: "Santhana Krishnan Vasudevan — AI Engineer",
    template: "%s — Santhana Krishnan Vasudevan",
  },
  description,
  openGraph: {
    type: "website",
    url: "https://santhanakrishnan.dev",
    title: "Santhana Krishnan Vasudevan — AI Engineer",
    description,
    siteName: "Santhana Krishnan Vasudevan",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#1b1745" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sign.variable} ${text.variable} ${tamil.variable}`}>
      <body>
        {children}
        <Petals />
      </body>
    </html>
  );
}
