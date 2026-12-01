import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, SITE_INFO } from "@/data/siteData";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} in Odessa & Midland, TX`,
    description: `${service.summary} Serving Odessa, TX and Midland, TX. Free Estimates — Cotizaciones Gratis.`,
    openGraph: {
      title: `${service.title} | ${SITE_INFO.name}`,
      description: service.tagline,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient slug={service.slug} />;
}
