import type { MetadataRoute } from "next";
import { PROJECTS, SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries = PROJECTS.map((p) => ({
    url: `${SITE.url}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectEntries,
  ];
}
