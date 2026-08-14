import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://gecilda-psicologia.j136385.chatgpt.site/sitemap.xml",
  };
}
