import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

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
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable}`}>
      <body>
        {/* Skip link — first focusable element */}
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