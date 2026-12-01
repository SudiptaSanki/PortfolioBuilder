import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UI Components Workbench: 5,965 Live Pieces | Portfolio Builder",
  description:
    "Browse 5,965 copyable CSS and JavaScript UI components across 26 categories, compose themed pages in Page Lab with 204 palettes, and copy 232 CC0 vector symbols.",
};

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
