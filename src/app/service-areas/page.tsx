import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ServiceAreasPageClient } from "@/components/pages/ServiceAreasPageClient";

export const metadata: Metadata = {
  title: "Service Areas | Odessa, TX & Midland, TX",
  description:
    "Hernandez remodeling odessa & midlan tx is located at 804 W 31st St, Odessa, TX 79764 and serves Odessa, TX and Midland, TX.",
  openGraph: {
    title: `Service Areas | ${SITE_INFO.name}`,
    description:
      "Residential remodeling and general construction in Odessa, TX and Midland, TX.",
  },
};

export default function ServiceAreasPage() {
  return <ServiceAreasPageClient />;
}
