import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peace Onma Oigoga — Software Developer",
  description:
    "Portfolio of Peace Onma Oigoga: selected backend and AI engineering work.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
