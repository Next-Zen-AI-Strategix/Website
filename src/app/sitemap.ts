import { MetadataRoute } from "next";
import { articles } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nextzenaistrategix.com";

  // Main pages with priorities
  const mainPages = [
    { route: "", priority: 1.0, changeFrequency: "weekly" as const },
    { route: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { route: "/careers", priority: 0.8, changeFrequency: "daily" as const },
    { route: "/insights", priority: 0.8, changeFrequency: "daily" as const },
  ];

  // Service detail pages
  const servicePages = [
    "ai-strategy",
    "machine-learning",
    "cloud-infrastructure",
    "cybersecurity",
    "intelligent-automation",
    "data-analytics",
    "software-development",
    "quant-financing",
    "consulting-outsourcing",
    "business-intelligence",
    "iot-digital-twins",
    "mobile-development",
  ].map((slug) => ({
    route: `/services/${slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  // Legal pages
  const legalPages = [
    { route: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { route: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const allStaticPages = [...mainPages, ...servicePages, ...legalPages];

  const staticRoutes: MetadataRoute.Sitemap = allStaticPages.map((page) => ({
    url: `${baseUrl}${page.route}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...articleRoutes];
}

