import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ContactPageClient } from "@/components/pages/ContactPageClient";

export const metadata: Metadata = {
  title: "Free Estimates & Contact | Odessa & Midland, TX",
  description:
    "Request a FREE ESTIMATE (Cotización Gratis) from Hernandez remodeling odessa & midlan tx. Call +1 432-308-1062 or visit 804 W 31st St, Odessa, TX 79764. Serving Odessa & Midland, TX. Hablamos Español.",
  openGraph: {
    title: `Free Estimates & Contact | ${SITE_INFO.name}`,
    description:
      "Call +1 432-308-1062 or use our interactive scope estimator to request a free on-site estimate in Odessa or Midland, TX.",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
