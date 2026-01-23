import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI & Technology Services",
  description: "Comprehensive AI consulting, machine learning solutions, cloud infrastructure, cybersecurity, intelligent automation, and custom software development services. Enterprise-grade technology solutions for digital transformation.",
  keywords: [
    "AI consulting services",
    "machine learning services",
    "cloud infrastructure services",
    "cybersecurity services",
    "intelligent automation",
    "custom software development",
    "data analytics services",
    "business intelligence",
    "digital transformation services",
    "enterprise technology services",
  ],
  openGraph: {
    title: "AI & Technology Services | Next Zen AI Strategix",
    description: "Comprehensive AI consulting, machine learning solutions, cloud infrastructure, cybersecurity, and digital transformation services for enterprises.",
    url: "https://nextzenaistrategix.com/services",
    type: "website",
  },
  alternates: {
    canonical: "https://nextzenaistrategix.com/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
