import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { AuthProvider } from "@/context/AuthContext";
import catalogStats from "@/data/catalog-stats.json";
import componentsMeta from "@/data/components-meta.json";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const tplCount = catalogStats.templateCount.toLocaleString("en-US");
const indCount = catalogStats.industryCount;
const compCount = componentsMeta.totalPieces.toLocaleString("en-US");
const packCount = catalogStats.packCount;
const packModCount = catalogStats.packModuleCount.toLocaleString("en-US");
const toolCount = catalogStats.toolCount;

export const metadata: Metadata = {
  title: `Portfolio Builder: ${tplCount} Live Portfolio Templates, ${compCount} UI Components & ${packCount} Packs`,
  description: `Browse ${tplCount} deployed open-source portfolio templates across ${indCount} industries, ${compCount} copyable CSS and JavaScript components, ${packCount} standalone component packs (${packModCount} modules), and ${toolCount} browser dev and SVG tools.`,
  openGraph: {
    title: "Portfolio Builder: Live Portfolio Templates, UI Components & SVG/Dev Tools",
    description: `${tplCount} open-source portfolio templates, ${compCount} live CSS/JS UI components, ${packCount} component packs, and ${toolCount} standalone frontend tools.`,
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Portfolio Builder",
      url: "https://portfoliobuilders.pages.dev/",
      description: `Open-source directory of ${tplCount} live deployed portfolio websites across ${indCount} industries, ${compCount} interactive UI components, Visual Page Studio, and ${toolCount} browser dev tools.`,
      potentialAction: {
        "@type": "SearchAction",
        target: "https://portfoliobuilders.pages.dev/templates/?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "Portfolio Builder & Visual Page Studio",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      isAccessibleForFree: true,
      license: "https://opensource.org/licenses/MIT",
      url: "https://portfoliobuilders.pages.dev/",
      softwareHelp: "https://portfoliobuilders.pages.dev/guide/",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <head>
        <link rel="preconnect" href="https://sudiptasanki.github.io" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://sudiptasanki.github.io" />
        <link rel="preconnect" href="https://raw.githubusercontent.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://raw.githubusercontent.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://esm.sh" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://portfolio4builders.vercel.app" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://portfolio4builders.netlify.app" crossOrigin="anonymous" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Summary Index" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM Full Reference" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased bg-[#09090b] text-[#f4f4f5]">
        <AuthProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </AuthProvider>
      </body>
    </html>
  );
}
