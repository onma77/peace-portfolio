import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./globals.css";

/*
 * Site metadata (design direction §3.4).
 * Phone and email are NOT placed in metadata or structured data
 * (docs/product/requirements.md §8 — accepted-risk mitigation).
 *
 * OG image: omitted for now — no brand assets supplied (R10).
 * Will be added when the Director provides or approves a typographic
 * OG image (design direction §3.4, §12 "typographic OG image fallback").
 */
export const metadata: Metadata = {
  title: "Peace Onma Oigoga — Software Developer",
  description:
    "Portfolio of Peace Onma Oigoga: backend systems in Python and Go, with verified project case studies and a live micro-lending platform.",
  openGraph: {
    title: "Peace Onma Oigoga — Software Developer",
    description:
      "Portfolio of Peace Onma Oigoga: backend systems in Python and Go, with verified project case studies.",
    type: "website",
    locale: "en_US",
    siteName: "Peace Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Peace Onma Oigoga — Software Developer",
    description:
      "Portfolio of Peace Onma Oigoga: backend systems in Python and Go, with verified project case studies.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {/* Skip link — first focusable element (design direction §9.2) */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Global navigation (above main) */}
        <Navigation />

        {/* Main content */}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        {/* Footer (below main) */}
        <Footer />
      </body>
    </html>
  );
}
