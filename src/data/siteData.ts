export type ServiceSlug =
  | "general-remodeling"
  | "kitchen-remodeling"
  | "bathroom-remodeling"
  | "drywall"
  | "painting"
  | "flooring"
  | "home-additions"
  | "general-construction";

export type ProjectCategory =
  | "General Remodeling"
  | "Kitchens"
  | "Bathrooms"
  | "Drywall & Painting"
  | "Flooring"
  | "Additions & Construction";

export type ServiceLocation =
  | "Odessa, TX"
  | "Midland, TX";

export interface ManagedImage {
  /** Fallback image used if the primary local asset fails to load. */
  url: string;
  /** Primary local image asset path in public/images/. */
  localPath: string;
  alt: string;
  /** Optional Tailwind object-position class for edge-to-edge focal alignment */
  objectPosition?: string;
}

export interface FaqItem {
  id: string;
  category:
    | "General & Estimates"
    | "Kitchens & Bathrooms"
    | "Drywall, Painting & Flooring"
    | "Additions & Construction";
  question: string;
  /** Direct, concise answer shown immediately */
  leadAnswer: string;
  /** Supporting context and Odessa/Midland TX details */
  details: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  projectCategory: ProjectCategory;
  tagline: string;
  summary: string;
  description: string;
  timeline: string;
  priceRangeHint: string;
  estimatorBaseMin: number;
  estimatorBaseMax: number;
  image: ManagedImage;
  deliverables: string[];
  idealFor: string[];
  processSteps: ServiceProcessStep[];
  faqs: FaqItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  serviceSlug: ServiceSlug;
  location: ServiceLocation;
  year: string;
  sqftOrScale: string;
  duration: string;
  scopeSummary: string;
  challenge: string;
  craftsmanshipSolution: string;
  highlights: string[];
  image: ManagedImage;
  galleryViews: ManagedImage[];
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  location: ServiceLocation;
  category: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  scopeHighlights: string[];
  beforeImage: ManagedImage;
  afterImage: ManagedImage;
}

export interface ServiceAreaItem {
  id: string;
  city: string;
  state: string;
  region: string;
  isHeadquarters?: boolean;
  headline: string;
  description: string;
  localFocus: string;
  popularProjects: string[];
  serviceCities: ServiceLocation[];
  image: ManagedImage;
}

export const ADDRESS = {
  street: "804 W 31st St",
  city: "Odessa",
  state: "TX",
  postalCode: "79764",
  country: "United States",
  full: "804 W 31st St, Odessa, TX 79764, United States",
  short: "804 W 31st St, Odessa, TX 79764",
  googleMapsUrl:
    "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ17kMC1_J-4YRQ-WLX_1Di3s",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=804+W+31st+St,+Odessa,+TX+79764,+United+States",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=804+W+31st+St,+Odessa,+TX+79764&t=&z=12&ie=UTF8&iwloc=&output=embed",
} as const;

export const SERVICE_REGION = {
  label: "Odessa & Midland, TX",
} as const;

export const SITE_INFO = {
  name: "Hernandez remodeling odessa & midlan tx",
  shortName: "Hernandez remodeling odessa & midlan tx",
  monogram: "HR",
  logoUrl: "/images/logo.jpeg",
  phoneDisplay: "+1 432-308-1062",
  phoneInternational: "+1 432-308-1062",
  phoneHref: "tel:+14323081062",
  phoneSchema: "+1-432-308-1062",
  whatsappNumber: "14323081062",
  licenseBadge: "Odessa, TX • Midland, TX",
  leaderName: "Hernandez remodeling odessa & midlan tx",
  leaderTitle: "Odessa, TX • Midland, TX",
  freeEstimatesOffer: "FREE ESTIMATES",
  bilingualTagline: "Hablamos Español • Cotizaciones Gratis",
  bilingualShort: "English & Español",
  address: ADDRESS,
  serviceRegion: SERVICE_REGION,
} as const;

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SITE_MEDIA = {
  hero: {
    url: "/images/bg-remodeling-ai.jpg",
    localPath: "/images/bg-remodeling-ai.jpg",
    alt: "Modern residential remodeling and construction in Odessa and Midland, TX by Hernandez remodeling odessa & midlan tx",
  },
  aboutTeamBanner: {
    url: "/images/about-craft-ai.jpg",
    localPath: "/images/about-craft-ai.jpg",
    alt: "Custom white-oak kitchen cabinetry, brass hardware, and quartz countertop craftsmanship in Odessa & Midland, TX",
  },
} as const;

export const SERVICES_SECTION_BG = {
  optionalLocalPath: "/images/bg-remodeling-ai.jpg",
  prompt:
    "Minimalist luxury architectural interior background, soft warm cream and light stone plaster texture, subtle recessed lighting glow, clean modern residential craftsmanship, ultra-soft depth of field, high-key editorial lighting, no text, no people, 8k",
} as const;

export const TRUST_HIGHLIGHTS = [
  {
    label: "Primary Service Areas",
    value: "Odessa & Midland, TX",
    detail: "Based at 804 W 31st St, Odessa, TX 79764",
  },
  {
    label: "On-Site Consultations",
    value: "FREE ESTIMATES",
    detail: "Clear written scope with zero obligation",
  },
  {
    label: "Bilingual Service",
    value: "Hablamos Español",
    detail: "English & Español • Cotizaciones Gratis",
  },
  {
    label: "Full-Scope Craft",
    value: "8 Core Specialties",
    detail: "Remodeling, Kitchens, Baths, Drywall, Paint, Flooring & Additions",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "general-remodeling",
    title: "General Remodeling",
    shortTitle: "General Remodeling",
    projectCategory: "General Remodeling",
    tagline: "Complete interior and exterior home transformations tailored to Odessa & Midland living.",
    summary:
      "Full-home renovations, layout updates, structural repairs, trim carpentry, and turnkey upgrades delivered on schedule across Odessa and Midland, TX.",
    description:
      "Whether you are updating an older Odessa residence or modernizing a home in Midland, our General Remodeling service handles every phase under one roof—demolition, framing adjustments, drywall, painting, flooring, trim, and fixture installation with clean daily job-site standards.",
    timeline: "3 – 10 Weeks (Scope Dependent)",
    priceRangeHint: "Free On-Site Estimate",
    estimatorBaseMin: 8000,
    estimatorBaseMax: 45000,
    image: {
      url: "/images/services/ai-general-remodeling.jpg",
      localPath: "/images/services/ai-general-remodeling.jpg",
      alt: "General home remodeling and open-concept interior renovation in Odessa and Midland, TX",
      objectPosition: "object-center",
    },
    deliverables: [
      "Full-room or whole-home interior renovations",
      "Load-bearing & non-load-bearing wall modifications",
      "Baseboards, crown molding, doors & trim carpentry",
      "Drywall, texture, interior/exterior painting & flooring",
      "Fixture, lighting & hardware upgrades",
    ],
    idealFor: [
      "Homeowners modernizing dated interiors in Odessa or Midland",
      "Investment properties & pre-sale home refreshes",
      "Open-concept living room and dining room conversions",
    ],
    processSteps: [
      {
        step: "01",
        title: "Free On-Site Walkthrough",
        description:
          "We inspect your home in Odessa or Midland, take measurements, and review your remodeling priorities.",
      },
      {
        step: "02",
        title: "Written Scope & Material Plan",
        description:
          "You receive a clear free estimate detailing labor, finishes, and timeline.",
      },
      {
        step: "03",
        title: "Clean Remodeling Execution",
        description:
          "Our crew protects your living spaces, completes framing and finish trades, and cleans up daily.",
      },
      {
        step: "04",
        title: "Final Walkthrough",
        description:
          "We inspect every room with you to make sure every detail meets your expectations.",
      },
    ],
    faqs: [
      {
        id: "gen-remodel-1",
        category: "General & Estimates",
        question: "Do you handle both small room updates and full-home remodels?",
        leadAnswer:
          "Yes—we handle single-room renovations as well as complete whole-home remodeling across Odessa and Midland, TX.",
        details:
          "From updating living areas and bedrooms to multi-room structural and finish upgrades, we tailor the scope to your budget and timeline.",
      },
    ],
  },
  {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    shortTitle: "Kitchens",
    projectCategory: "Kitchens",
    tagline: "Custom cabinetry, islands, countertops, tile backsplashes, and modern lighting.",
    summary:
      "Functional, durable kitchen remodels built for everyday family cooking and entertaining—featuring cabinets, quartz or granite countertops, tile, and lighting.",
    description:
      "Your kitchen is the heart of the home. We remodel Odessa and Midland kitchens from the studs out or with targeted cabinet, countertop, backsplash, flooring, and lighting upgrades so you get better storage, workflow, and lasting value.",
    timeline: "3 – 7 Weeks",
    priceRangeHint: "Free On-Site Estimate",
    estimatorBaseMin: 12000,
    estimatorBaseMax: 42000,
    image: {
      url: "/images/services/ai-kitchen.jpg",
      localPath: "/images/services/ai-kitchen.jpg",
      alt: "Completed oak cabinet kitchen remodel with white subway tile backsplash in Odessa, TX",
      objectPosition: "object-center",
    },
    deliverables: [
      "Cabinet installation, refacing & custom kitchen islands",
      "Quartz, granite & butcher-block countertop prep & install",
      "Ceramic & porcelain tile backsplashes",
      "Under-cabinet, recessed & pendant lighting upgrades",
      "Sink, faucet, garbage disposal & appliance hookups",
    ],
    idealFor: [
      "Dated kitchens needing better layout and island seating",
      "Homeowners upgrading cabinets, counters, and tile flooring",
      "Opening kitchen walls into living and dining spaces",
    ],
    processSteps: [
      {
        step: "01",
        title: "Kitchen Layout & Free Estimate",
        description:
          "We measure your kitchen, check plumbing and electrical locations, and provide a free written estimate.",
      },
      {
        step: "02",
        title: "Cabinet & Surface Selections",
        description:
          "Finalize cabinet style, countertops, backsplash tile, and flooring before demo begins.",
      },
      {
        step: "03",
        title: "Demo, Rough-In & Installation",
        description:
          "Efficient demolition, drywall/electrical prep, cabinet setting, countertop templating, and tile work.",
      },
      {
        step: "04",
        title: "Trim, Paint & Final Check",
        description:
          "Finish plumbing, lighting test, paint touch-ups, and final homeowner walkthrough.",
      },
    ],
    faqs: [
      {
        id: "kitchen-1",
        category: "Kitchens & Bathrooms",
        question: "How long does a kitchen remodel usually take in Odessa or Midland?",
        leadAnswer:
          "Most kitchen remodels take 3 to 7 weeks depending on whether walls are moved and cabinet lead times.",
        details:
          "We coordinate material deliveries ahead of demolition to keep your kitchen downtime as short as possible.",
      },
    ],
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    shortTitle: "Bathrooms",
    projectCategory: "Bathrooms",
    tagline: "Walk-in tiled showers, vanities, waterproofing, and spa-grade finishes.",
    summary:
      "Watertight walk-in showers, tub-to-shower conversions, custom tile, vanities, plumbing fixtures, and moisture-resistant drywall & paint.",
    description:
      "From primary bath suites to guest and hall bathrooms, we build clean, moisture-protected bathrooms built to handle daily use. Every shower pan and wet wall is properly waterproofed before precision tile setting.",
    timeline: "2 – 4 Weeks",
    priceRangeHint: "Free On-Site Estimate",
    estimatorBaseMin: 6500,
    estimatorBaseMax: 24000,
    image: {
      url: "/images/services/ai-bathroom.jpg",
      localPath: "/images/services/ai-bathroom.jpg",
      alt: "Luxury bathroom remodel with LED mirror, vessel sinks, and marble walk-in shower in Midland, TX",
      objectPosition: "object-center",
    },
    deliverables: [
      "Tub-to-walk-in-shower conversions & custom niches",
      "Waterproofing membranes & sloped shower pans",
      "Porcelain & ceramic wall and floor tile installation",
      "Vanity, mirror, toilet & exhaust fan upgrades",
      "Moisture-resistant drywall (greenboard) & satin paint",
    ],
    idealFor: [
      "Replacing old fiberglass tubs with custom tiled walk-in showers",
      "Updating primary bathrooms with double vanities and modern tile",
      "Fixing water-damaged subfloors, drywall, and grout",
    ],
    processSteps: [
      {
        step: "01",
        title: "On-Site Inspection & Free Quote",
        description:
          "We inspect plumbing, subfloor condition, and layout to give an accurate free estimate.",
      },
      {
        step: "02",
        title: "Tile & Fixture Alignment",
        description:
          "Confirm tile patterns, niche placement, vanity size, and shower hardware.",
      },
      {
        step: "03",
        title: "Waterproofing & Precision Tile",
        description:
          "Install backer board, waterproofing, custom tile, grout, and vanity/plumbing fixtures.",
      },
      {
        step: "04",
        title: "Seal, Test & Handover",
        description:
          "Test all drains, valves, and ventilation before final clean-up and walkthrough.",
      },
    ],
    faqs: [
      {
        id: "bath-1",
        category: "Kitchens & Bathrooms",
        question: "Can you convert an old bathtub into a walk-in tiled shower?",
        leadAnswer:
          "Yes—tub-to-shower conversions are one of our most requested services in Odessa and Midland, TX.",
        details:
          "We remove the old tub, update the drain and valve if needed, waterproof the enclosure, and install custom tile with built-in shampoo niches.",
      },
    ],
  },
  {
    slug: "drywall",
    title: "Drywall / Tablaroca",
    shortTitle: "Drywall / Tablaroca",
    projectCategory: "Drywall & Painting",
    tagline: "Hanging, taping, floating, texture matching, and seamless sheetrock repair.",
    summary:
      "Clean sheetrock hanging, tape and float (Level 4/5), orange peel, knockdown, and smooth-wall finishes for new rooms, garages, and repairs.",
    description:
      "Great paint starts with great drywall. Our crew hangs, tapes, floats, and textures sheetrock (tablaroca) with crisp corners and seamless patch blending—whether for a full home addition, garage conversion, or ceiling and wall repair.",
    timeline: "2 – 7 Days",
    priceRangeHint: "Free On-Site Estimate",
    estimatorBaseMin: 1200,
    estimatorBaseMax: 9500,
    image: {
      url: "/images/services/ai-drywall.jpg",
      localPath: "/images/services/ai-drywall.jpg",
      alt: "Interior drywall, wall prep, and ceiling finish work in Odessa, TX",
      objectPosition: "object-center",
    },
    deliverables: [
      "New sheetrock / tablaroca installation (walls & ceilings)",
      "Tape, float, corner bead & sanding for smooth seams",
      "Texture matching (orange peel, knockdown, skip trowel, smooth)",
      "Moisture-resistant & fire-rated drywall where required",
      "Hole, crack & water-damage drywall patching",
    ],
    idealFor: [
      "New rooms, home additions, and garage conversions",
      "Ceiling texture removal (popcorn removal) and re-texturing",
      "Seamless repairs after plumbing, electrical, or storm damage",
    ],
    processSteps: [
      {
        step: "01",
        title: "Wall & Ceiling Assessment",
        description:
          "We measure square footage, check framing, and match existing wall textures.",
      },
      {
        step: "02",
        title: "Board Hanging & Corner Bead",
        description:
          "Hang sheetrock tightly with proper fastener spacing and straight metal/vinyl corners.",
      },
      {
        step: "03",
        title: "Multi-Coat Mud, Sand & Texture",
        description:
          "Apply tape and progressive mud coats, sand smooth, and spray or hand-apply matching texture.",
      },
      {
        step: "04",
        title: "Prime-Ready Inspection",
        description:
          "Check under work lights for a clean, paint-ready surface and sweep the work area.",
      },
    ],
    faqs: [
      {
        id: "drywall-1",
        category: "Drywall, Painting & Flooring",
        question: "Can you match my existing wall texture after a repair or remodel?",
        leadAnswer:
          "Yes—we match orange peel, knockdown, skip-trowel, and smooth finishes so repairs blend seamlessly.",
        details:
          "We feather compounds wide and test texture density before priming and painting.",
      },
    ],
  },
  {
    slug: "painting",
    title: "Painting",
    shortTitle: "Painting",
    projectCategory: "Drywall & Painting",
    tagline: "Crisp interior and exterior painting with thorough prep and durable finishes.",
    summary:
      "Interior walls, ceilings, cabinets, trim, and exterior stucco, brick, or siding painted with thorough prep, caulking, and durable coatings.",
    description:
      "Odessa and Midland homes face intense sun, wind, and dust. We never skip prep—every exterior and interior paint job includes surface cleaning, scraping, caulking, priming, and even coats of quality paint for sharp lines and lasting color.",
    timeline: "2 – 7 Days",
    priceRangeHint: "Free On-Site Estimate",
    estimatorBaseMin: 1500,
    estimatorBaseMax: 11000,
    image: {
      url: "/images/services/ai-painting.jpg",
      localPath: "/images/services/ai-painting.jpg",
      alt: "Interior cabinet and wall painting preparation with clean masking in Midland, TX",
      objectPosition: "object-center",
    },
    deliverables: [
      "Interior walls, ceilings, doors, baseboards & crown molding",
      "Exterior siding, stucco, trim, fascia & front doors",
      "Surface prep: patching, sanding, caulking & stain-blocking primer",
      "Cabinet painting and enamel trim finishes",
      "Full floor, furniture & landscaping masking protection",
    ],
    idealFor: [
      "Refreshing interiors before moving in or listing a home",
      "Sun-faded exteriors in Odessa and Midland needing UV protection",
      "Pairing fresh paint right after drywall or remodeling work",
    ],
    processSteps: [
      {
        step: "01",
        title: "Color & Surface Walkthrough",
        description:
          "We inspect surfaces, note repairs needed, and provide a free written quote.",
      },
      {
        step: "02",
        title: "Masking, Patching & Priming",
        description:
          "Cover floors and fixtures, fill nail holes and cracks, caulk trim, and spot-prime.",
      },
      {
        step: "03",
        title: "Precision Finish Coats",
        description:
          "Cut sharp ceiling and trim lines and apply uniform coats for rich, even coverage.",
      },
      {
        step: "04",
        title: "Touch-Ups & Clean-Up",
        description:
          "Remove masking, reinstall outlet covers, and walk every room with you.",
      },
    ],
    faqs: [
      {
        id: "paint-1",
        category: "Drywall, Painting & Flooring",
        question: "Do you handle both interior and exterior house painting?",
        leadAnswer:
          "Yes—we paint interiors, exteriors, trim, doors, and garages across Odessa and Midland, TX.",
        details:
          "We use weather-resistant exterior coatings and low-VOC interior paints.",
      },
    ],
  },
  {
    slug: "flooring",
    title: "Flooring (Tile, Vinyl & Laminate)",
    shortTitle: "Flooring",
    projectCategory: "Flooring",
    tagline: "Precision tile, luxury vinyl plank (LVP), and laminate flooring installation.",
    summary:
      "Level subfloor prep and clean installation of porcelain/ceramic tile, waterproof vinyl plank, and durable laminate with matching trim and transitions.",
    description:
      "Great floors tie a whole home together. We remove old carpet or damaged flooring, level subfloors, and install porcelain or ceramic tile, waterproof luxury vinyl plank (LVP), or laminate with tight joints, straight grout lines, and clean baseboards.",
    timeline: "2 – 6 Days",
    priceRangeHint: "Free On-Site Estimate",
    estimatorBaseMin: 2500,
    estimatorBaseMax: 15000,
    image: {
      url: "/images/services/ai-flooring.jpg",
      localPath: "/images/services/ai-flooring.jpg",
      alt: "Marble-look porcelain tile flooring installed across living space in Odessa, TX",
      objectPosition: "object-center",
    },
    deliverables: [
      "Porcelain & ceramic floor tile installation (including wood-look tile)",
      "Waterproof Luxury Vinyl Plank (LVP) & SPC flooring",
      "Laminate flooring with underlayment & sound barrier",
      "Old flooring demo, haul-away & subfloor leveling",
      "Quarter-round, baseboards & door threshold transitions",
    ],
    idealFor: [
      "Replacing worn carpet with easy-to-clean tile or vinyl plank",
      "Seamless whole-home flooring runs across living rooms, halls & bedrooms",
      "Kitchens, bathrooms, and high-traffic family areas",
    ],
    processSteps: [
      {
        step: "01",
        title: "Measurement & Subfloor Check",
        description:
          "We measure rooms accurately and check slab or wood subfloor flatness for a free estimate.",
      },
      {
        step: "02",
        title: "Demo & Floor Leveling",
        description:
          "Remove old flooring, scrape adhesive, and grind or self-level uneven spots.",
      },
      {
        step: "03",
        title: "Tile, Vinyl or Laminate Install",
        description:
          "Lay out clean lines, maintain proper expansion gaps or grout spacing, and set every plank or tile.",
      },
      {
        step: "04",
        title: "Trim, Transitions & Clean-Up",
        description:
          "Install baseboards, shoe molding, and transition strips, then sweep and mop clean.",
      },
    ],
    faqs: [
      {
        id: "flooring-1",
        category: "Drywall, Painting & Flooring",
        question: "Which flooring types do you install?",
        leadAnswer:
          "We specialize in porcelain & ceramic tile, luxury vinyl plank (LVP), and laminate flooring.",
        details:
          "We also handle old carpet or tile tear-out, slab leveling, and new baseboards or quarter-round trim.",
      },
    ],
  },
  {
    slug: "home-additions",
    title: "Home Additions",
    shortTitle: "Additions",
    projectCategory: "Additions & Construction",
    tagline: "Room additions, garage conversions, master suites, and covered patio extensions.",
    summary:
      "Seamless room additions, extra bedrooms, expanded living spaces, and garage conversions built to match your home's roofline and exterior.",
    description:
      "Need more room without moving? We build bedroom additions, primary suite expansions, family rooms, garage conversions, and covered outdoor living extensions across Odessa and Midland—matching foundation, framing, roofing, siding, drywall, and interior finishes.",
    timeline: "6 – 14 Weeks",
    priceRangeHint: "Free On-Site Estimate",
    estimatorBaseMin: 25000,
    estimatorBaseMax: 95000,
    image: {
      url: "/images/services/ai-additions.jpg",
      localPath: "/images/services/ai-additions.jpg",
      alt: "Custom built-in walk-in closet addition with shelving and vinyl plank flooring in Odessa, TX",
      objectPosition: "object-center",
    },
    deliverables: [
      "Concrete slab & foundation tie-in",
      "Structural wood framing, roof tie-in & sheathing",
      "Exterior brick, stucco, or siding matching",
      "Windows, doors, insulation, drywall & painting",
      "Flooring, trim & electrical/HVAC coordination",
    ],
    idealFor: [
      "Growing families needing an extra bedroom or bathroom",
      "Garage-to-living-space conversions",
      "Expanding kitchens, dining rooms, or covered patios",
    ],
    processSteps: [
      {
        step: "01",
        title: "Site & Tie-In Walkthrough",
        description:
          "We evaluate your yard, roofline, and utilities to plan a practical addition and free estimate.",
      },
      {
        step: "02",
        title: "Foundation & Framing",
        description:
          "Pour engineered concrete footings/slab and frame walls and roof to tie cleanly into your home.",
      },
      {
        step: "03",
        title: "Weatherproofing & Rough-Ins",
        description:
          "Complete roofing, windows, exterior siding, insulation, and MEP rough-ins.",
      },
      {
        step: "04",
        title: "Drywall, Flooring & Finish",
        description:
          "Finish drywall, paint, flooring, and trim so the new space feels original to your home.",
      },
    ],
    faqs: [
      {
        id: "additions-1",
        category: "Additions & Construction",
        question: "Will a home addition match my existing house exterior and roofline?",
        leadAnswer:
          "Yes—we match roof pitch, siding, brick or stucco texture, and interior trim so the addition looks original.",
        details:
          "Every addition is planned around clean structural tie-ins and proper drainage away from your home.",
      },
    ],
  },
  {
    slug: "general-construction",
    title: "General Construction",
    shortTitle: "General Construction",
    projectCategory: "Additions & Construction",
    tagline: "Structural framing, concrete work, patios, porches, and ground-up builds.",
    summary:
      "Reliable residential and light-commercial construction—framing, concrete slabs, covered porches, exterior structures, and complete builds in Odessa and Midland, TX.",
    description:
      "Beyond interior remodeling, Hernandez remodeling odessa & midlan tx delivers solid structural and general construction work: concrete foundations and patios, wood and steel framing, covered porches, shops/garages, siding, and turnkey new builds.",
    timeline: "4 – 16 Weeks",
    priceRangeHint: "Free On-Site Estimate",
    estimatorBaseMin: 15000,
    estimatorBaseMax: 120000,
    image: {
      url: "/images/services/ai-construction.jpg",
      localPath: "/images/services/ai-construction.jpg",
      alt: "Precision tile leveling and general construction floor prep in Odessa, TX",
      objectPosition: "object-center",
    },
    deliverables: [
      "Structural framing, beams & roof structures",
      "Concrete slabs, walkways, driveways & patio pads",
      "Covered porches, pergolas & detached garages/shops",
      "Exterior siding, fascia, soffits & window installation",
      "Turnkey interior & exterior build-outs",
    ],
    idealFor: [
      "Homeowners building a detached garage, workshop, or covered patio",
      "Structural framing repairs and exterior rebuilds",
      "Small residential or commercial build-outs in Odessa & Midland",
    ],
    processSteps: [
      {
        step: "01",
        title: "Project Scope & Free Estimate",
        description:
          "We review your lot, plans, or structural goals and deliver a clear written estimate.",
      },
      {
        step: "02",
        title: "Site Prep & Foundation",
        description:
          "Grade, form, reinforce, and pour level concrete slabs and footings.",
      },
      {
        step: "03",
        title: "Framing & Exterior Envelope",
        description:
          "Build plumb, square framing, roof decking, weather barriers, and exterior finishes.",
      },
      {
        step: "04",
        title: "Final Inspection & Handover",
        description:
          "Complete finish details, clean the site, and walk the finished structure with you.",
      },
    ],
    faqs: [
      {
        id: "const-1",
        category: "Additions & Construction",
        question: "What types of general construction projects do you take on?",
        leadAnswer:
          "We handle concrete slabs, structural framing, covered patios, detached garages, exterior rebuilds, and turnkey residential construction.",
        details:
          "Call +1 432-308-1062 to schedule a free on-site walkthrough anywhere in Odessa or Midland, TX.",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-01-bath-suite",
    title: "Primary Bathroom Suite, Double Vanity & Hexagon Tile",
    category: "Bathrooms",
    serviceSlug: "bathroom-remodeling",
    location: "Odessa, TX",
    year: "2025",
    sqftOrScale: "155 Sq Ft • Primary Bath",
    duration: "3 Weeks",
    scopeSummary:
      "Complete bathroom renovation featuring a gray shaker double vanity, white framed mirror, matte black fixtures, hexagon floor tile, and frameless glass shower.",
    challenge:
      "Replacing an outdated layout with watertight framing, modern plumbing rough-ins, and precision hexagon tile alignment.",
    craftsmanshipSolution:
      "Waterproofed the shower enclosure, leveled the floor for large hexagon tiles, and installed custom matte-black hardware.",
    highlights: ["Double Vanity", "Hexagon Floor Tile", "Glass Shower"],
    image: {
      url: "/images/gallery/proj-01-bath-suite.jpeg",
      localPath: "/images/gallery/proj-01-bath-suite.jpeg",
      alt: "Completed primary bathroom suite with gray double vanity and hexagon tile floor in Odessa, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/proj-01-bath-suite.jpeg",
        localPath: "/images/gallery/proj-01-bath-suite.jpeg",
        alt: "Primary bathroom double vanity and hexagon floor tile",
      },
    ],
  },
  {
    id: "proj-02-navy-bath",
    title: "Navy Primary Bath, Soaking Tub & Marble Walk-In Shower",
    category: "Bathrooms",
    serviceSlug: "bathroom-remodeling",
    location: "Midland, TX",
    year: "2025",
    sqftOrScale: "180 Sq Ft • Primary Bath",
    duration: "4 Weeks",
    scopeSummary:
      "Full primary bath remodel with navy accent walls, white vanity with black stone top, marble-look tile floor, and glass-enclosed walk-in shower.",
    challenge:
      "Coordinating soaking tub surround tile, walk-in shower mosaic niche, and continuous floor tile lines.",
    craftsmanshipSolution:
      "Laid continuous porcelain marble-look flooring across the suite and framed a custom glass sliding shower enclosure.",
    highlights: ["Marble Tile", "Walk-In Shower", "Soaking Tub"],
    image: {
      url: "/images/gallery/proj-02-navy-bath.jpeg",
      localPath: "/images/gallery/proj-02-navy-bath.jpeg",
      alt: "Primary bathroom with navy walls, white vanity, and glass walk-in shower in Midland, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/proj-02-navy-bath.jpeg",
        localPath: "/images/gallery/proj-02-navy-bath.jpeg",
        alt: "Completed navy primary bathroom remodel in Midland, TX",
      },
    ],
  },
  {
    id: "proj-03-guest-bath",
    title: "Guest Bathroom Tub-Shower Tile & Vanity Upgrade",
    category: "Bathrooms",
    serviceSlug: "bathroom-remodeling",
    location: "Odessa, TX",
    year: "2025",
    sqftOrScale: "85 Sq Ft • Guest Bath",
    duration: "2 Weeks",
    scopeSummary:
      "Clean guest bathroom update with horizontal tiled tub surround, mosaic accent band, sliding glass doors, white vanity, and navy walls.",
    challenge:
      "Refreshing a compact guest bathroom with bright, durable surfaces and crisp paint contrast.",
    craftsmanshipSolution:
      "Installed moisture-resistant drywall, tiled the tub surround with a recessed niche, and sealed all edges cleanly.",
    highlights: ["Tiled Tub Surround", "Glass Doors", "Navy Paint"],
    image: {
      url: "/images/gallery/proj-03-guest-bath.jpeg",
      localPath: "/images/gallery/proj-03-guest-bath.jpeg",
      alt: "Guest bathroom remodel with tiled tub surround and glass doors in Odessa, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/proj-03-guest-bath.jpeg",
        localPath: "/images/gallery/proj-03-guest-bath.jpeg",
        alt: "Completed guest bathroom remodel in Odessa, TX",
      },
    ],
  },
  {
    id: "proj-04-stone-shower",
    title: "Custom Stone-Look Walk-In Shower & Pebble Floor",
    category: "Bathrooms",
    serviceSlug: "bathroom-remodeling",
    location: "Midland, TX",
    year: "2025",
    sqftOrScale: "70 Sq Ft • Walk-In Shower",
    duration: "2 Weeks",
    scopeSummary:
      "Custom walk-in shower featuring warm stone-look porcelain wall tile, river-pebble shower floor, recessed pebble niche, and matte black fixtures.",
    challenge:
      "Building an accessible, slip-resistant shower pan with seamless pebble-to-wall transitions.",
    craftsmanshipSolution:
      "Sloped a custom mortar bed, waterproofed all corners, and installed a matte-black grab bar and rainfall showerhead.",
    highlights: ["Pebble Floor", "Custom Niche", "Matte Black Hardware"],
    image: {
      url: "/images/gallery/proj-04-stone-shower.jpeg",
      localPath: "/images/gallery/proj-04-stone-shower.jpeg",
      alt: "Custom stone-look walk-in tile shower with pebble floor in Midland, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/proj-04-stone-shower.jpeg",
        localPath: "/images/gallery/proj-04-stone-shower.jpeg",
        alt: "Stone-look walk-in shower with pebble niche",
      },
    ],
  },
  {
    id: "proj-05-blue-island",
    title: "Two-Tone Kitchen Island, Marble Counters & Gold Pendants",
    category: "Kitchens",
    serviceSlug: "kitchen-remodeling",
    location: "Midland, TX",
    year: "2025",
    sqftOrScale: "360 Sq Ft • Open Kitchen",
    duration: "5 Weeks",
    scopeSummary:
      "Custom two-tone kitchen with royal-blue island cabinetry, white marble-veined countertops, farmhouse sink, patterned tile backsplash, and gold pendants.",
    challenge:
      "Refinishing and transforming dated wood cabinetry into a bright, durable focal point.",
    craftsmanshipSolution:
      "Sanded, wood-filled, primed, and sprayed cabinetry with durable enamel, paired with new tile backsplash and brass hardware.",
    highlights: ["Blue & White Cabinets", "Marble Counters", "Gold Pendants"],
    image: {
      url: "/images/gallery/proj-05-blue-island.jpeg",
      localPath: "/images/gallery/proj-05-blue-island.jpeg",
      alt: "Two-tone royal blue kitchen island and living space in Midland, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/proj-05-blue-island.jpeg",
        localPath: "/images/gallery/proj-05-blue-island.jpeg",
        alt: "Completed blue kitchen island and open living room",
      },
    ],
  },
  {
    id: "proj-06-oak-subway",
    title: "Oak Cabinetry, White Subway Tile & Epoxy Floor Kitchen",
    category: "Kitchens",
    serviceSlug: "kitchen-remodeling",
    location: "Odessa, TX",
    year: "2025",
    sqftOrScale: "280 Sq Ft • Kitchen Remodel",
    duration: "3 Weeks",
    scopeSummary:
      "Clean kitchen build featuring natural oak cabinets, crisp white subway tile backsplash with dark grout, black countertops, and speckled epoxy flooring.",
    challenge:
      "Converting a darker utility/kitchen space into a bright, modern cooking area.",
    craftsmanshipSolution:
      "Repainted walls and ceiling bright white, installed LED shop & recessed lighting, and set precision subway tile.",
    highlights: ["Subway Tile", "Oak Cabinets", "Epoxy Flooring"],
    image: {
      url: "/images/gallery/proj-06-oak-subway.jpeg",
      localPath: "/images/gallery/proj-06-oak-subway.jpeg",
      alt: "Oak cabinet kitchen with white subway tile backsplash in Odessa, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/proj-06-oak-subway.jpeg",
        localPath: "/images/gallery/proj-06-oak-subway.jpeg",
        alt: "Oak kitchen cabinets and subway tile backsplash",
      },
    ],
  },
];

export const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: "proj-07-living-tile",
    title: "Entryway & Open Living Room Marble-Look Porcelain Tile",
    category: "Flooring",
    serviceSlug: "flooring",
    location: "Odessa, TX",
    year: "2025",
    sqftOrScale: "1,400 Sq Ft • Whole Main Floor",
    duration: "5 Days",
    scopeSummary:
      "Seamless large-format marble-look porcelain tile installation running from the front entry through the living room and kitchen.",
    challenge:
      "Ensuring flat, lippage-free tile alignment across a wide open-concept concrete slab.",
    craftsmanshipSolution:
      "Leveled the concrete slab, used leveling clips throughout, and finished with crisp white baseboards.",
    highlights: ["Porcelain Tile", "Slab Leveling", "Clean Baseboards"],
    image: {
      url: "/images/gallery/proj-07-living-tile.jpeg",
      localPath: "/images/gallery/proj-07-living-tile.jpeg",
      alt: "Open living room and entryway with marble-look porcelain tile in Odessa, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/proj-07-living-tile.jpeg",
        localPath: "/images/gallery/proj-07-living-tile.jpeg",
        alt: "Completed marble-look porcelain tile living room",
      },
    ],
  },
  {
    id: "proj-08-fireplace-tile",
    title: "Living Room Fireplace Wall, Drywall, Paint & Tile Floor",
    category: "General Remodeling",
    serviceSlug: "general-remodeling",
    location: "Midland, TX",
    year: "2025",
    sqftOrScale: "650 Sq Ft • Living Room",
    duration: "2 Weeks",
    scopeSummary:
      "Full living room refresh featuring smooth drywall patching, neutral gray interior paint, white fireplace mantel, and glossy porcelain tile.",
    challenge:
      "Repairing wall mounts and unifying trim, ceiling, and flooring transitions across the main room.",
    craftsmanshipSolution:
      "Floated wall patches smooth, painted walls and trim evenly, and laid continuous porcelain tile.",
    highlights: ["Drywall & Paint", "Fireplace Mantel", "Porcelain Tile"],
    image: {
      url: "/images/gallery/proj-08-fireplace-tile.jpeg",
      localPath: "/images/gallery/proj-08-fireplace-tile.jpeg",
      alt: "Remodeled living room with fireplace, gray paint, and porcelain tile in Midland, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/proj-08-fireplace-tile.jpeg",
        localPath: "/images/gallery/proj-08-fireplace-tile.jpeg",
        alt: "Living room fireplace and porcelain tile floor",
      },
    ],
  },
  {
    id: "gal-02-kitchen-island-prep",
    title: "Kitchen Island Refinishing & Backsplash Update",
    category: "Kitchens",
    serviceSlug: "kitchen-remodeling",
    location: "Midland, TX",
    year: "2025",
    sqftOrScale: "300 Sq Ft • Kitchen",
    duration: "2 Weeks",
    scopeSummary:
      "Kitchen cabinet and island update with sage-green island finish, stone backsplash, and ceramic floor tile.",
    challenge: "Updating cabinet color contrast without replacing structurally sound boxes.",
    craftsmanshipSolution:
      "Refinished island cabinetry and aligned appliances and countertops cleanly.",
    highlights: ["Island Refinish", "Stone Backsplash", "Tile Floor"],
    image: {
      url: "/images/gallery/gal-02-kitchen-island-prep.jpeg",
      localPath: "/images/gallery/gal-02-kitchen-island-prep.jpeg",
      alt: "Kitchen remodel with dark cabinets and sage island in Midland, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-02-kitchen-island-prep.jpeg",
        localPath: "/images/gallery/gal-02-kitchen-island-prep.jpeg",
        alt: "Kitchen island and cabinet update",
      },
    ],
  },
  {
    id: "gal-03-hex-floor-grout",
    title: "Grouted Hexagon Porcelain Floor & Shower Curb",
    category: "Flooring",
    serviceSlug: "flooring",
    location: "Odessa, TX",
    year: "2025",
    sqftOrScale: "90 Sq Ft • Bath Floor",
    duration: "4 Days",
    scopeSummary:
      "Precision-grouted gray marble hexagon floor tile meeting a custom marble-tiled shower curb and pebble pan.",
    challenge: "Maintaining consistent narrow grout lines across angled hexagon edges.",
    craftsmanshipSolution:
      "Used leveling clips during set and grouted with stain-resistant dark gray grout.",
    highlights: ["Hexagon Tile", "Shower Curb", "Clean Grout Lines"],
    image: {
      url: "/images/gallery/gal-03-hex-floor-grout.jpeg",
      localPath: "/images/gallery/gal-03-hex-floor-grout.jpeg",
      alt: "Grouted hexagon floor tile and tiled shower curb in Odessa, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-03-hex-floor-grout.jpeg",
        localPath: "/images/gallery/gal-03-hex-floor-grout.jpeg",
        alt: "Hexagon bathroom floor tile",
      },
    ],
  },
  {
    id: "gal-04-double-vanity",
    title: "Gray Double Vanity, White Mirror & Matte Black Faucets",
    category: "Bathrooms",
    serviceSlug: "bathroom-remodeling",
    location: "Odessa, TX",
    year: "2025",
    sqftOrScale: "155 Sq Ft • Primary Bath",
    duration: "3 Weeks",
    scopeSummary:
      "Custom gray shaker double vanity with white quartz countertop, undermount sinks, matte black faucets, and framed mirror.",
    challenge: "Aligning dual plumbing drains and symmetrical mirror framing.",
    craftsmanshipSolution:
      "Set vanity level, sealed countertop backsplash, and trimmed mirror cleanly.",
    highlights: ["Double Vanity", "Quartz Top", "Matte Black Faucets"],
    image: {
      url: "/images/gallery/gal-04-double-vanity.jpeg",
      localPath: "/images/gallery/gal-04-double-vanity.jpeg",
      alt: "Gray double vanity with matte black faucets in Odessa, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-04-double-vanity.jpeg",
        localPath: "/images/gallery/gal-04-double-vanity.jpeg",
        alt: "Double vanity installation",
      },
    ],
  },
  {
    id: "gal-05-shower-tile-prep",
    title: "Large-Format Shower Wall Tile & Niche Framing",
    category: "Additions & Construction",
    serviceSlug: "general-construction",
    location: "Midland, TX",
    year: "2025",
    sqftOrScale: "60 Sq Ft • Shower Build",
    duration: "5 Days",
    scopeSummary:
      "Dark marble-look porcelain wall tiles set with leveling wedges and recessed shampoo niche framing.",
    challenge: "Keeping heavy large-format tiles perfectly plumb up to the ceiling.",
    craftsmanshipSolution:
      "Used full-contact thinset and mechanical tile leveling clips across every joint.",
    highlights: ["Large-Format Tile", "Leveling System", "Recessed Niche"],
    image: {
      url: "/images/gallery/gal-05-shower-tile-prep.jpeg",
      localPath: "/images/gallery/gal-05-shower-tile-prep.jpeg",
      alt: "Large-format shower wall tile installation with leveling clips in Midland, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-05-shower-tile-prep.jpeg",
        localPath: "/images/gallery/gal-05-shower-tile-prep.jpeg",
        alt: "Shower wall tile installation in progress",
      },
    ],
  },
  {
    id: "gal-06-navy-powder-room",
    title: "Navy Water Closet with White Cabinetry & Porcelain Tile",
    category: "Drywall & Painting",
    serviceSlug: "painting",
    location: "Odessa, TX",
    year: "2025",
    sqftOrScale: "45 Sq Ft • Water Closet",
    duration: "2 Days",
    scopeSummary:
      "Crisp navy wall paint, white upper storage cabinet, clean white baseboards, and marble-look floor tile.",
    challenge: "Sharp cut-in paint lines around tight upper cabinet and door trim.",
    craftsmanshipSolution:
      "Prepped walls smooth and applied two even coats of satin navy paint.",
    highlights: ["Satin Navy Paint", "White Trim", "Porcelain Tile"],
    image: {
      url: "/images/gallery/gal-06-navy-powder-room.jpeg",
      localPath: "/images/gallery/gal-06-navy-powder-room.jpeg",
      alt: "Navy painted water closet with white cabinet in Odessa, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-06-navy-powder-room.jpeg",
        localPath: "/images/gallery/gal-06-navy-powder-room.jpeg",
        alt: "Completed navy water closet",
      },
    ],
  },
  {
    id: "gal-07-open-living-before",
    title: "Open-Concept Living & Kitchen Before Navy Paint",
    category: "General Remodeling",
    serviceSlug: "general-remodeling",
    location: "Midland, TX",
    year: "2025",
    sqftOrScale: "1,100 Sq Ft • Living & Kitchen",
    duration: "1 Week",
    scopeSummary:
      "Open living-to-kitchen space after marble-look tile installation, prior to navy accent wall painting.",
    challenge: "Coordinating flooring completion ahead of interior wall color updates.",
    craftsmanshipSolution:
      "Protected new porcelain tile while preparing walls for two-tone paint.",
    highlights: ["Open Layout", "Porcelain Tile", "Paint Prep"],
    image: {
      url: "/images/gallery/gal-07-open-living-before.jpeg",
      localPath: "/images/gallery/gal-07-open-living-before.jpeg",
      alt: "Open living room and kitchen with gray walls and marble tile in Midland, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-07-open-living-before.jpeg",
        localPath: "/images/gallery/gal-07-open-living-before.jpeg",
        alt: "Open living room before accent paint",
      },
    ],
  },
  {
    id: "gal-10-bath-framing-demo",
    title: "Bathroom Ceiling Joists, Framing & Plumbing Demo",
    category: "Additions & Construction",
    serviceSlug: "general-construction",
    location: "Odessa, TX",
    year: "2025",
    sqftOrScale: "150 Sq Ft • Structural Rough-In",
    duration: "5 Days",
    scopeSummary:
      "Active demolition and structural framing phase exposing ceiling joists, shower plumbing walls, and subfloor.",
    challenge: "Replacing water-damaged drywall and re-routing shower mixing valves.",
    craftsmanshipSolution:
      "Stripped damaged materials to bare studs and rebuilt framing plumb and level.",
    highlights: ["Structural Demo", "Plumbing Rough-In", "Framing"],
    image: {
      url: "/images/gallery/gal-10-bath-framing-demo.jpeg",
      localPath: "/images/gallery/gal-10-bath-framing-demo.jpeg",
      alt: "Bathroom demolition and framing rough-in in Odessa, TX",
      objectPosition: "object-center",
    },
    galleryViews: [
      {
        url: "/images/gallery/gal-10-bath-framing-demo.jpeg",
        localPath: "/images/gallery/gal-10-bath-framing-demo.jpeg",
        alt: "Bathroom framing and plumbing rough-in",
      },
    ],
  },
];

export const BEFORE_AFTER_PAIRS: BeforeAfterItem[] = [
  {
    id: "ba-01-room",
    title: "Full Room Remodel: Framing & Drywall to Finished Tile & Paint",
    location: "Odessa, TX",
    category: "General Remodeling, Drywall & Flooring",
    summary:
      "Exposed wall framing, open ceiling electrical, and mid-install tile transformed into a finished room with deep green walls, crisp white trim, ceiling fan, recessed lights, and wood-look tile.",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    scopeHighlights: [
      "Wall framing & ceiling electrical rough-in",
      "Drywall hanging, taping & texture",
      "Deep green interior paint & white baseboards",
      "Completed wood-look porcelain tile floor",
    ],
    beforeImage: {
      url: "/images/gallery/ba-01-room-before.jpeg",
      localPath: "/images/gallery/ba-01-room-before.jpeg",
      alt: "Before: Room under construction with wall framing, open ceiling electrical, and tile work in Odessa, TX",
      objectPosition: "object-center",
    },
    afterImage: {
      url: "/images/gallery/ba-01-room-after.jpeg",
      localPath: "/images/gallery/ba-01-room-after.jpeg",
      alt: "After: Completed remodeled room with green walls, white trim, ceiling fan, and wood-look tile in Odessa, TX",
      objectPosition: "object-center",
    },
  },
  {
    id: "ba-03-shower",
    title: "Old Green Bath & Framing to Custom Walk-In Tile Shower",
    location: "Odessa, TX",
    category: "Bathroom Remodeling & Plumbing",
    summary:
      "Gutted shower framing and dated linoleum flooring rebuilt into a modern walk-in shower with mosaic accent strip, recessed niche, matte black column, and dark slate tile.",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    scopeHighlights: [
      "New shower pan & PEX valve rough-in",
      "Moisture-resistant drywall & taping",
      "Gray porcelain wall tile & mosaic niche",
      "Matte black shower fixture & slate floor",
    ],
    beforeImage: {
      url: "/images/gallery/ba-03-shower-before.jpeg",
      localPath: "/images/gallery/ba-03-shower-before.jpeg",
      alt: "Before: Bathroom framing, plumbing rough-in, and drywall prep in Odessa, TX",
      objectPosition: "object-center",
    },
    afterImage: {
      url: "/images/gallery/ba-03-shower-after.jpeg",
      localPath: "/images/gallery/ba-03-shower-after.jpeg",
      alt: "After: Completed custom walk-in shower with mosaic strip and black shower column in Odessa, TX",
      objectPosition: "object-center",
    },
  },
  {
    id: "ba-02-bath",
    title: "Primary Bathroom Gut to Frameless Glass Walk-In Shower",
    location: "Midland, TX",
    category: "Bathroom Remodeling & Tile",
    summary:
      "Bare studs, concrete slab, and PEX rough-in transformed into a waterproofed walk-in shower with dark marble tile, recessed hexagon niche, sliding glass door, and hexagon floor tile.",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    scopeHighlights: [
      "Stud-level demolition & PEX plumbing",
      "Waterproofing & sloped hexagon shower pan",
      "Large-format marble-look shower wall tile",
      "Frameless sliding glass door & dark paint",
    ],
    beforeImage: {
      url: "/images/gallery/ba-02-bath-before.jpeg",
      localPath: "/images/gallery/ba-02-bath-before.jpeg",
      alt: "Before: Gutted bathroom down to wall studs and PEX plumbing rough-in in Midland, TX",
      objectPosition: "object-center",
    },
    afterImage: {
      url: "/images/gallery/ba-02-bath-after.jpeg",
      localPath: "/images/gallery/ba-02-bath-after.jpeg",
      alt: "After: Completed walk-in tile shower with sliding glass door and hexagon tile floor in Midland, TX",
      objectPosition: "object-center",
    },
  },
  {
    id: "ba-04-kitchen",
    title: "Cabinet Priming & Prep to Royal-Blue & White Luxury Kitchen",
    location: "Midland, TX",
    category: "Kitchen Remodeling & Painting",
    summary:
      "Prepped and primed cabinetry and range hood transformed into a two-tone royal-blue and white kitchen with patterned backsplash, marble countertops, and gold pendant lights.",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    scopeHighlights: [
      "Wood filling, sanding & stain-block primer",
      "Two-tone royal-blue & crisp white enamel",
      "Patterned ceramic tile backsplash",
      "Marble-veined island & gold pendants",
    ],
    beforeImage: {
      url: "/images/gallery/ba-04-kitchen-before.jpeg",
      localPath: "/images/gallery/ba-04-kitchen-before.jpeg",
      alt: "Before: Kitchen cabinets and range hood primed and masked during remodel prep in Midland, TX",
      objectPosition: "object-center",
    },
    afterImage: {
      url: "/images/gallery/ba-04-kitchen-after.jpeg",
      localPath: "/images/gallery/ba-04-kitchen-after.jpeg",
      alt: "After: Completed royal-blue and white kitchen with patterned backsplash and marble island in Midland, TX",
      objectPosition: "object-center",
    },
  },
];

export const BEFORE_AFTER_COMPARISON: BeforeAfterItem = BEFORE_AFTER_PAIRS[0];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Free On-Site Estimate",
    subtitle: "Odessa & Midland • English & Español",
    description:
      "We visit your home in Odessa or Midland, TX to inspect the space, take accurate measurements, discuss your goals, and provide a free written estimate.",
    deliverables: [
      "On-site walkthrough & measurements",
      "Clear, honest Free Estimate (Cotización Gratis)",
      "Communication in English or Español",
    ],
  },
  {
    number: "02",
    title: "Scope, Materials & Schedule",
    subtitle: "Clear Plan Before Work Begins",
    description:
      "We align on exact materials—cabinets, tile, vinyl or laminate flooring, drywall texture, and paint colors—along with a realistic start date and milestone schedule.",
    deliverables: [
      "Material & finish confirmation",
      "Transparent pricing with no surprise add-ons",
      "Scheduled start date & daily work plan",
    ],
  },
  {
    number: "03",
    title: "Skilled Craftsmanship & Clean Site",
    subtitle: "Framing, Drywall, Paint, Tile & Finish Trades",
    description:
      "Our crew executes every phase—framing, drywall/tablaroca, waterproofing, tile, flooring, cabinetry, and painting—while protecting your furniture and cleaning up at the end of each day.",
    deliverables: [
      "Floors & adjacent rooms masked and protected",
      "Quality framing, drywall, flooring & finish work",
      "Daily job-site clean-up & progress updates",
    ],
  },
  {
    number: "04",
    title: "Final Walkthrough & Handover",
    subtitle: "Detail Check & Your Complete Satisfaction",
    description:
      "We walk through the finished project with you—checking doors, drawers, grout lines, paint edges, flooring transitions, and fixtures—so every detail is right.",
    deliverables: [
      "Room-by-room final inspection",
      "Touch-ups completed on the spot",
      "Direct support from our Odessa & Midland team",
    ],
  },
] as const;

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    id: "area-odessa",
    city: "Odessa",
    state: "TX",
    region: "Headquarters • Odessa, TX",
    isHeadquarters: true,
    headline: "Odessa, TX Remodeling, Drywall, Flooring & Additions",
    description:
      "Based at 804 W 31st St, Odessa, TX 79764, Hernandez remodeling odessa & midlan tx serves homeowners across Odessa with kitchen and bathroom remodeling, drywall/tablaroca, painting, tile/vinyl/laminate flooring, home additions, and general construction.",
    localFocus:
      "Fast local response across North, West, and Central Odessa neighborhoods with free on-site estimates.",
    popularProjects: [
      "Kitchen & bathroom remodeling",
      "Drywall / tablaroca & interior/exterior painting",
      "Tile, vinyl plank & laminate flooring",
      "Room additions & covered patios",
    ],
    serviceCities: ["Odessa, TX", "Midland, TX"],
    image: {
      url: "/images/areas/odessa-ai.jpg",
      localPath: "/images/areas/odessa-ai.jpg",
      alt: "Newly remodeled West Texas home exterior and front porch in Odessa, TX",
      objectPosition: "object-center",
    },
  },
  {
    id: "area-midland",
    city: "Midland",
    state: "TX",
    region: "Primary Service Area",
    headline: "Midland, TX Kitchens, Bathrooms, Flooring & General Construction",
    description:
      "Serving Midland homeowners with full-service remodeling, custom walk-in tile showers, modern kitchens, sheetrock and paint refreshes, waterproof LVP and tile flooring, and residential additions.",
    localFocus:
      "Durable exterior paint, level slab prep, and clean interior finishes.",
    popularProjects: [
      "Full kitchen & bath renovations",
      "Waterproof LVP, laminate & porcelain tile",
      "Interior & exterior painting & drywall repair",
      "Home additions & general construction",
    ],
    serviceCities: ["Odessa, TX", "Midland, TX"],
    image: {
      url: "/images/gallery/service-bathroom-remodeling.jpeg",
      localPath: "/images/gallery/service-bathroom-remodeling.jpeg",
      alt: "Luxury bathroom remodel with LED mirror and marble walk-in shower in Midland, TX",
      objectPosition: "object-center",
    },
  },
];

export const ALL_FAQS: FaqItem[] = [
  {
    id: "faq-free-estimates",
    category: "General & Estimates",
    question: "Do you offer free estimates in Odessa and Midland, TX?",
    leadAnswer:
      "Yes—we provide free, no-obligation on-site estimates in Odessa and Midland, TX.",
    details:
      "Call or text +1 432-308-1062 to schedule a convenient walkthrough at your home.",
  },
  {
    id: "faq-bilingual",
    category: "General & Estimates",
    question: "Do you speak Spanish (Hablamos Español)?",
    leadAnswer:
      "Yes—Hablamos Español. Our team communicates clearly in both English and Spanish from your free estimate to final walkthrough.",
    details:
      "We make sure every homeowner understands the scope of work, materials, and pricing before any work begins.",
  },
  {
    id: "faq-location",
    category: "General & Estimates",
    question: "Where are you located and what areas do you serve?",
    leadAnswer:
      "We are located at 804 W 31st St, Odessa, TX 79764, United States, and primarily serve Odessa, TX and Midland, TX.",
    details: "Our primary service areas are Odessa, TX and Midland, TX.",
  },
  {
    id: "faq-services-list",
    category: "General & Estimates",
    question: "What remodeling and construction services do you offer?",
    leadAnswer:
      "We handle General Remodeling, Kitchens, Bathrooms, Drywall / Tablaroca, Painting, Flooring (Tile, Vinyl, Laminate), Home Additions, and General Construction.",
    details:
      "Whether you need a single trade like drywall and paint or a complete kitchen, bath, or room addition, one crew handles it all.",
  },
  {
    id: "faq-kitchen-bath",
    category: "Kitchens & Bathrooms",
    question: "How long does a kitchen or bathroom remodel take?",
    leadAnswer:
      "Bathroom remodels typically take 2 to 4 weeks, and kitchen remodels take 3 to 7 weeks depending on layout changes and cabinet delivery.",
    details:
      "We plan material deliveries before demolition so your kitchen or bathroom is back in service as quickly as possible.",
  },
  {
    id: "faq-drywall-paint-flooring",
    category: "Drywall, Painting & Flooring",
    question: "Can you bundle drywall, painting, and flooring together?",
    leadAnswer:
      "Yes—bundling drywall/tablaroca, interior painting, and tile, vinyl, or laminate flooring saves time and keeps your project on one schedule.",
    details:
      "We complete drywall and texture first, paint walls and trim, and finish with level subfloor prep and clean flooring installation.",
  },
  {
    id: "faq-additions-construction",
    category: "Additions & Construction",
    question: "Do you build home additions, covered patios, and concrete slabs?",
    leadAnswer:
      "Yes—our Home Additions and General Construction services include concrete slabs, structural framing, roof tie-ins, siding, and complete interior finishes.",
    details:
      "Contact us at +1 432-308-1062 for a free on-site evaluation of your property.",
  },
];
