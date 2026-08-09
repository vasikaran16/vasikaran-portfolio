import type { Metadata } from "next";
import "./globals.css";
import { seo } from "@/lib/data";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  metadataBase: undefined,
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.url,
    siteName: "Vasikaran A — Portfolio",
    images: [
      {
        url: "[OPEN_GRAPH_IMAGE_PLACEHOLDER]",
        width: 1200,
        height: 630,
        alt: "Vasikaran A — AI & Data Science Developer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["[OPEN_GRAPH_IMAGE_PLACEHOLDER]"],
  },
  alternates: {
    canonical: seo.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
