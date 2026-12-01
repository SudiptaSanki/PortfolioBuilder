import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Overview: Architecture & Catalog Distribution | Portfolio Builder",
  description:
    "Live distribution dashboard covering all 815 portfolio templates across industries, stacks, hosting platforms, and the 5,965 UI components workbench.",
};

export default function InfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
