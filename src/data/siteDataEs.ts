import type { Language } from "@/context/LanguageContext";
import {
  ALL_FAQS,
  ARCHIVE_PROJECTS,
  BEFORE_AFTER_COMPARISON,
  BEFORE_AFTER_PAIRS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICE_AREAS,
  SERVICES,
  TRUST_HIGHLIGHTS,
  type BeforeAfterItem,
  type FaqItem,
  type ProjectItem,
  type ServiceAreaItem,
  type ServiceItem,
  type ServiceSlug,
} from "@/data/siteData";

export const TRUST_HIGHLIGHTS_ES = [
  {
    label: "Áreas de Servicio",
    value: "Odessa y Midland, TX",
    detail: "Ubicados en 804 W 31st St, Odessa, TX 79764",
  },
  {
    label: "Visitas en Sitio",
    value: "COTIZACIONES GRATIS",
    detail: "Presupuesto claro por escrito sin compromiso",
  },
  {
    label: "Atención Bilingüe",
    value: "Hablamos Español",
    detail: "Inglés y Español desde la cotización hasta la entrega",
  },
  {
    label: "8 Especialidades",
    value: "Trabajo Completo",
    detail: "Remodelaciones, Cocinas, Baños, Tablaroca, Pintura, Pisos y Ampliaciones",
  },
] as const;

export const SERVICES_ES_OVERRIDES: Record<
  ServiceSlug,
  Pick<
    ServiceItem,
    | "title"
    | "shortTitle"
    | "projectCategory"
    | "tagline"
    | "summary"
    | "description"
    | "timeline"
    | "deliverables"
    | "idealFor"
    | "processSteps"
    | "faqs"
  >
> = {
  "general-remodeling": {
    title: "Remodelaciones Generales",
    shortTitle: "Remodelaciones",
    projectCategory: "General Remodeling",
    tagline:
      "Transformaciones completas de interiores y exteriores para hogares en Odessa y Midland.",
    summary:
      "Renovaciones completas, cambios de distribución, carpintería, tablaroca, pintura, pisos y acabados entregados a tiempo en Odessa y Midland, TX.",
    description:
      "Ya sea que esté modernizando una casa en Odessa o renovando una propiedad en Midland, nuestro servicio de Remodelaciones Generales coordina todo en un solo equipo: demolición, ajustes de estructura, tablaroca, pintura, pisos, molduras e instalación de accesorios con limpieza diaria.",
    timeline: "3 – 10 Semanas (Según Alcance)",
    deliverables: [
      "Renovación completa de habitaciones o toda la casa",
      "Apertura de muros y cambios de distribución interior",
      "Zoclos, molduras, puertas y carpintería de acabado",
      "Tablaroca, textura, pintura interior/exterior y pisos",
      "Instalación de lámparas, llaves y accesorios modernos",
    ],
    idealFor: [
      "Propietarios que desean modernizar interiores en Odessa o Midland",
      "Casas de inversión o preparación para venta",
      "Conversión de sala y comedor a concepto abierto",
    ],
    processSteps: [
      {
        step: "01",
        title: "Visita y Cotización Gratis",
        description:
          "Visitamos su propiedad en Odessa o Midland, tomamos medidas y revisamos sus objetivos.",
      },
      {
        step: "02",
        title: "Alcance por Escrito y Materiales",
        description:
          "Recibe una cotización gratis clara con mano de obra, acabados y tiempos estimados.",
      },
      {
        step: "03",
        title: "Ejecución Limpia de Obra",
        description:
          "Protegemos sus áreas habitables, ejecutamos cada oficio y limpiamos al final de cada jornada.",
      },
      {
        step: "04",
        title: "Recorrido Final",
        description:
          "Revisamos cada habitación con usted para asegurar su total satisfacción.",
      },
    ],
    faqs: [
      {
        id: "gen-remodel-1-es",
        category: "General & Estimates",
        question: "¿Realizan tanto renovaciones de un cuarto como remodelaciones completas?",
        leadAnswer:
          "Sí—atendemos desde mejoras puntuales hasta remodelaciones integrales en Odessa y Midland, TX.",
        details:
          "Adaptamos el plan de trabajo a su presupuesto, tiempos y necesidades familiares.",
      },
    ],
  },
  "kitchen-remodeling": {
    title: "Cocinas (Kitchen Remodeling)",
    shortTitle: "Cocinas",
    projectCategory: "Kitchens",
    tagline:
      "Gabinetes a la medida, islas, cubiertas de cuarzo/granito, backsplash de tile e iluminación.",
    summary:
      "Remodelación funcional y duradera de cocinas con gabinetes, cubiertas, tile, pisos e iluminación moderna para familias en Odessa y Midland.",
    description:
      "La cocina es el corazón de su hogar. Remodelamos cocinas en Odessa y Midland desde la estructura o mediante renovación de gabinetes, cubiertas de cuarzo o granito, backsplash de cerámica/porcelana, pisos e iluminación.",
    timeline: "3 – 7 Semanas",
    deliverables: [
      "Instalación de gabinetes e islas centrales de cocina",
      "Cubiertas de cuarzo, granito o madera",
      "Backsplash de tile cerámico o porcelana",
      "Iluminación empotrada, colgante y bajo gabinete",
      "Instalación de tarja, llave mezcladora y conexiones",
    ],
    idealFor: [
      "Cocinas antiguas que necesitan mejor distribución e isla",
      "Actualización de gabinetes, cubiertas y pisos de tile",
      "Integración de cocina abierta hacia sala y comedor",
    ],
    processSteps: [
      {
        step: "01",
        title: "Diseño y Cotización Gratis",
        description:
          "Medimos su cocina, revisamos plomería y electricidad y entregamos su cotización gratis.",
      },
      {
        step: "02",
        title: "Selección de Gabinetes y Tile",
        description:
          "Confirmamos estilos de gabinetes, cubiertas, backsplash y pisos antes de iniciar.",
      },
      {
        step: "03",
        title: "Demolición e Instalación",
        description:
          "Demolición limpia, preparación eléctrica/plomería, montaje de gabinetes y tile.",
      },
      {
        step: "04",
        title: "Detalles y Entrega",
        description:
          "Pruebas de plomería, iluminación, retoques de pintura y recorrido final.",
      },
    ],
    faqs: [
      {
        id: "kitchen-1-es",
        category: "Kitchens & Bathrooms",
        question: "¿Cuánto tiempo toma remodelar una cocina en Odessa o Midland?",
        leadAnswer:
          "La mayoría de las remodelaciones de cocina toman de 3 a 7 semanas según cambios estructurales y gabinetes.",
        details:
          "Coordinamos la entrega de materiales antes de demoler para reducir el tiempo sin cocina.",
      },
    ],
  },
  "bathroom-remodeling": {
    title: "Baños (Bathroom Remodeling)",
    shortTitle: "Baños",
    projectCategory: "Bathrooms",
    tagline:
      "Regaderas walk-in con tile, impermeabilización completa, vanities y acabados duraderos.",
    summary:
      "Conversión de tina a regadera walk-in, tile de porcelana, impermeabilización profesional, vanities y tablaroca resistente a la humedad.",
    description:
      "Desde baños principales hasta baños de visitas, construimos baños limpios y protegidos contra la humedad. Cada regadera lleva membrana impermeabilizante y pendiente correcta antes de colocar el tile.",
    timeline: "2 – 4 Semanas",
    deliverables: [
      "Conversión de tina a regadera walk-in con nichos",
      "Membrana impermeabilizante y charola con pendiente",
      "Instalación de tile en muros y piso de baño",
      "Vanity, espejo, sanitario y extractor de humedad",
      "Tablaroca verde antihumedad y pintura lavable",
    ],
    idealFor: [
      "Reemplazar tinas viejas por regaderas modernas con tile",
      "Renovar baños principales con doble lavabo",
      "Reparar subpisos o muros dañados por humedad",
    ],
    processSteps: [
      {
        step: "01",
        title: "Inspección y Cotización Gratis",
        description:
          "Revisamos plomería, subpiso y distribución para entregar un estimado preciso.",
      },
      {
        step: "02",
        title: "Selección de Tile y Llaves",
        description:
          "Definimos diseño de tile, nichos, vanity y accesorios de regadera.",
      },
      {
        step: "03",
        title: "Impermeabilización y Tile",
        description:
          "Instalamos panel cementicio, impermeabilizante, tile, boquilla y muebles de baño.",
      },
      {
        step: "04",
        title: "Sellado y Pruebas",
        description:
          "Verificamos drenajes, válvulas y ventilación antes de entregar.",
      },
    ],
    faqs: [
      {
        id: "bath-1-es",
        category: "Kitchens & Bathrooms",
        question: "¿Pueden convertir mi tina vieja en una regadera walk-in de tile?",
        leadAnswer:
          "Sí—la conversión de tina a regadera walk-in es uno de nuestros trabajos más solicitados en Odessa y Midland.",
        details:
          "Retiramos la tina, actualizamos drenaje y válvula, impermeabilizamos y colocamos tile con nichos integrados.",
      },
    ],
  },
  drywall: {
    title: "Drywall / Tablaroca",
    shortTitle: "Drywall / Tablaroca",
    projectCategory: "Drywall & Painting",
    tagline:
      "Instalación de tablaroca, encintado, floteo, igualación de textura y reparaciones.",
    summary:
      "Colocación limpia de tablaroca (sheetrock), tape and float, textura orange peel o knockdown, acabado liso y parches invisibles.",
    description:
      "Una buena pintura empieza con una tablaroca bien trabajada. Instalamos, encintamos, floteamos y texturizamos tablaroca con esquinas rectas y parches que se integran perfectamente con el muro existente.",
    timeline: "2 – 7 Días",
    deliverables: [
      "Instalación de tablaroca nueva en muros y techos",
      "Encintado (tape & float), esquineros y lijado fino",
      "Igualación de textura (orange peel, knockdown, liso)",
      "Tablaroca antihumedad y resistente al fuego",
      "Reparación de huecos, grietas y daños por agua",
    ],
    idealFor: [
      "Cuartos nuevos, ampliaciones y conversiones de cochera",
      "Retiro de textura popcorn en techos y retexturizado",
      "Reparaciones limpias después de trabajos de plomería o electricidad",
    ],
    processSteps: [
      {
        step: "01",
        title: "Evaluación de Muros y Techos",
        description:
          "Medimos el área, revisamos el bastidor e identificamos la textura existente.",
      },
      {
        step: "02",
        title: "Colocación y Esquineros",
        description:
          "Fijamos la tablaroca con tornillería adecuada y esquineros rectos.",
      },
      {
        step: "03",
        title: "Floteo, Lijado y Textura",
        description:
          "Aplicamos capas progresivas de pasta, lijamos y aplicamos la textura deseada.",
      },
      {
        step: "04",
        title: "Revisión Lista para Pintar",
        description:
          "Inspeccionamos con luz rasante y dejamos el área barrida y limpia.",
      },
    ],
    faqs: [
      {
        id: "drywall-1-es",
        category: "Drywall, Painting & Flooring",
        question: "¿Pueden igualar la textura actual de mi pared después de una reparación?",
        leadAnswer:
          "Sí—igualamos orange peel, knockdown, skip-trowel y acabado liso para que no se note el parche.",
        details:
          "Desvanecemos la pasta ampliamente y probamos la textura antes de aplicar primer y pintura.",
      },
    ],
  },
  painting: {
    title: "Pintura (Painting)",
    shortTitle: "Pintura",
    projectCategory: "Drywall & Painting",
    tagline:
      "Pintura interior y exterior con preparación completa y acabados duraderos.",
    summary:
      "Pintura de muros interiores, techos, puertas, zoclos y fachadas exteriores de estuco, ladrillo o siding con líneas limpias y materiales duraderos.",
    description:
      "Las casas en Odessa y Midland enfrentan sol intenso y polvo. Por eso nunca saltamos la preparación: lavamos, raspamos, sellamos grietas con caulk, aplicamos primer y damos manos uniformes de pintura de calidad.",
    timeline: "2 – 7 Días",
    deliverables: [
      "Pintura interior de paredes, techos, puertas y zoclos",
      "Pintura exterior de estuco, siding, fascia y puertas",
      "Preparación: resane, lijado, caulk y primer sellador",
      "Pintura de gabinetes y esmalte en molduras",
      "Protección completa de pisos, muebles y ventanas",
    ],
    idealFor: [
      "Renovar interiores antes de mudarse o vender",
      "Proteger exteriores quemados por el sol en Odessa y Midland",
      "Combinar pintura fresca después de tablaroca o remodelación",
    ],
    processSteps: [
      {
        step: "01",
        title: "Recorrido y Cotización Gratis",
        description:
          "Revisamos superficies, resanes necesarios y colores para dar su presupuesto gratis.",
      },
      {
        step: "02",
        title: "Protección, Resane y Primer",
        description:
          "Cubrimos pisos y muebles, resanamos grietas, sellamos molduras y aplicamos primer.",
      },
      {
        step: "03",
        title: "Capas de Acabado",
        description:
          "Cortamos líneas limpias en techos y molduras y aplicamos manos uniformes.",
      },
      {
        step: "04",
        title: "Retoques y Limpieza",
        description:
          "Retiramos cintas y plásticos, reinstalamos tapas y revisamos cada espacio.",
      },
    ],
    faqs: [
      {
        id: "paint-1-es",
        category: "Drywall, Painting & Flooring",
        question: "¿Realizan pintura tanto interior como exterior?",
        leadAnswer:
          "Sí—pintamos interiores completos, fachadas exteriores, molduras, puertas y cocheras en Odessa y Midland.",
        details:
          "Usamos recubrimientos resistentes al sol para exterior y pinturas lavables para interior.",
      },
    ],
  },
  flooring: {
    title: "Pisos: Tile, Vinyl y Laminado",
    shortTitle: "Pisos",
    projectCategory: "Flooring",
    tagline:
      "Instalación precisa de tile de porcelana/cerámica, vinyl plank (LVP) y piso laminado.",
    summary:
      "Nivelación de subpiso e instalación profesional de tile, vinyl resistente al agua y laminado con zoclos y transiciones limpias.",
    description:
      "Un buen piso cambia toda la casa. Retiramos alfombra o piso viejo, nivelamos la losa de concreto o madera e instalamos tile de porcelana o cerámica, vinyl plank (LVP) a prueba de agua o laminado duradero con cortes exactos.",
    timeline: "2 – 6 Días",
    deliverables: [
      "Instalación de tile de porcelana y cerámica (incluye tipo madera)",
      "Vinyl Plank (LVP) y SPC resistente al agua",
      "Piso laminado con bajoalfombra aislante",
      "Retiro de piso anterior y nivelación de concreto",
      "Instalación de zoclos, quarter-round y transiciones",
    ],
    idealFor: [
      "Cambiar alfombra vieja por tile o vinyl fácil de limpiar",
      "Pisos continuos en sala, pasillos y recámaras",
      "Cocinas, baños y áreas de alto tráfico",
    ],
    processSteps: [
      {
        step: "01",
        title: "Medición y Revisión de Piso",
        description:
          "Medimos sus espacios y revisamos el nivel del concreto para darle una cotización gratis.",
      },
      {
        step: "02",
        title: "Demolición y Nivelación",
        description:
          "Retiramos piso viejo, limpiamos adhesivos y nivelamos desniveles.",
      },
      {
        step: "03",
        title: "Instalación de Tile, Vinyl o Laminado",
        description:
          "Trazamos líneas rectas y colocamos cada pieza con juntas y boquilla uniformes.",
      },
      {
        step: "04",
        title: "Zoclos y Limpieza",
        description:
          "Instalamos molduras, transiciones en puertas y dejamos el piso limpio.",
      },
    ],
    faqs: [
      {
        id: "flooring-1-es",
        category: "Drywall, Painting & Flooring",
        question: "¿Qué tipos de pisos instalan?",
        leadAnswer:
          "Instalamos tile (porcelana y cerámica), luxury vinyl plank (LVP) y piso laminado.",
        details:
          "También incluimos retiro de alfombra o piso existente, nivelación e instalación de zoclos.",
      },
    ],
  },
  "home-additions": {
    title: "Ampliaciones (Home Additions)",
    shortTitle: "Ampliaciones",
    projectCategory: "Additions & Construction",
    tagline:
      "Ampliaciones de recámaras, baños adicionales, conversión de cochera y patios techados.",
    summary:
      "Construcción de cuartos nuevos, recámaras principales, salas ampliadas y conversiones de cochera integradas al techo y fachada de su casa.",
    description:
      "¿Necesita más espacio sin mudarse? Construimos ampliaciones de recámaras, cuartos principales, áreas familiares y conversiones de cochera en Odessa y Midland—integrando losa, estructura, techo, fachada, tablaroca, pintura y pisos.",
    timeline: "6 – 14 Semanas",
    deliverables: [
      "Losa de concreto y unión con cimentación existente",
      "Estructura de madera y conexión limpia al techo",
      "Igualación exterior de ladrillo, estuco o siding",
      "Ventanas, puertas, aislamiento, tablaroca y pintura",
      "Pisos, molduras y coordinación eléctrica/clima",
    ],
    idealFor: [
      "Familias que necesitan una recámara o baño adicional",
      "Conversión de cochera en espacio habitable",
      "Ampliación de cocina, sala o patio techado",
    ],
    processSteps: [
      {
        step: "01",
        title: "Evaluación y Cotización Gratis",
        description:
          "Revisamos terreno, techo y servicios para planear su ampliación sin compromiso.",
      },
      {
        step: "02",
        title: "Cimentación y Estructura",
        description:
          "Colamos losa reforzada y levantamos muros y techo conectados a su vivienda.",
      },
      {
        step: "03",
        title: "Exterior e Instalaciones",
        description:
          "Cerramos techo, ventanas, fachada exterior, aislamiento y líneas interiores.",
      },
      {
        step: "04",
        title: "Tablaroca, Pisos y Acabados",
        description:
          "Terminamos tablaroca, pintura, pisos y detalles para que luzca original.",
      },
    ],
    faqs: [
      {
        id: "additions-1-es",
        category: "Additions & Construction",
        question: "¿La ampliación combinará con el techo y exterior actual de mi casa?",
        leadAnswer:
          "Sí—igualamos la caída del techo, textura exterior, ladrillo o siding y acabados interiores.",
        details:
          "Cuidamos la unión estructural y el desagüe pluvial alrededor de la nueva losa.",
      },
    ],
  },
  "general-construction": {
    title: "Construcción en General",
    shortTitle: "Construcción",
    projectCategory: "Additions & Construction",
    tagline:
      "Estructura, losas de concreto, porches techados, cocheras y obra completa.",
    summary:
      "Construcción residencial y ligera confiable: framing estructural, concreto, porches techados, estructuras exteriores y proyectos completos en Odessa y Midland, TX.",
    description:
      "Además de remodelaciones interiores, Hernandez remodeling odessa & midlan tx realiza construcción en general: losas y patios de concreto, framing de madera o acero, porches techados, talleres/cocheras y reconstrucciones completas.",
    timeline: "4 – 16 Semanas",
    deliverables: [
      "Framing estructural, vigas y techumbres",
      "Losas de concreto, banquetas y patios",
      "Porches techados, pérgolas y cocheras independientes",
      "Siding exterior, fascia, soffits e instalación de ventanas",
      "Construcción llave en mano interior y exterior",
    ],
    idealFor: [
      "Propietarios que construyen cochera, taller o porche techado",
      "Reparaciones estructurales y reconstrucción exterior",
      "Proyectos residenciales o comerciales ligeros en Odessa y Midland",
    ],
    processSteps: [
      {
        step: "01",
        title: "Alcance y Cotización Gratis",
        description:
          "Revisamos su terreno o planos y entregamos un presupuesto claro por escrito.",
      },
      {
        step: "02",
        title: "Preparación y Concreto",
        description:
          "Nivelamos, cimbramos, armamos varilla y colamos losas o zapatas.",
      },
      {
        step: "03",
        title: "Estructura y Envolvente",
        description:
          "Levantamos estructura a plomo y escuadra, techo y revestimiento exterior.",
      },
      {
        step: "04",
        title: "Inspección y Entrega",
        description:
          "Completamos acabados, limpiamos el sitio y realizamos el recorrido final.",
      },
    ],
    faqs: [
      {
        id: "const-1-es",
        category: "Additions & Construction",
        question: "¿Qué trabajos abarca su servicio de Construcción en General?",
        leadAnswer:
          "Incluye losas de concreto, framing estructural, porches techados, cocheras, reconstrucciones y obra completa.",
        details:
          "Llámenos al +1 432-308-1062 para agendar su cotización gratis en Odessa o Midland, TX.",
      },
    ],
  },
};

const PROJECTS_ES_OVERRIDES: Record<
  string,
  Partial<
    Pick<
      ProjectItem,
      | "title"
      | "sqftOrScale"
      | "duration"
      | "scopeSummary"
      | "challenge"
      | "craftsmanshipSolution"
      | "highlights"
    >
  >
> = {
  "proj-01-bath-suite": {
    title: "Baño Principal con Doble Vanity y Piso Hexagonal",
    sqftOrScale: "155 Pies² • Baño Principal",
    duration: "3 Semanas",
    scopeSummary:
      "Renovación completa con doble vanity gris shaker, espejo enmarcado blanco, llaves negro mate, piso hexagonal y regadera con puerta de vidrio.",
    highlights: ["Doble Vanity", "Piso Hexagonal", "Regadera de Vidrio"],
  },
  "proj-02-navy-bath": {
    title: "Baño Principal Azul Marino, Tina y Regadera de Mármol",
    sqftOrScale: "180 Pies² • Baño Principal",
    duration: "4 Semanas",
    scopeSummary:
      "Remodelación de baño principal con muros azul marino, vanity blanco con cubierta negra, piso tipo mármol y regadera walk-in con puerta de vidrio.",
    highlights: ["Tile Tipo Mármol", "Regadera Walk-In", "Tina Independiente"],
  },
  "proj-03-guest-bath": {
    title: "Baño de Visitas con Tile Horizontal y Puerta Corrediza",
    sqftOrScale: "85 Pies² • Baño de Visitas",
    duration: "2 Semanas",
    scopeSummary:
      "Actualización limpia con muro de tina en tile horizontal, franja de mosaico, puertas corredizas de vidrio, vanity blanco y pintura azul marino.",
    highlights: ["Tile en Tina", "Puertas de Vidrio", "Pintura Azul Marino"],
  },
  "proj-04-stone-shower": {
    title: "Regadera Walk-In Tipo Piedra y Piso de Piedra de Río",
    sqftOrScale: "70 Pies² • Regadera Walk-In",
    duration: "2 Semanas",
    scopeSummary:
      "Regadera walk-in a la medida con tile porcelana tono cálido, piso de piedra de río antideslizante, nicho empotrado y accesorios negro mate.",
    highlights: ["Piso de Piedra", "Nicho Empotrado", "Accesorios Negros"],
  },
  "proj-05-blue-island": {
    title: "Cocina Bicolor con Isla Azul Rey, Mármol y Lámparas Doradas",
    sqftOrScale: "360 Pies² • Cocina Abierta",
    duration: "5 Semanas",
    scopeSummary:
      "Cocina bicolor con isla azul rey, gabinetes superiores blancos, cubiertas tipo mármol, tarja farmhouse, backsplash decorativo y lámparas doradas.",
    highlights: ["Gabinetes Bicolor", "Cubierta Mármol", "Lámparas Doradas"],
  },
  "proj-06-oak-subway": {
    title: "Cocina de Roble, Backsplash Subway Blanco y Piso Epóxico",
    sqftOrScale: "280 Pies² • Remodelación de Cocina",
    duration: "3 Semanas",
    scopeSummary:
      "Cocina luminosa con gabinetes de roble natural, tile subway blanco con boquilla oscura, cubiertas negras y piso epóxico acabado granito.",
    highlights: ["Tile Subway", "Gabinetes de Roble", "Piso Epóxico"],
  },
  "proj-07-living-tile": {
    title: "Sala Abierta y Recibidor con Piso de Porcelana Tipo Mármol",
    sqftOrScale: "1,400 Pies² • Planta Principal",
    duration: "5 Días",
    scopeSummary:
      "Instalación continua de tile gran formato tipo mármol desde la entrada principal hasta sala y cocina, con zoclos blancos nuevos.",
    highlights: ["Tile de Porcelana", "Nivelación de Losa", "Zoclos Limpios"],
  },
  "proj-08-fireplace-tile": {
    title: "Sala con Chimenea, Tablaroca, Pintura Gris y Piso de Tile",
    sqftOrScale: "650 Pies² • Sala Principal",
    duration: "2 Semanas",
    scopeSummary:
      "Renovación completa de sala con resanes lisos de tablaroca, pintura gris neutra, repisa blanca de chimenea y piso de porcelana brillante.",
    highlights: ["Tablaroca y Pintura", "Chimenea", "Piso de Porcelana"],
  },
};

const ARCHIVE_PROJECTS_ES_OVERRIDES: Record<string, Partial<ProjectItem>> = {};

const BEFORE_AFTER_PAIRS_ES_TEXT: Record<
  string,
  Pick<BeforeAfterItem, "title" | "category" | "summary" | "scopeHighlights">
> = {
  "ba-01-room": {
    title: "Remodelación Completa de Cuarto: Framing a Tile y Pintura",
    category: "Remodelaciones Generales, Tablaroca y Pisos",
    summary:
      "Muros en estructura expuesta y techo abierto transformados en una habitación terminada con pintura verde oscuro, zoclos blancos, ventilador y piso tipo madera.",
    scopeHighlights: [
      "Framing de muros y preparación eléctrica",
      "Tablaroca, encintado y textura",
      "Pintura verde oscuro y molduras blancas",
      "Piso de tile tipo madera terminado",
    ],
  },
  "ba-02-bath": {
    title: "Baño Demolido a Regadera Walk-In con Vidrio Sin Marco",
    category: "Remodelación de Baños y Tile",
    summary:
      "Estructura en madera y tubería PEX expuesta convertida en regadera walk-in impermeabilizada con tile gris mármol, nicho hexagonal y puerta corrediza de vidrio.",
    scopeHighlights: [
      "Demolición total y plomería PEX nueva",
      "Impermeabilización y charola hexagonal",
      "Tile gran formato en muros de regadera",
      "Puerta de vidrio sin marco y pintura oscura",
    ],
  },
  "ba-03-shower": {
    title: "Baño Antiguo y Framing a Regadera Moderna de Tile",
    category: "Remodelación de Baños y Plomería",
    summary:
      "Estructura de regadera abierta y piso antiguo reconstruidos en regadera moderna con franja de mosaico, nicho empotrado, columna negra y piso oscuro.",
    scopeHighlights: [
      "Nueva charola y válvulas PEX",
      "Tablaroca antihumedad y encintado",
      "Tile gris y nicho con mosaico",
      "Columna negro mate y piso tipo pizarra",
    ],
  },
  "ba-04-kitchen": {
    title: "Preparación de Gabinetes a Cocina Bicolor Azul Rey y Blanco",
    category: "Remodelación de Cocinas y Pintura",
    summary:
      "Gabinetes y campana en primer y resane transformados en cocina bicolor azul rey y blanco con backsplash decorativo, cubiertas tipo mármol y lámparas doradas.",
    scopeHighlights: [
      "Resane, lijado y primer sellador",
      "Esmalte bicolor azul rey y blanco",
      "Backsplash de tile cerámico decorativo",
      "Isla tipo mármol y lámparas doradas",
    ],
  },
  "ba-05-oak-kitchen": {
    title: "Muros Rojos en Preparación a Cocina Blanca con Tile Subway",
    category: "Cocinas, Tablaroca y Pintura",
    summary:
      "Espacio de muros rojos con gabinetes cubiertos transformado con muros y techo blancos, iluminación LED, backsplash subway blanco y electrodomésticos.",
    scopeHighlights: [
      "Protección completa de gabinetes",
      "Pintura blanca brillante en muros y techo",
      "Instalación de tile subway blanco",
      "Iluminación LED empotrada y lineal",
    ],
  },
};

export const BEFORE_AFTER_PAIRS_ES: BeforeAfterItem[] = BEFORE_AFTER_PAIRS.map(
  (pair) => ({
    ...pair,
    ...(BEFORE_AFTER_PAIRS_ES_TEXT[pair.id] ?? {}),
    beforeLabel: "ANTES",
    afterLabel: "DESPUÉS",
  })
);

export const BEFORE_AFTER_ES: BeforeAfterItem = BEFORE_AFTER_PAIRS_ES[0];

export const PROCESS_STEPS_ES = [
  {
    number: "01",
    title: "Cotización Gratis en Sitio",
    subtitle: "Odessa y Midland • Inglés y Español",
    description:
      "Visitamos su casa en Odessa, Midland o alrededores para revisar el espacio, tomar medidas exactas, escuchar sus ideas y entregar una cotización gratis por escrito.",
    deliverables: [
      "Inspección en sitio y toma de medidas",
      "Cotización Gratis clara y sin compromiso",
      "Atención directa en Español o Inglés",
    ],
  },
  {
    number: "02",
    title: "Alcance, Materiales y Calendario",
    subtitle: "Plan Claro Antes de Empezar",
    description:
      "Confirmamos los materiales exactos—gabinetes, tile, vinyl o laminado, textura de tablaroca y colores de pintura—junto con fecha de inicio y calendario.",
    deliverables: [
      "Confirmación de materiales y acabados",
      "Precios transparentes sin cargos sorpresa",
      "Fecha de inicio y plan diario de trabajo",
    ],
  },
  {
    number: "03",
    title: "Mano de Obra Calificada y Limpieza",
    subtitle: "Framing, Tablaroca, Pintura, Tile y Acabados",
    description:
      "Nuestro equipo ejecuta cada etapa—estructura, tablaroca, impermeabilización, tile, pisos, gabinetes y pintura—protegiendo sus muebles y limpiando cada día.",
    deliverables: [
      "Protección de pisos y áreas vecinas",
      "Trabajo limpio en tablaroca, pisos y pintura",
      "Limpieza diaria y avances claros",
    ],
  },
  {
    number: "04",
    title: "Recorrido Final y Entrega",
    subtitle: "Revisión de Detalles y Satisfacción Total",
    description:
      "Caminamos el proyecto terminado con usted—revisando puertas, cajones, boquilla de tile, cortes de pintura y transiciones de piso—para que todo quede perfecto.",
    deliverables: [
      "Inspección final cuarto por cuarto",
      "Retoques completados al momento",
      "Respaldo directo de nuestro equipo en Odessa y Midland",
    ],
  },
] as const;

const SERVICE_AREAS_ES_OVERRIDES: Record<
  string,
  Partial<
    Pick<
      ServiceAreaItem,
      "region" | "headline" | "description" | "localFocus" | "popularProjects"
    >
  >
> = {
  "area-odessa": {
    region: "Sede Principal • Condado de Ector",
    headline: "Odessa, TX: Remodelaciones, Tablaroca, Pisos y Ampliaciones",
    description:
      "Ubicados en 804 W 31st St, Odessa, TX 79764, atendemos hogares en todo Odessa con remodelación de cocinas y baños, tablaroca, pintura, pisos de tile/vinyl/laminado, ampliaciones y construcción en general.",
    localFocus:
      "Respuesta rápida en Norte, Oeste y Centro de Odessa con cotizaciones gratis en sitio.",
    popularProjects: [
      "Remodelación de cocinas y baños",
      "Tablaroca / drywall y pintura interior/exterior",
      "Pisos de tile, vinyl plank y laminado",
      "Ampliaciones de cuartos y patios techados",
    ],
  },
  "area-midland": {
    region: "Área Principal • Condado de Midland",
    headline: "Midland, TX: Cocinas, Baños, Pisos y Construcción General",
    description:
      "Atendemos a propietarios en Midland con remodelaciones completas, regaderas walk-in de tile, cocinas modernas, tablaroca y pintura, pisos LVP y tile, y ampliaciones residenciales.",
    localFocus:
      "Acabados duraderos, pintura exterior resistente y nivelación precisa de losas.",
    popularProjects: [
      "Renovación completa de cocinas y baños",
      "Pisos vinyl LVP, laminado y tile de porcelana",
      "Pintura interior/exterior y reparación de tablaroca",
      "Ampliaciones y construcción en general",
    ],
  },
};

export const FAQS_ES: FaqItem[] = [
  {
    id: "faq-free-estimates-es",
    category: "General & Estimates",
    question: "¿Ofrecen cotizaciones gratis en Odessa y Midland, TX?",
    leadAnswer:
      "Sí—ofrecemos cotizaciones gratis y sin compromiso en sitio en Odessa, TX y Midland, TX.",
    details:
      "Llámenos o envíenos mensaje al +1 432-308-1062 para agendar su visita.",
  },
  {
    id: "faq-bilingual-es",
    category: "General & Estimates",
    question: "¿Atienden en Español (Hablamos Español)?",
    leadAnswer:
      "Sí—Hablamos Español. Nuestro equipo le atiende con claridad en Español e Inglés desde la cotización gratis hasta la entrega final.",
    details:
      "Nos aseguramos de que comprenda el alcance del trabajo, los materiales y el precio antes de comenzar.",
  },
  {
    id: "faq-location-es",
    category: "General & Estimates",
    question: "¿Dónde están ubicados y qué áreas atienden?",
    leadAnswer:
      "Nuestra dirección es 804 W 31st St, Odessa, TX 79764, United States, y atendemos principalmente Odessa, TX y Midland, TX.",
    details:
      "Nuestras áreas principales de servicio son Odessa, TX y Midland, TX.",
  },
  {
    id: "faq-services-list-es",
    category: "General & Estimates",
    question: "¿Qué servicios de remodelación y construcción ofrecen?",
    leadAnswer:
      "Realizamos Remodelaciones Generales, Cocinas, Baños, Drywall / Tablaroca, Pintura, Pisos (tile, vinyl, laminado), Ampliaciones y Construcción en General.",
    details:
      "Ya sea un trabajo puntual o una remodelación completa, un solo equipo lo resuelve.",
  },
  {
    id: "faq-kitchen-bath-es",
    category: "Kitchens & Bathrooms",
    question: "¿Cuánto tarda una remodelación de cocina o baño?",
    leadAnswer:
      "Un baño suele tomar de 2 a 4 semanas, y una cocina de 3 a 7 semanas según cambios de distribución y entrega de gabinetes.",
    details:
      "Programamos la llegada de materiales antes de demoler para avanzar rápido y sin retrasos.",
  },
  {
    id: "faq-drywall-paint-flooring-es",
    category: "Drywall, Painting & Flooring",
    question: "¿Pueden hacer tablaroca, pintura y pisos en un mismo proyecto?",
    leadAnswer:
      "Sí—combinar tablaroca, pintura y pisos de tile, vinyl o laminado ahorra tiempo y mantiene todo bajo un solo calendario.",
    details:
      "Primero terminamos tablaroca y textura, después pintamos y cerramos con nivelación e instalación de piso.",
  },
  {
    id: "faq-additions-construction-es",
    category: "Additions & Construction",
    question: "¿Construyen ampliaciones, patios techados y losas de concreto?",
    leadAnswer:
      "Sí—nuestros servicios de Ampliaciones y Construcción en General cubren losas de concreto, framing, empates de techo, fachadas y acabados.",
    details:
      "Comuníquese al +1 432-308-1062 para una evaluación gratis en su propiedad.",
  },
];

export function getLocalizedSiteData(language: Language) {
  if (language === "en") {
    return {
      trustHighlights: TRUST_HIGHLIGHTS,
      services: SERVICES,
      projects: PROJECTS,
      archiveProjects: ARCHIVE_PROJECTS,
      beforeAfter: BEFORE_AFTER_COMPARISON,
      beforeAfterPairs: BEFORE_AFTER_PAIRS,
      processSteps: PROCESS_STEPS,
      serviceAreas: SERVICE_AREAS,
      faqs: ALL_FAQS,
    };
  }

  return {
    trustHighlights: TRUST_HIGHLIGHTS_ES,
    services: SERVICES.map((service) => ({
      ...service,
      ...SERVICES_ES_OVERRIDES[service.slug],
      priceRangeHint: "Cotización Gratis en Sitio",
    })),
    projects: PROJECTS.map((project) => ({
      ...project,
      ...(ARCHIVE_PROJECTS_ES_OVERRIDES[project.id] ??
        PROJECTS_ES_OVERRIDES[project.id] ??
        {}),
    })),
    archiveProjects: ARCHIVE_PROJECTS.map((project) => ({
      ...project,
      ...(ARCHIVE_PROJECTS_ES_OVERRIDES[project.id] ??
        PROJECTS_ES_OVERRIDES[project.id] ??
        {}),
    })),
    beforeAfter: BEFORE_AFTER_ES,
    beforeAfterPairs: BEFORE_AFTER_PAIRS_ES,
    processSteps: PROCESS_STEPS_ES,
    serviceAreas: SERVICE_AREAS.map((area) => ({
      ...area,
      ...(SERVICE_AREAS_ES_OVERRIDES[area.id] ?? {}),
    })),
    faqs: FAQS_ES,
  };
}
