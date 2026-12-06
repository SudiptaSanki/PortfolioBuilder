import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio Builder: 859 Live Portfolio Templates, 7,357 UI Components & 7 Tools",
  description:
    "Browse 859 deployed open-source portfolio templates across 18 industries, 7,357 copyable CSS and JavaScript components, Shape Forge SVG Studio, and 6 browser dev tools.",
  openGraph: {
    title: "Portfolio Builder: Live Portfolio Templates, UI Components & SVG/Dev Tools",
    description:
      "859 open-source portfolio templates, 7,357 live CSS/JS UI components, Shape Forge SVG Studio, and 6 standalone frontend dev tools.",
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
