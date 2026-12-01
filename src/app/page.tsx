import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { HomePageClient } from "@/components/pages/HomePageClient";

export const metadata: Metadata = {
  title: `${SITE_INFO.name} | Free Estimates | Odessa & Midland, TX`,
  description:
    "Hernandez remodeling odessa & midlan tx in Odessa, TX (804 W 31st St) offers General Remodeling, Kitchens, Bathrooms, Drywall / Tablaroca, Painting, Flooring (Tile, Vinyl, Laminate), Home Additions, and General Construction across Odessa & Midland, TX. FREE ESTIMATES — Cotizaciones Gratis.",
};

export default function HomePage() {
  return <HomePageClient />;
}
