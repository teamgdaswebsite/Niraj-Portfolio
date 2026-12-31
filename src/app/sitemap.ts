import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/niraj";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nirajportfolio-three.vercel.app";
  const lastModified = new Date("2026-12-31");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/design-system`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
