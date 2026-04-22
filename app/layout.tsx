import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EpoxyCons Floors | Professional Concrete Coating & Floor Solutions",
  description:
    "Family-owned concrete preparation and coating specialists. Epoxy flooring, industrial coatings, garage floor systems - durable, clean, built to last. Get a free quote today.",
  keywords: [
    "epoxy flooring",
    "concrete coating",
    "garage floor coating",
    "industrial flooring",
    "floor preparation",
    "concrete floor solutions",
  ],
  openGraph: {
    title: "EpoxyCons Floors | Professional Concrete Coating & Floor Solutions",
    description:
      "Family-owned concrete preparation and coating specialists. Durable. Clean. Built to last.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "EpoxyCons Floors | Professional Concrete Coating",
    description: "Durable. Clean. Built to last. Get a free quote today.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
