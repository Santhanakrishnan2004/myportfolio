import type { NextConfig } from "next";

// Pages from the previous version now live as sections of the home page.
const moved: Record<string, string> = {
  "/experience": "/#today",
  "/products": "/#tools",
  "/blog": "/#tools",
  "/about": "/#about",
  "/contact": "/#world",
  "/projects": "/#projects",
  "/lab": "/",
  // Archived projects are not shown for now
  "/projects/chat-webapp": "/#projects",
  "/projects/blog-webapp": "/#projects",
  "/projects/online-boutique": "/#projects",
  "/projects/lisbon-chair": "/#projects",
};

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
};

export default nextConfig;
