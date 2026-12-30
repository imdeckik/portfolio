import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Next.js loads Inter directly from Google - fast and no external requests
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const description =
  "Product designer in Melbourne who designs products, then builds them, in Figma, SwiftUI and Next.js.";

export const metadata: Metadata = {
  // Lets the share image and other links use relative paths
  metadataBase: new URL("https://declankikyanto.com"),
  title: {
    default: "Declan Kikyanto — Product Designer", // home page, and any page without its own title
    template: "%s — Declan Kikyanto", // a page's title "About" becomes "About — Declan Kikyanto"
  },
  description,
  // Shown when the link is shared (LinkedIn, Slack, iMessage...). Image comes from app/opengraph-image.tsx
  openGraph: {
    title: "Declan Kikyanto — Product Designer",
    description,
    url: "/",
    siteName: "Declan Kikyanto",
    locale: "en_AU",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-white text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
