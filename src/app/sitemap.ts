import type { MetadataRoute } from "next";
import { FEATURED_CASE_STUDIES, PROJECTS } from "@/data/niraj";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nirajportfolio-three.vercel.app";
  const featured = FEATURED_CASE_STUDIES.map((c) => ({
    url: `${base}/work/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  const archive = PROJECTS.filter(
    (p) => !FEATURED_CASE_STUDIES.some((c) => c.slug === p.slug)
  ).map((p) => ({
    url: `${base}/work/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/design-system`, changeFrequency: "monthly", priority: 0.85 },
    ...featured,
    ...archive,
  ];
}
