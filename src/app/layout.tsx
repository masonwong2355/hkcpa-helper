import type { Metadata } from "next";
import { CPDProvider } from "@/contexts/CPDContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cpd-tracker.example.com"),
  title: "HKICPA CPD Tracker — Free Rolling 3-Year Compliance Calculator",
  description:
    "Free online CPD hours calculator for HKICPA members. Track verifiable & non-verifiable hours, check rolling 3-year compliance, get filing deadline reminders. Privacy-first — all data stays in your browser.",
  keywords: [
    "HKICPA",
    "CPD",
    "CPD tracker",
    "CPD hours calculator",
    "continuing professional development",
    "Hong Kong CPA",
    "CPD compliance",
    "rolling 3-year",
    "verifiable hours",
    "CPD filing deadline",
    "free CPD tracker Hong Kong",
    "HKICPA CPD requirements",
    "CPA CPD calculator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HKICPA CPD Tracker — Free Rolling 3-Year Compliance Calculator",
    description:
      "Track your CPD hours and verify rolling 3-year compliance. Free, private, no login required.",
    url: "/",
    siteName: "HKICPA CPD Tracker",
    type: "website",
    locale: "en_HK",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HKICPA CPD Tracker — Free Rolling 3-Year Compliance Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HKICPA CPD Tracker — Free Compliance Calculator",
    description:
      "Track CPD hours and verify 3-year rolling compliance. Privacy-first, no login.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "HKICPA CPD Tracker",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Free online tool for HKICPA members to track CPD hours and verify rolling 3-year compliance",
  url: "https://cpd-tracker.example.com",
  inLanguage: ["en", "zh-HK"],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "HKD",
  },
  author: {
    "@type": "Organization",
    name: "HKICPA CPD Tracker",
  },
};

// Inline script to prevent flash of wrong theme (default: light)
const themeScript = `
  (function() {
    try {
      if (localStorage.getItem('cpd-tracker-theme') === 'dark') {
        document.documentElement.classList.add('dark');
      }
    } catch(e) {}
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <LanguageProvider>
          <CPDProvider>{children}</CPDProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
