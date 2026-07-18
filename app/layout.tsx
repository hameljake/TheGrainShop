import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-serif-family",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

const body = DM_Sans({
  variable: "--font-sans-family",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "The Grain Shop — AI-Native Film Storefront",
    template: "%s | The Grain Shop",
  },
  description:
    "A conceptual film photography storefront that adapts to your creative intent. Browse stocks, describe your shoot, and discover curated recommendations.",
  openGraph: {
    title: "The Grain Shop",
    description:
      "An AI-native film storefront — describe your shoot, get curated film recommendations.",
    type: "website",
    locale: "en_US",
    siteName: "The Grain Shop",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Grain Shop",
    description: "AI-native film storefront concept",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
