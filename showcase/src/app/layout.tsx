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
      </head>
      <body className="antialiased bg-[#09090b] text-[#f4f4f5]">
        <AuthProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </AuthProvider>
      </body>
    </html>
  );
}
