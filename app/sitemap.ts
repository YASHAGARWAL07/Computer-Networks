import type { MetadataRoute } from "next";
import { allTopics, specialPages, units } from "@/lib/curriculum";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://cn-notes.dev";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    ...units.map((unit) => ({ url: `${base}/${unit.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...allTopics.map((topic) => ({ url: `${base}/topics/${topic.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...specialPages.map((page) => ({ url: `${base}/${page.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
