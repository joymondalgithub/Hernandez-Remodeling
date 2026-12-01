import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { AboutPageClient } from "@/components/pages/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | Odessa & Midland, TX Remodeling & Construction",
  description:
    "Learn about Hernandez remodeling odessa & midlan tx at 804 W 31st St, Odessa, TX 79764—offering General Remodeling, Kitchens, Bathrooms, Drywall/Tablaroca, Painting, Flooring, Additions, and General Construction in English & Español.",
  openGraph: {
    title: `About Us | ${SITE_INFO.name}`,
    description:
      "Trusted residential remodeling and construction serving Odessa, TX and Midland, TX. Free Estimates — Cotizaciones Gratis.",
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
