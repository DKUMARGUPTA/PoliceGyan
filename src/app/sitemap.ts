import type { MetadataRoute } from "next";
import { SITE } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/questions", "/sections", "/converter", "/chat", "/formats", "/quiz", "/glossary", "/about"];
  return routes.map((r) => ({
    url: `${SITE.url}${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: r === "" ? 1 : 0.8,
  }));
}
