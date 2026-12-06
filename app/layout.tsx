import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollProgress } from "@/components/scroll-progress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://santhanakrishnan.dev"),
  title: {
    default: "Santhana Krishnan Vasudevan — AI Engineer",
    template: "%s — Santhana Krishnan Vasudevan",
  },
  description:
    "AI engineer building production document-intelligence pipelines, agentic systems, and RAG architectures with measurable outcomes.",
  openGraph: {
    type: "website",
    url: "https://santhanakrishnan.dev",
    title: "Santhana Krishnan Vasudevan — AI Engineer",
    description:
      "AI engineer building production document-intelligence pipelines, agentic systems, and RAG architectures.",
    siteName: "Santhana Krishnan Vasudevan",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body>
        <ThemeProvider>
          <SmoothScroll />
          <ScrollProgress />
          <CustomCursor />
          <SiteNav />
          <main id="content">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}