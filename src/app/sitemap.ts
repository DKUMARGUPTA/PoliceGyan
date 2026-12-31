import type { MetadataRoute } from "next";
import { SITE } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, freq: "weekly" as const },
    { path: "/prashn", priority: 0.9, freq: "weekly" as const },
    { path: "/dhara", priority: 0.9, freq: "weekly" as const },
    { path: "/granth", priority: 0.9, freq: "weekly" as const },
    { path: "/samvidhan", priority: 0.8, freq: "monthly" as const },
    { path: "/sahayak", priority: 0.8, freq: "monthly" as const },
    { path: "/helpline", priority: 0.8, freq: "monthly" as const },
    { path: "/adhikar", priority: 0.8, freq: "monthly" as const },
    { path: "/praroop", priority: 0.7, freq: "monthly" as const },
    { path: "/quiz", priority: 0.7, freq: "monthly" as const },
    { path: "/pariksha", priority: 0.9, freq: "weekly" as const },
    { path: "/praman", priority: 0.7, freq: "monthly" as const },
    { path: "/shabdkosh", priority: 0.7, freq: "monthly" as const },
    { path: "/parichay", priority: 0.6, freq: "yearly" as const },
    { path: "/sampark", priority: 0.5, freq: "yearly" as const },
    { path: "/gopniyata", priority: 0.4, freq: "yearly" as const },
    { path: "/asiim", priority: 0.4, freq: "yearly" as const },
  ];

  return routes.map((r) => ({
    url: `${SITE.url}${r.path === "/" ? "" : r.path}`,
    lastModified: new Date(),
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
