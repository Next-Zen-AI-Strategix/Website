import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights - AI & Technology Blog",
  description: "Stay updated with the latest insights on AI strategy, machine learning trends, cloud computing, cybersecurity, and digital transformation. Expert articles from Next Zen AI Strategix.",
  keywords: [
    "AI blog",
    "machine learning articles",
    "AI trends",
    "cloud computing insights",
    "digital transformation blog",
    "AI strategy articles",
    "technology insights",
    "enterprise AI",
    "AI industry news",
    "tech thought leadership",
  ],
  openGraph: {
    title: "Insights & Blog | Next Zen AI Strategix",
    description: "Expert insights on AI strategy, machine learning, cloud computing, and digital transformation from industry leaders.",
    url: "https://nextzenaistrategix.com/insights",
    type: "website",
  },
  alternates: {
    canonical: "https://nextzenaistrategix.com/insights",
  },
};

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
