import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { LanguageProvider } from "@/context/LanguageContext";
import { LanguageEntryModal } from "@/components/LanguageEntryModal";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { SITE_INFO } from "@/data/siteData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.name} | Remodeling & Construction | Free Estimates`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description:
    "Hernandez remodeling odessa & midlan tx (804 W 31st St, Odessa, TX 79764) offers General Remodeling, Kitchens, Bathrooms, Drywall / Tablaroca, Painting, Flooring (Tile, Vinyl, Laminate), Home Additions, and General Construction across Odessa, TX and Midland, TX. Free Estimates — Cotizaciones Gratis.",
  icons: {
    icon: "/images/logo.jpeg",
    shortcut: "/images/logo.jpeg",
    apple: "/images/logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} | Odessa & Midland, TX`,
    description:
      "General Remodeling, Kitchens, Bathrooms, Drywall/Tablaroca, Painting, Flooring, Additions & General Construction in Odessa & Midland, TX. Free Estimates — Cotizaciones Gratis.",
  },
  twitter: {
    card: "summary",
    title: `${SITE_INFO.name} | Odessa & Midland, TX`,
    description:
      "Residential remodeling services in Odessa, TX and Midland, TX. Call +1 432-308-1062 for a free estimate.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE_INFO.name,
  telephone: SITE_INFO.phoneSchema,
  description:
    "Residential remodeling and general construction serving Odessa, TX and Midland, TX: General Remodeling, Kitchens, Bathrooms, Drywall / Tablaroca, Painting, Flooring (Tile, Vinyl, Laminate), Home Additions, and General Construction.",
  priceRange: "$$",
  knowsLanguage: ["English", "Spanish"],
  hasMap: SITE_INFO.address.googleMapsUrl,
  sameAs: [SITE_INFO.address.googleMapsUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_INFO.address.street,
    addressLocality: SITE_INFO.address.city,
    addressRegion: SITE_INFO.address.state,
    postalCode: SITE_INFO.address.postalCode,
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Odessa", addressRegion: "TX" },
    { "@type": "City", name: "Midland", addressRegion: "TX" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Remodeling & Construction Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "General Remodeling" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen Remodeling" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bathroom Remodeling" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drywall / Tablaroca" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Flooring (Tile, Vinyl, Laminate)" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Home Additions" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "General Construction" } },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans selection:bg-gold selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <LanguageEntryModal />
          <Navbar />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <WhatsAppWidget />
          <MobileStickyBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
