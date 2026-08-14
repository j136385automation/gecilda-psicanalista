import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://gecilda-psicologia.j136385.chatgpt.site";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
