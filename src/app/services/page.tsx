import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";

export const metadata: Metadata = {
  title: "Services | Remodeling, Kitchens, Baths, Drywall, Painting, Flooring & Additions",
  description:
    "Explore all 8 services by Hernandez remodeling odessa & midlan tx: General Remodeling, Kitchens, Bathrooms, Drywall/Tablaroca, Painting, Flooring (Tile, Vinyl, Laminate), Home Additions, and General Construction in Odessa & Midland, TX.",
  openGraph: {
    title: `Services | ${SITE_INFO.name}`,
    description:
      "General Remodeling, Kitchens, Bathrooms, Drywall, Painting, Flooring, Additions & General Construction in Odessa & Midland, TX. FREE ESTIMATES — Cotizaciones Gratis.",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
