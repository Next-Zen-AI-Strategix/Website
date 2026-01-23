import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers - Join Our Team",
  description: "Join Next Zen AI Strategix and work on cutting-edge AI, machine learning, and cloud technology projects. Explore career opportunities in USA and India. We're hiring AI engineers, cloud architects, data scientists, and more.",
  keywords: [
    "AI jobs",
    "machine learning jobs",
    "cloud engineer jobs",
    "data scientist jobs",
    "AI careers",
    "technology jobs USA",
    "technology jobs India",
    "AI internship",
    "software developer jobs",
    "cybersecurity jobs",
    "tech careers",
    "AI consulting careers",
  ],
  openGraph: {
    title: "Careers at Next Zen AI Strategix | Join Our Team",
    description: "Explore career opportunities in AI, machine learning, cloud infrastructure, and more. Positions available in USA and India.",
    url: "https://nextzenaistrategix.com/careers",
    type: "website",
  },
  alternates: {
    canonical: "https://nextzenaistrategix.com/careers",
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
