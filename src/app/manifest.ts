import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Next Zen AI Strategix - Enterprise AI Consulting",
    short_name: "Next Zen AI",
    description:
      "Leading AI consulting firm specializing in enterprise AI strategy, machine learning solutions, cloud infrastructure, cybersecurity, and digital transformation. Serving businesses across USA and India.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#D4FF00",
    orientation: "portrait-primary",
    categories: ["business", "technology", "productivity"],
    icons: [
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

