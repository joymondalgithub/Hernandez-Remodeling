import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";
import { ProjectsPageClient } from "@/components/pages/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects & Photo Gallery | Odessa & Midland, TX",
  description:
    "Browse remodeling and construction projects by Hernandez remodeling odessa & midlan tx across Odessa and Midland, TX—Kitchens, Bathrooms, Drywall/Tablaroca, Painting, Flooring, Additions & General Construction.",
  openGraph: {
    title: `Projects & Gallery | ${SITE_INFO.name}`,
    description:
      "Filter completed remodeling, kitchen, bathroom, drywall, painting, flooring, and addition projects in Odessa & Midland, TX.",
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
