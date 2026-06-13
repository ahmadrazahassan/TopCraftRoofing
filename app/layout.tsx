import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/sections/AnnouncementBar";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title:
    "Top Craft Roofing | Dallas Roofing Contractor — Repairs, Replacements & Inspections",
  description:
    "Top Craft Roofing serves Dallas–Fort Worth with same-day roof inspections, storm damage repair, and full replacements. 5.0 Google rating. 24/7 emergency service. Licensed & insured.",
  keywords: [
    "roofing contractor Dallas",
    "roof repair Dallas TX",
    "roof replacement DFW",
    "storm damage roofing",
    "emergency roofer Dallas",
  ],
  openGraph: {
    title: "Top Craft Roofing | Dallas TX",
    description:
      "Same-day roof inspections. 5.0 stars. 250+ projects. Licensed & insured.",
    url: "https://topcraftroofs.com",
    siteName: "Top Craft Roofing",
    locale: "en_US",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: "Top Craft Roofing",
  url: "https://topcraftroofs.com",
  telephone: "+14697968979",
  email: "contact@topcraftroofs.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6060 N Central Expy #230",
    addressLocality: "Dallas",
    addressRegion: "TX",
    postalCode: "75206",
    addressCountry: "US",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "52",
  },
  openingHours: "Mo-Sa 07:00-18:00",
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={interTight.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollProgress />
        <header>
          <AnnouncementBar />
          <Navbar />
        </header>
        {children}
        <Footer />
      </body>
    </html>
  );
}
