import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ProcessPageClient } from "@/components/pages/ProcessPageClient";

export const metadata: Metadata = {
  title: "4-Step Remodeling Process & FAQs",
  description:
    "See how Hernandez remodeling odessa & midlan tx delivers Kitchens, Bathrooms, Drywall/Tablaroca, Painting, Flooring, Additions, and General Construction in 4 clear steps across Odessa & Midland, TX.",
  openGraph: {
    title: `Process & FAQ | ${SITE_INFO.name}`,
    description:
      "From free on-site estimate and material planning to clean craftsmanship and final walkthrough in Odessa & Midland, TX.",
  },
};

export default function ProcessPage() {
  return <ProcessPageClient />;
}
