import type { MetadataRoute } from "next";
import { projects } from "@/content/site";

const base = "https://nexttide.digital"; // TODO: your domain

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({ url: `${base}/work/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
