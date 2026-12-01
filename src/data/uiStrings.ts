import type { Language } from "@/context/LanguageContext";
import type { ProjectCategory } from "@/data/siteData";

export const UI_STRINGS = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      projects: "Projects",
      about: "About",
      process: "Process & FAQ",
      serviceAreas: "Service Areas",
      contact: "Contact",
      cta: "Request Free Estimate",
      viewAllServices: "View All 8 Services",
      topHours: "Odessa & Midland, TX • Free Estimates",
      callLabel: "Call",
      freeEstimates: "Free Estimate",
    },
    footer: {
      summary:
        "Trusted residential remodeling and general construction serving Odessa, TX and Midland, TX—specializing in kitchens, bathrooms, drywall/tablaroca, painting, tile/vinyl/laminate flooring, home additions, and general construction.",
      servicesTitle: "Our Services",
      exploreAllServices: "Explore All 8 Services",
      companyTitle: "Company & Areas",
      contactTitle: "Contact & Location",
      leaderLabel: "Service Team",
      scheduleBtn: "Schedule Free Estimate",
      rights: "All rights reserved.",
      viewMaps: "Google Maps",
    },
    home: {
      heroTitle:
        "Quality Remodeling & Construction in Odessa & Midland, TX.",
      heroSubtitle:
        "delivers General Remodeling, Kitchens, Bathrooms, Drywall / Tablaroca, Painting, Flooring (Tile, Vinyl & Laminate), Home Additions, and General Construction—with Free Estimates (Cotizaciones Gratis) in English & Español.",
      heroPrimaryCta: "Request Free Estimate",
      heroCallCta: "Call +1 432-308-1062",
      showcaseEyebrow: "Remodeling & Construction Projects",
      showcaseBtn: "Featured Work",
      servicesEyebrow: "Core Specialties",
      servicesHeading:
        "Remodeling, Kitchens, Bathrooms, Drywall, Painting, Flooring & Additions",
      servicesCompareLink: "Compare All 8 Services",
      explorePrefix: "Explore",
      freeEstimateLink: "Free Estimate →",
      portfolioEyebrow: "OUR RECENT PROJECTS",
      portfolioHeading: "Our Recent Projects in Odessa & Midland, TX",
      portfolioSubheading:
        "Filter our recent remodeling and construction projects by service or city (Odessa, TX & Midland, TX) and request a free estimate for a similar project.",
      portfolioAllLink: "Browse All Projects",
      baEyebrow: "Transformation Spotlight",
      baHeading: "Before & After Construction Comparison",
      processEyebrow: "How We Work",
      processHeading: "4-Step Process & Free On-Site Estimates",
      processLink: "Explore Detailed Process & FAQ",
      aboutEyebrow: "Craftsmanship & Integrity",
      aboutHeading: "Honest Estimates, Clean Job Sites & Lasting Finishes",
      aboutBody:
        "Great remodeling starts with solid prep, honest communication, and pride in every detail. Serving Odessa and Midland, TX from our base at 804 W 31st St, we handle framing, drywall, paint, tile, flooring, kitchens, baths, and additions in English & Español.",
      aboutBtn: "About Hernandez Remodeling",
      areasBtn: "Explore Odessa & Midland Areas",
      areasEyebrow: "Local Service Areas",
      areasHeading: "Serving Odessa, TX & Midland, TX",
      areasAllLink: "View All Service Areas",
      hqLabel: "Odessa Location",
      localProjectsLink: "Local Projects",
      faqEyebrow: "Homeowner Guidance",
      faqHeading: "Estimates, Timelines & Project FAQs",
      faqAllLink: "Search Full FAQ Knowledge Base",
      conciergeHeading: "Start Your Odessa or Midland Project With a Free Estimate",
      conciergeSubheading:
        "Call +1 432-308-1062 or use our 3-step Free Estimate Concierge to schedule your on-site walkthrough in English or Español.",
      directPhoneLabel: "Direct Phone",
      emailsLabel: "Service Region",
      hqTitle: "Odessa, TX Location",
      hoursTitle: "Business Hours",
      hoursDescription: "Call to confirm current business hours.",
      viewMapsListing: "View Google Maps Listing",
      getDirections: "Get Directions",
    },
    projects: {
      allLabel: "All",
      allLocationsLabel: "All Locations",
      filterByService: "Filter by Service",
      filterByLocation: "Filter by City",
      showing: "Showing",
      completedProject: "completed project",
      completedProjects: "completed projects",
      resetFilters: "Reset Filters",
      noMatchTitle: "No projects match that exact combination yet.",
      noMatchBody:
        "We offer all 8 remodeling and construction services in Odessa and Midland, TX—reset filters to view all projects.",
      showAllBtn: "Show All Projects",
      seeMoreBtn: "See More Projects",
      seeLessBtn: "Show Featured Only",
      moreBuildsSuffix: "More Projects",
      viewCaseStudy: "View Details",
      photosSuffix: "Photos",
      estimateSimilar: "Estimate Similar",
      caseStudyLabel: "Project Details",
      viewsLabel: "Views",
      completedLabel: "Completed",
      siteChallenge: "Project Challenge",
      solution: "Our Solution",
      scopeHighlights: "Scope Highlights",
      estimateModalBtn: "Estimate a Similar Project",
      exploreServiceBtn: "Explore Service Details",
      pageTitle: "Odessa & Midland Projects Gallery",
      pageSubtitle:
        "Filter our remodeling and construction work by category or city, and click any card to inspect details.",
      baEyebrow: "Side-by-Side Comparison",
      baHeading: "Interactive Before & After Transformation",
      ctaTitle: "Planning a Similar Project?",
      ctaBody:
        "Schedule a free on-site estimate in Odessa or Midland, TX.",
    },
    beforeAfter: {
      showBefore: "Show Before",
      halfHalf: "50%",
      showAfter: "Show After",
      estimateSimilar: "Estimate Similar",
    },
    estimator: {
      eyebrow: "Interactive Planning Helper",
      title: "Project Scope & Budget Range Estimator",
      badge: "Non-binding planning guide",
      step1: "1. Select Service",
      step2: "2. Project Size / Scope Depth",
      step3: "3. Material & Finish Standard",
      typicalLabel: "Typical:",
      permitsTitle:
        "Include Material Delivery & Full Prep Coordination",
      permitsSubtitle:
        "Leave checked if you want us to handle material staging and full surface prep",
      rangeEyebrow: "Estimated Odessa & Midland Planning Range",
      durationLabel: "Typical Duration:",
      useInForm: "Use in Estimate Form",
      disclaimer:
        "Final pricing depends on room dimensions, subfloor/wall condition, and selected materials—verified during your free on-site estimate.",
      scales: {
        compact: {
          label: "Focused / Single Room",
          desc: "Single bathroom, drywall/paint room, or compact flooring scope",
        },
        standard: {
          label: "Standard Residential",
          desc: "Full kitchen, primary bath, multi-room flooring/paint, or standard addition",
        },
        custom: {
          label: "Expanded / Whole-Home",
          desc: "Whole-home remodeling, large addition, structural framing, or multi-trade scope",
        },
      },
      finishes: {
        essential: {
          label: "Clean Standard Finish",
          desc: "Durable materials, crisp paint/drywall, strong value",
        },
        signature: {
          label: "Signature Remodel",
          desc: "Upgraded tile, LVP, custom cabinetry, quartz & modern fixtures",
        },
        architectural: {
          label: "Custom High-End",
          desc: "Custom walk-in tile showers, structural openings & premium finishes",
        },
      },
    },
    form: {
      heading: "Free Estimate Request",
      subheading:
        "Complete 3 quick steps for a free on-site estimate in Odessa or Midland, TX. Hablamos Español — Cotizaciones Gratis.",
      step1: "1. Service & City",
      step2: "2. Timeline & Scope",
      step3: "3. Your Contact",
      selectService: "Select Primary Service",
      selectCity: "Select City / Area",
      nextStep2: "Continue to Timeline & Scope",
      timelineLabel: "Target Project Timeline",
      timelines: [
        "As Soon As Possible",
        "Within 1–3 Months",
        "3–6 Months (Planning)",
        "6+ Months",
      ],
      languageLabel: "Preferred Consultation Language",
      notesLabel: "Project Scope & Details",
      back: "Back",
      nextStep3: "Continue to Contact Info",
      selectedLabel: "Selected:",
      nameLabel: "Full Name *",
      namePlaceholder: "Your full name",
      phoneLabel: "Phone Number *",
      emailLabel: "Email Address (Optional)",
      submit: "Request Free Estimate",
      errorRequired:
        "Please provide your full name and callback phone number so our team can schedule your free estimate.",
      confirmedEyebrow: "Free Estimate Request Received",
      thankYou: "Thank You,",
      confirmedBody:
        "Your free estimate inquiry has been prepared for Hernandez remodeling odessa & midlan tx.",
      summaryTitle: "Inquiry Summary",
      serviceSelected: "Service Selected",
      cityTimeline: "City & Timeline",
      callbackPhone: "Callback Phone",
      preferredLang: "Preferred Language",
      scopeNotes: "Scope Notes:",
      newInquiry: "Start New Estimate",
      directLine: "Direct line:",
    },
    servicesPage: {
      heroTitle:
        "General Remodeling, Kitchens, Bathrooms, Drywall, Painting, Flooring & Additions",
      heroSubtitle:
        "All 8 remodeling and general construction services handled by one dependable crew across Odessa, TX and Midland, TX—with Free Estimates (Cotizaciones Gratis).",
      typicalRange: "Typical Range:",
      scopeTitle: "Included Scope & Deliverables",
      exploreDetails: "Explore Details",
      requestEstimate: "Request Free Estimate",
      bottomTitle: "Planning Multiple Upgrades Together?",
      bottomBody:
        "Combine drywall, painting, tile or vinyl flooring, kitchen & bath remodeling, or a home addition under one schedule.",
      launchEstimator: "Launch Project Estimator",
    },
    serviceDetail: {
      requestPrefix: "Request Free",
      estimateSuffix: "Estimate",
      scopeEyebrow: "Scope Breakdown",
      scopeHeadingPrefix: "What's Included in Our",
      scopeHeadingSuffix: "Service",
      idealFor: "Ideal For Odessa & Midland Homeowners",
      benchmarkTitle: "Planning Benchmark",
      durationPrefix: "Typical Duration:",
      benchmarkNote:
        "Every home is unique. We provide an exact written scope after a free on-site walkthrough in English or Español.",
      execEyebrow: "Step-by-Step Execution",
      execHeadingPrefix: "How We Deliver",
      recentEyebrow: "Completed Examples",
      recentHeadingPrefix: "Recent",
      recentHeadingSuffix: "Projects",
      allProjectsLink: "All Completed Projects",
      faqEyebrowSuffix: "Answers",
      faqHeading: "Frequently Asked Questions",
      allServicesLabel: "All 8 Remodeling & Construction Services",
    },
    aboutPage: {
      heroTitle:
        "Quality Remodeling, Honest Pricing & Clean Craftsmanship in Odessa & Midland",
      heroSubtitle:
        "Based at 804 W 31st St, Odessa, TX 79764, Hernandez remodeling odessa & midlan tx serves homeowners in Odessa and Midland, TX.",
      execLabel: "Local Remodeling Team",
      execNote: "804 W 31st St, Odessa, TX 79764 • Free Estimates • Hablamos Español",
      whoEyebrow: "Who We Are",
      whoHeading:
        "One Dependable Crew for Remodeling, Drywall, Paint, Flooring & Additions",
      whoP1:
        "Homeowners deserve straightforward communication, fair pricing, and workmanship that holds up. At Hernandez remodeling odessa & midlan tx, we stay hands-on from the first free on-site walkthrough to the final cleanup.",
      whoP2:
        "From our Odessa location at 804 W 31st St, we serve Odessa and Midland with General Remodeling, Kitchens, Bathrooms, Drywall / Tablaroca, Painting, Flooring (Tile, Vinyl, Laminate), Home Additions, and General Construction.",
      cardTitle: "Business & Contact Details",
      licenseLabel: "Service Areas",
      leaderLabel: "Business Name",
      phoneLabel: "Direct Phone",
      emailLabel: "Language Support",
      officeLabel: "Odessa, TX Address",
      hoursLabel: "Business Hours",
      standardsEyebrow: "Our Standards",
      standardsHeading: "What Sets Our Crew Apart on Every Job",
      pillars: [
        {
          title: "Solid Prep & Structural Care",
          description:
            "We never cut corners on subfloor leveling, shower waterproofing, drywall taping, or exterior caulking and priming.",
        },
        {
          title: "8 Complete Trades Under One Roof",
          description:
            "General Remodeling, Kitchens, Bathrooms, Drywall/Tablaroca, Painting, Flooring (Tile, Vinyl, Laminate), Additions, and General Construction.",
        },
        {
          title: "FREE ESTIMATES • Cotizaciones Gratis",
          description:
            "Hablamos Español. We walk your property, answer questions clearly in English or Spanish, and provide a free written quote.",
        },
        {
          title: "Clean & Respectful Job Sites",
          description:
            "We mask off living areas, protect floors, keep tools organized, and sweep up at the end of every workday.",
        },
      ],
      bilingualHeading:
        "Clear Remodeling & Construction in English & Español",
      bilingualBody:
        "Every homeowner deserves to understand every detail of their project scope, materials, and timeline—whether you prefer English or Español.",
      bilingualBullets: [
        "Free on-site estimates in Odessa & Midland, TX",
        "Written scopes & clear communication",
      ],
      scheduleBtn: "Schedule Free Estimate",
    },
    processPage: {
      heroTitle: "Our 4-Step Remodeling & Construction Process",
      heroSubtitle:
        "A smooth remodel starts with an accurate free on-site estimate, clear material planning, and clean daily execution.",
      deliverablesLabel: "Key Phase Deliverables",
      faqEyebrow: "Searchable Knowledge Base",
      faqHeading: "Frequently Asked Questions",
      faqSubtitle:
        "Search or filter questions on free estimates, kitchens & baths, drywall/tablaroca, painting, flooring, and home additions.",
      ctaHeading: "Ready for Step 01: Your Free On-Site Estimate?",
      bookBtn: "Book Free Estimate",
    },
    serviceAreasPage: {
      heroTitle:
        "Odessa, TX Headquarters & Midland, TX Service Area",
      heroSubtitle:
        "From 804 W 31st St, Odessa, TX 79764, we serve Odessa, TX and Midland, TX.",
      hqBadge: "(HQ)",
      hqEyebrow: "Google Maps Location",
      localFocusLabel: "Local Project Focus",
      popularProjectsLabel: "Popular Local Projects",
      nearbyLabel: "Primary Service Areas",
      estimateIn: "Free Estimate in",
      browseProjects: "Browse Projects",
      bottomEyebrow: "Service Areas",
      bottomHeading:
        "Located Near Odessa or Midland, TX?",
      bottomBody:
        "We regularly take on remodeling, drywall, painting, flooring, additions, and general construction projects across the Odessa–Midland corridor.",
      checkAddressBtn: "Request Free Estimate",
    },
    contactPage: {
      heroTitle: "Free On-Site Estimates & Project Scope Estimator",
      heroSubtitle:
        "Call +1 432-308-1062 or request your free estimate online for General Remodeling, Kitchens, Bathrooms, Drywall/Tablaroca, Painting, Flooring, Additions, and General Construction in Odessa & Midland, TX.",
      phoneTitle: "Phone (Click to Call)",
      phoneSub: "FREE ESTIMATES • English & Español",
      emailsTitle: "Service Areas",
      leaderTitle: "Business & Location",
      hoursTitle: "Business Hours",
      hoursDescription: "Call to confirm current business hours.",
      mapsEyebrow: "Google Maps Listing",
      serviceAreasLabel: "Primary Service Areas:",
    },
    faq: {
      searchPlaceholder:
        "Search questions (e.g., free estimates, Spanish, flooring, drywall, kitchens)...",
      allCategory: "All",
      noResultsTitle: "No matching questions found.",
      noResultsBody:
        "Try clearing your search filter or call us directly at +1 432-308-1062.",
      categoryMap: {
        "General & Estimates": "General & Estimates",
        "Kitchens & Bathrooms": "Kitchens & Bathrooms",
        "Drywall, Painting & Flooring": "Drywall, Painting & Flooring",
        "Additions & Construction": "Additions & Construction",
      },
    },
    categoryLabels: {
      All: "All",
      "General Remodeling": "General Remodeling",
      Kitchens: "Kitchens",
      Bathrooms: "Bathrooms",
      "Drywall & Painting": "Drywall & Painting",
      Flooring: "Flooring",
      "Additions & Construction": "Additions & Construction",
    } as Record<"All" | ProjectCategory, string>,
  },
  es: {
    nav: {
      home: "Inicio",
      services: "Servicios",
      projects: "Proyectos",
      about: "Nosotros",
      process: "Proceso y FAQ",
      serviceAreas: "Áreas de Servicio",
      contact: "Contacto",
      cta: "Cotización Gratis",
      viewAllServices: "Ver los 8 Servicios",
      topHours: "Odessa y Midland, TX • Cotizaciones Gratis",
      callLabel: "Llamar",
      freeEstimates: "Cotización Gratis",
    },
    footer: {
      summary:
        "Remodelación residencial y construcción en general en Odessa, TX y Midland, TX—especialistas en cocinas, baños, drywall/tablaroca, pintura, pisos (tile, vinyl, laminado) y ampliaciones.",
      servicesTitle: "Nuestros Servicios",
      exploreAllServices: "Explorar los 8 Servicios",
      companyTitle: "Empresa y Áreas",
      contactTitle: "Contacto y Ubicación",
      leaderLabel: "Equipo de Servicio",
      scheduleBtn: "Agendar Cotización Gratis",
      rights: "Todos los derechos reservados.",
      viewMaps: "Google Maps",
    },
    home: {
      heroTitle:
        "Remodelación y Construcción de Calidad en Odessa y Midland, TX.",
      heroSubtitle:
        "realiza Remodelaciones Generales, Cocinas, Baños, Drywall / Tablaroca, Pintura, Pisos (Tile, Vinyl y Laminado), Ampliaciones y Construcción en General—con Cotizaciones Gratis en Inglés y Español.",
      heroPrimaryCta: "Solicitar Cotización Gratis",
      heroCallCta: "Llamar +1 432-308-1062",
      showcaseEyebrow: "Proyectos de Remodelación y Construcción",
      showcaseBtn: "Trabajos Destacados",
      servicesEyebrow: "Especialidades Principales",
      servicesHeading:
        "Remodelaciones, Cocinas, Baños, Tablaroca, Pintura, Pisos y Ampliaciones",
      servicesCompareLink: "Comparar los 8 Servicios",
      explorePrefix: "Explorar",
      freeEstimateLink: "Cotización Gratis →",
      portfolioEyebrow: "NUESTROS PROYECTOS RECIENTES",
      portfolioHeading: "Nuestros Proyectos Recientes en Odessa y Midland, TX",
      portfolioSubheading:
        "Filtre nuestros proyectos recientes de remodelación y construcción por servicio o ciudad (Odessa, TX y Midland, TX) y solicite una cotización gratis para un proyecto similar.",
      portfolioAllLink: "Ver Todos los Proyectos",
      baEyebrow: "Transformación Destacada",
      baHeading: "Comparación Antes y Después",
      processEyebrow: "Cómo Trabajamos",
      processHeading: "Proceso en 4 Pasos y Cotizaciones Gratis en Sitio",
      processLink: "Ver Proceso Detallado y Preguntas",
      aboutEyebrow: "Calidad y Compromiso",
      aboutHeading: "Presupuestos Honestos, Obra Limpia y Acabados Duraderos",
      aboutBody:
        "Una buena remodelación comienza con preparación sólida, comunicación honesta y orgullo en cada detalle. Desde 804 W 31st St en Odessa, TX, atendemos Odessa y Midland en Español e Inglés.",
      aboutBtn: "Sobre Hernandez Remodeling",
      areasBtn: "Explorar Odessa y Midland",
      areasEyebrow: "Presencia Local",
      areasHeading: "Atendiendo Odessa, TX y Midland, TX",
      areasAllLink: "Ver Todas las Áreas",
      hqLabel: "Ubicación en Odessa",
      localProjectsLink: "Proyectos Locales",
      faqEyebrow: "Guía para Propietarios",
      faqHeading: "Cotizaciones, Tiempos y Preguntas Frecuentes",
      faqAllLink: "Buscar en Todas las Preguntas",
      conciergeHeading: "Comience Su Proyecto en Odessa o Midland con Cotización Gratis",
      conciergeSubheading:
        "Llame al +1 432-308-1062 o use nuestro formulario en 3 pasos para agendar su visita gratis en sitio en Español o Inglés.",
      directPhoneLabel: "Teléfono Directo",
      emailsLabel: "Área de Servicio",
      hqTitle: "Ubicación en Odessa, TX",
      hoursTitle: "Horario de Atención",
      hoursDescription: "Llame para confirmar el horario actual.",
      viewMapsListing: "Ver en Google Maps",
      getDirections: "Cómo Llegar",
    },
    projects: {
      allLabel: "Todos",
      allLocationsLabel: "Todas las Ciudades",
      filterByService: "Filtrar por Servicio",
      filterByLocation: "Filtrar por Ciudad",
      showing: "Mostrando",
      completedProject: "proyecto terminado",
      completedProjects: "proyectos terminados",
      resetFilters: "Reiniciar Filtros",
      noMatchTitle: "Aún no hay proyectos con esa combinación exacta.",
      noMatchBody:
        "Ofrecemos los 8 servicios de remodelación y construcción en Odessa y Midland, TX—reinicie los filtros para ver todo.",
      showAllBtn: "Mostrar Todos",
      seeMoreBtn: "Ver Más Proyectos",
      seeLessBtn: "Ver Solo Destacados",
      moreBuildsSuffix: "Proyectos Adicionales",
      viewCaseStudy: "Ver Detalles",
      photosSuffix: "Fotos",
      estimateSimilar: "Cotizar Similar",
      caseStudyLabel: "Detalles del Proyecto",
      viewsLabel: "Vistas",
      completedLabel: "Terminado",
      siteChallenge: "Reto del Proyecto",
      solution: "Nuestra Solución",
      scopeHighlights: "Puntos Clave",
      estimateModalBtn: "Cotizar un Proyecto Similar",
      exploreServiceBtn: "Ver Detalles del Servicio",
      pageTitle: "Galería de Proyectos en Odessa y Midland",
      pageSubtitle:
        "Filtre nuestros proyectos recientes por servicio o ciudad y haga clic en cualquier tarjeta para ver más detalles.",
      baEyebrow: "Comparación Lado a Lado",
      baHeading: "Transformación Interactiva Antes y Después",
      ctaTitle: "¿Planea un Proyecto Similar?",
      ctaBody:
        "Agende su cotización gratis en sitio en Odessa o Midland, TX.",
    },
    beforeAfter: {
      showBefore: "Ver Antes",
      halfHalf: "50%",
      showAfter: "Ver Después",
      estimateSimilar: "Cotizar Similar",
    },
    estimator: {
      eyebrow: "Asistente Interactivo de Presupuesto",
      title: "Estimador de Alcance y Rango de Inversión",
      badge: "Guía referencial sin compromiso",
      step1: "1. Seleccione el Servicio",
      step2: "2. Tamaño / Alcance del Proyecto",
      step3: "3. Nivel de Materiales y Acabados",
      typicalLabel: "Típico:",
      permitsTitle:
        "Incluir Preparación Completa y Manejo de Materiales",
      permitsSubtitle:
        "Déjelo marcado si desea que coordinemos materiales y preparación total",
      rangeEyebrow: "Rango Estimado en Odessa y Midland",
      durationLabel: "Duración Típica:",
      useInForm: "Usar en Formulario de Cotización",
      disclaimer:
        "El precio final depende de medidas exactas, estado del subpiso/muros y materiales elegidos—verificado en su cotización gratis en sitio.",
      scales: {
        compact: {
          label: "Enfocado / Un Espacio",
          desc: "Un baño, tablaroca/pintura de cuarto o piso en área puntual",
        },
        standard: {
          label: "Residencial Estándar",
          desc: "Cocina completa, baño principal, pisos/pintura en varias áreas o ampliación estándar",
        },
        custom: {
          label: "Amplio / Casa Completa",
          desc: "Remodelación general completa, ampliación grande o varios oficios juntos",
        },
      },
      finishes: {
        essential: {
          label: "Acabado Estándar Limpio",
          desc: "Materiales durables, pintura/tablaroca limpia y excelente relación costo-valor",
        },
        signature: {
          label: "Remodelación Signature",
          desc: "Tile mejorado, vinyl LVP, gabinetes, cuarzo y llaves modernas",
        },
        architectural: {
          label: "Personalizado Premium",
          desc: "Regaderas walk-in a la medida, aperturas estructurales y acabados finos",
        },
      },
    },
    form: {
      heading: "Solicitud de Cotización Gratis",
      subheading:
        "Complete 3 pasos rápidos para su visita gratis en Odessa o Midland, TX. Hablamos Español — Cotizaciones Gratis.",
      step1: "1. Servicio y Ciudad",
      step2: "2. Plazo y Alcance",
      step3: "3. Su Contacto",
      selectService: "Seleccione Servicio Principal",
      selectCity: "Seleccione Ciudad / Área",
      nextStep2: "Continuar a Plazo y Alcance",
      timelineLabel: "Plazo Deseado",
      timelines: [
        "Lo Antes Posible",
        "En 1–3 Meses",
        "3–6 Meses (Planeación)",
        "6+ Meses",
      ],
      languageLabel: "Idioma Preferido",
      notesLabel: "Detalles del Proyecto",
      back: "Atrás",
      nextStep3: "Continuar a Contacto",
      selectedLabel: "Seleccionado:",
      nameLabel: "Nombre Completo *",
      namePlaceholder: "Su nombre completo",
      phoneLabel: "Número de Teléfono *",
      emailLabel: "Correo Electrónico (Opcional)",
      submit: "Solicitar Cotización Gratis",
      errorRequired:
        "Por favor ingrese su nombre completo y teléfono para agendar su cotización gratis.",
      confirmedEyebrow: "Solicitud de Cotización Gratis Lista",
      thankYou: "Gracias,",
      confirmedBody:
        "Su solicitud de cotización gratis está lista para Hernandez remodeling odessa & midlan tx.",
      summaryTitle: "Resumen de Solicitud",
      serviceSelected: "Servicio Seleccionado",
      cityTimeline: "Ciudad y Plazo",
      callbackPhone: "Teléfono",
      preferredLang: "Idioma Preferido",
      scopeNotes: "Notas del Alcance:",
      newInquiry: "Nueva Cotización",
      directLine: "Línea directa:",
    },
    servicesPage: {
      heroTitle:
        "Remodelaciones Generales, Cocinas, Baños, Tablaroca, Pintura, Pisos y Ampliaciones",
      heroSubtitle:
        "Los 8 servicios de remodelación y construcción en general con un solo equipo confiable en Odessa, TX y Midland, TX—con Cotizaciones Gratis.",
      typicalRange: "Rango Típico:",
      scopeTitle: "Alcance y Entregables Incluidos",
      exploreDetails: "Ver Detalles",
      requestEstimate: "Cotización Gratis",
      bottomTitle: "¿Planea Varios Trabajos Juntos?",
      bottomBody:
        "Combine tablaroca, pintura, pisos de tile o vinyl, cocina, baño o ampliación bajo un solo calendario.",
      launchEstimator: "Abrir Estimador de Proyecto",
    },
    serviceDetail: {
      requestPrefix: "Solicitar Cotización Gratis:",
      estimateSuffix: "",
      scopeEyebrow: "Desglose del Servicio",
      scopeHeadingPrefix: "Qué Incluye Nuestro Servicio de",
      scopeHeadingSuffix: "",
      idealFor: "Ideal para Propietarios en Odessa y Midland",
      benchmarkTitle: "Referencia de Planeación",
      durationPrefix: "Duración Típica:",
      benchmarkNote:
        "Cada casa es única. Entregamos un presupuesto exacto por escrito tras una visita gratis en Español o Inglés.",
      execEyebrow: "Ejecución Paso a Paso",
      execHeadingPrefix: "Cómo Realizamos",
      recentEyebrow: "Ejemplos Terminados",
      recentHeadingPrefix: "Proyectos Recientes de",
      recentHeadingSuffix: "",
      allProjectsLink: "Todos los Proyectos",
      faqEyebrowSuffix: "Respuestas",
      faqHeading: "Preguntas Frecuentes",
      allServicesLabel: "Los 8 Servicios de Remodelación y Construcción",
    },
    aboutPage: {
      heroTitle:
        "Remodelación de Calidad, Precios Honestos y Trabajo Limpio en Odessa y Midland",
      heroSubtitle:
        "Ubicados en 804 W 31st St, Odessa, TX 79764, Hernandez remodeling odessa & midlan tx atiende hogares en Odessa y Midland, TX.",
      execLabel: "Equipo Local de Remodelación",
      execNote: "804 W 31st St, Odessa, TX 79764 • Cotizaciones Gratis • Hablamos Español",
      whoEyebrow: "Quiénes Somos",
      whoHeading:
        "Un Solo Equipo Confiable para Remodelación, Tablaroca, Pintura, Pisos y Ampliaciones",
      whoP1:
        "Los propietarios merecen comunicación directa, precios justos y mano de obra que perdure. En Hernandez remodeling odessa & midlan tx cuidamos cada detalle desde la cotización gratis en sitio hasta la limpieza final.",
      whoP2:
        "Desde nuestra ubicación en 804 W 31st St en Odessa, atendemos Odessa y Midland con Remodelaciones Generales, Cocinas, Baños, Drywall / Tablaroca, Pintura, Pisos (tile, vinyl, laminado), Ampliaciones y Construcción en General.",
      cardTitle: "Información de Contacto y Ubicación",
      licenseLabel: "Áreas de Servicio",
      leaderLabel: "Nombre del Negocio",
      phoneLabel: "Teléfono Directo",
      emailLabel: "Idiomas",
      officeLabel: "Dirección en Odessa, TX",
      hoursLabel: "Horario",
      standardsEyebrow: "Nuestros Estándares",
      standardsHeading: "Lo Que Distingue a Nuestro Equipo en Obra",
      pillars: [
        {
          title: "Preparación Sólida y Cuidado Estructural",
          description:
            "Nunca recortamos pasos en nivelación de losas, impermeabilización de regaderas, floteo de tablaroca o sellado y primer.",
        },
        {
          title: "8 Especialidades en Un Solo Equipo",
          description:
            "Remodelaciones Generales, Cocinas, Baños, Drywall/Tablaroca, Pintura, Pisos (tile, vinyl, laminado), Ampliaciones y Construcción en General.",
        },
        {
          title: "COTIZACIONES GRATIS • Bilingüe",
          description:
            "Hablamos Español. Visitamos su propiedad, resolvemos dudas en Español o Inglés y entregamos presupuesto por escrito sin compromiso.",
        },
        {
          title: "Obra Limpia y Respetuosa",
          description:
            "Protegemos pisos y muebles, mantenemos herramientas ordenadas y barremos al terminar cada jornada.",
        },
      ],
      bilingualHeading:
        "Remodelación y Construcción Clara en Español e Inglés",
      bilingualBody:
        "Cada propietario merece entender cada detalle del alcance, los materiales y el calendario—ya sea en Español o Inglés.",
      bilingualBullets: [
        "Cotizaciones gratis en sitio en Odessa y Midland, TX",
        "Presupuestos claros y comunicación directa",
      ],
      scheduleBtn: "Agendar Cotización Gratis",
    },
    processPage: {
      heroTitle: "Nuestro Proceso de Remodelación y Construcción en 4 Pasos",
      heroSubtitle:
        "Una buena obra empieza con una cotización gratis precisa en sitio, planeación clara de materiales y ejecución limpia cada día.",
      deliverablesLabel: "Entregables Clave de la Etapa",
      faqEyebrow: "Base de Conocimiento",
      faqHeading: "Preguntas Frecuentes",
      faqSubtitle:
        "Busque o filtre preguntas sobre cotizaciones gratis, cocinas y baños, tablaroca, pintura, pisos y ampliaciones.",
      ctaHeading: "¿Listo para el Paso 01: Su Cotización Gratis en Sitio?",
      bookBtn: "Solicitar Cotización Gratis",
    },
    serviceAreasPage: {
      heroTitle:
        "Base en Odessa, TX y Servicio en Midland, TX",
      heroSubtitle:
        "Desde 804 W 31st St, Odessa, TX 79764, atendemos Odessa, TX y Midland, TX.",
      hqBadge: "(Sede)",
      hqEyebrow: "Ubicación en Google Maps",
      localFocusLabel: "Enfoque Local",
      popularProjectsLabel: "Proyectos Más Solicitados",
      nearbyLabel: "Áreas Principales de Servicio",
      estimateIn: "Cotización Gratis en",
      browseProjects: "Ver Proyectos",
      bottomEyebrow: "Áreas de Servicio",
      bottomHeading:
        "¿Su Propiedad Está en Odessa, Midland o Alrededores?",
      bottomBody:
        "Realizamos remodelaciones, tablaroca, pintura, pisos, ampliaciones y construcción en general en todo el corredor Odessa–Midland.",
      checkAddressBtn: "Solicitar Cotización Gratis",
    },
    contactPage: {
      heroTitle: "Cotizaciones Gratis en Sitio y Estimador de Alcance",
      heroSubtitle:
        "Llame al +1 432-308-1062 o solicite su cotización gratis en línea para Remodelaciones Generales, Cocinas, Baños, Drywall/Tablaroca, Pintura, Pisos, Ampliaciones y Construcción en General en Odessa y Midland, TX.",
      phoneTitle: "Teléfono (Tocar para Llamar)",
      phoneSub: "COTIZACIONES GRATIS • Inglés y Español",
      emailsTitle: "Áreas de Servicio",
      leaderTitle: "Negocio y Dirección",
      hoursTitle: "Horario de Atención",
      hoursDescription: "Llame para confirmar el horario actual.",
      mapsEyebrow: "Perfil de Google Maps",
      serviceAreasLabel: "Áreas Principales:",
    },
    faq: {
      searchPlaceholder:
        "Buscar preguntas (ej. cotización gratis, español, pisos, tablaroca, cocinas)...",
      allCategory: "Todas",
      noResultsTitle: "No se encontraron preguntas coincidentes.",
      noResultsBody:
        "Intente limpiar el filtro o llámenos directamente al +1 432-308-1062.",
      categoryMap: {
        "General & Estimates": "General y Cotizaciones",
        "Kitchens & Bathrooms": "Cocinas y Baños",
        "Drywall, Painting & Flooring": "Tablaroca, Pintura y Pisos",
        "Additions & Construction": "Ampliaciones y Construcción",
      },
    },
    categoryLabels: {
      All: "Todos",
      "General Remodeling": "Remodelaciones Generales",
      Kitchens: "Cocinas",
      Bathrooms: "Baños",
      "Drywall & Painting": "Drywall y Pintura",
      Flooring: "Pisos",
      "Additions & Construction": "Ampliaciones y Construcción",
    } as Record<"All" | ProjectCategory, string>,
  },
} as const;

export function getUiStrings(language: Language) {
  return UI_STRINGS[language];
}
