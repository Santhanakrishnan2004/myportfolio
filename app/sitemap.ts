import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/resume/", ...projects.map((p) => `/projects/${p.slug}/`)];
  return routes.map((route) => ({ url: `${site.domain}${route}`, lastModified: new Date() }));
}
