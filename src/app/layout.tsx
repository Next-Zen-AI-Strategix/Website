import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Font Awesome config
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

import { LenisProvider, LoadingProvider } from "@/components";
import RecaptchaProvider from "@/components/RecaptchaProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["200", "400", "600", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const siteUrl = "https://nextzenaistrategix.com";
const siteName = "Next Zen AI Strategix";
const siteDescription = "Next Zen AI Strategix is a leading AI consulting firm specializing in enterprise AI strategy, machine learning solutions, cloud infrastructure, cybersecurity, and digital transformation. Serving businesses across USA and India with cutting-edge technology solutions.";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Next Zen AI Strategix | Enterprise AI Consulting & Digital Transformation",
    template: "%s | Next Zen AI Strategix",
  },
  description: siteDescription,
  keywords: [
    // Primary Keywords
    "AI consulting",
    "artificial intelligence consulting",
    "enterprise AI solutions",
    "AI strategy consulting",
    "machine learning consulting",
    "ML solutions",
    "AI implementation",
    // Cloud & Infrastructure
    "cloud consulting",
    "cloud infrastructure",
    "AWS consulting",
    "Azure consulting",
    "Google Cloud consulting",
    "cloud migration services",
    "cloud architecture",
    // Cybersecurity
    "cybersecurity consulting",
    "enterprise security",
    "compliance consulting",
    "GDPR compliance",
    "SOC 2 compliance",
    "HIPAA compliance",
    // Automation & Data
    "intelligent automation",
    "RPA consulting",
    "business process automation",
    "data analytics consulting",
    "data engineering services",
    "business intelligence",
    // Development
    "custom software development",
    "enterprise software development",
    "application development",
    // Finance
    "quantitative finance",
    "algorithmic trading solutions",
    "fintech consulting",
    // Geographic
    "AI consulting USA",
    "AI consulting India",
    "technology consulting New Jersey",
    "IT consulting Hyderabad",
    // Industry Terms
    "digital transformation",
    "enterprise technology",
    "technology consulting firm",
    "IT consulting services",
    "technology strategy",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteName,
    title: "Next Zen AI Strategix | Enterprise AI Consulting & Digital Transformation",
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Next Zen AI Strategix - Enterprise AI Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Zen AI Strategix | Enterprise AI Consulting & Digital Transformation",
    description: siteDescription,
    images: [`${siteUrl}/og-image.png`],
    creator: "@nextzenai",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "technology",
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
        width: 180,
        height: 40,
      },
      description: siteDescription,
      sameAs: [
        "https://linkedin.com/company/nextzenaistrategix",
      ],
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "97 Newkirk Street, Suite 341",
          addressLocality: "Jersey City",
          addressRegion: "NJ",
          postalCode: "07306",
          addressCountry: "US",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "4th Floor, Aparna Astute, Jubilee Hills",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          postalCode: "500096",
          addressCountry: "IN",
        },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          email: "info@nextzenaistrategix.com",
          contactType: "sales",
          areaServed: ["US", "IN"],
          availableLanguage: ["English"],
        },
        {
          "@type": "ContactPoint",
          email: "careers@nextzenaistrategix.com",
          contactType: "human resources",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: siteName,
      image: `${siteUrl}/logo.png`,
      url: siteUrl,
      telephone: "+1-201-555-0123",
      priceRange: "$$$$",
      description: "Enterprise AI consulting and digital transformation services",
      areaServed: [
        {
          "@type": "Country",
          name: "United States",
        },
        {
          "@type": "Country",
          name: "India",
        },
      ],
      serviceType: [
        "AI Consulting",
        "Machine Learning Solutions",
        "Cloud Infrastructure",
        "Cybersecurity Consulting",
        "Digital Transformation",
        "Custom Software Development",
        "Data Analytics",
        "Business Intelligence",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="canonical" href={siteUrl} />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} antialiased selection:bg-zen selection:text-white`}
      >
        <LoadingProvider>
          <RecaptchaProvider>
            <LenisProvider>{children}</LenisProvider>
          </RecaptchaProvider>
        </LoadingProvider>
      </body>
    </html>
  );
}
