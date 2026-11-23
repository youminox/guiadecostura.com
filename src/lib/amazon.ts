export const AMAZON_TAG_US = "guiadecostura-20";
export const AMAZON_TAG_ES = "guiadecostura-21";

export type AmazonStoreRegion = "US" | "ES";

export type AmazonCategoryType =
  | "sewing-machine"
  | "heavy-duty-machine"
  | "serger-machine"
  | "needles"
  | "bobbins"
  | "presser-feet"
  | "thread-shears";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  rating: string;
  reviewsCount: string;
  categoryType: AmazonCategoryType;
  specs?: {
    budget: string;
    easeOfUse: string;
    projects: string;
    compatibility: string;
  };
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Genera el enlace oficial de afiliado Amazon según la región:
 * - EE. UU. / Latinoamérica / Global (US - Predeterminado): amazon.com con tag=guiadecostura-20
 * - España / Europa (ES): amazon.es con tag=guiadecostura-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detecta automáticamente la región del visitante.
 * Por defecto prioriza Amazon Estados Unidos ("US") y activa "ES" si navega desde España/Europa.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const saved = window.localStorage.getItem("gdc_amazon_region");
    if (saved === "US" || saved === "ES") return saved;
  } catch {
    // ignore
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  BROTHER_CS7000X: {
    id: "brother-cs7000x",
    badge: "🏆 #1 Mejor Primera Máquina · 70 Puntadas + Mesa Ancha",
    title: "Brother CS7000X — Máquina de Coser y Acolchar Computarizada con 10 Prensatelas y Mesa Extensible",
    subtitle:
      "La máquina de coser más vendida y recomendada en Amazon Estados Unidos para principiantes: control deslizante de velocidad para aprender sin miedo al pedal, enhebrador mejorado, 10 prensatelas incluidos y mesa ancha ideal para cortinas y pantalones.",
    features: [
      "Control electrónico de velocidad máxima + botón de aguja arriba/abajo para girar esquinas de cortinas y bolsillos sin que se mueva la tela",
      "Incluye 10 prensatelas Snap-On (con prensatelas de doble arrastre Walking Foot), mesa extensible ancha y funda rígida protectora",
      "Chasis interno metálico, 70 puntadas (7 ojales automáticos en 1 paso) y bobina superior Drop-In Clase 15 (SA156) antiatascos",
    ],
    rating: "4.7",
    reviewsCount: "14.800+",
    categoryType: "sewing-machine",
    specs: {
      budget: "~$210–$239 USD",
      easeOfUse: "10/10 (Control Velocidad)",
      projects: "Pantalones, Cortinas, Ropa y Quilting",
      compatibility: "Aguja 130/705 H · Bobina SA156 (Clase 15) · Caña Baja",
    },
    queryUS: "Brother CS7000X Computerized Sewing and Quilting Machine",
    queryES: "Brother CS7000X Máquina de Coser Computarizada",
    ctaLabel: "Ver Precio y Oferta de Brother CS7000X en Amazon",
  },
  SINGER_HEAVY_DUTY_4423: {
    id: "singer-heavy-duty-4423",
    badge: "👖 #1 para Jeans, Pantalones Gruesos y Cortinas Pesadas",
    title: "Singer Heavy Duty 4423 — Máquina de Coser de Alta Potencia con Chasis Metálico y 1.100 Puntadas/Min",
    subtitle:
      "Si tu prioridad es subir el dobladillo original de jeans vaqueros, coser cortinas blackout gruesas, lona o tapicería ligera, su motor con +60 % de fuerza de perforación y cama de acero inoxidable no se detiene.",
    features: [
      "Motor reforzado de alta velocidad (1.100 ppm) capaz de atravesar hasta 6-8 capas de mezclilla denim con aguja 100/16",
      "Presión del prensatelas regulable para pasar de telas ligeras a cortinas gruesas sin que patinen los dientes de arrastre",
      "23 puntadas esenciales (rectas, zigzag, elásticas y ojal automático en 1 paso) con bobina superior transparente Clase 15",
    ],
    rating: "4.6",
    reviewsCount: "38.500+",
    categoryType: "heavy-duty-machine",
    specs: {
      budget: "~$189–$219 USD",
      easeOfUse: "8.8/10 (Mecánica Potente)",
      projects: "Dobladillos de Jeans, Cortinas Blackout, Lona y Ropa",
      compatibility: "Aguja 130/705 H (90/14–100/16) · Bobina Clase 15 · Caña Baja",
    },
    queryUS: "SINGER Heavy Duty 4423 Sewing Machine",
    queryES: "SINGER Heavy Duty 4423 Máquina de Coser",
    ctaLabel: "Consultar Precio de Singer Heavy Duty 4423 en Amazon",
  },
  BROTHER_XM2701: {
    id: "brother-xm2701",
    badge: "💰 Mejor Presupuesto < $150 · Favorita para Empezar",
    title: "Brother XM2701 — Máquina de Coser Ligera de 27 Puntadas con 6 Prensatelas y Enhebrador Automático",
    subtitle:
      "La reina de la relación calidad-precio en Amazon EE. UU. por menos de $150: súper intuitiva para quien nunca ha cosido, con ojal automático en 1 paso, bobina superior Drop-In y brazo libre para bajos de pantalón.",
    features: [
      "27 puntadas integradas (recta, zigzag, puntada invisible para dobladillos de pantalón de vestir, elástica y ojal en 1 paso)",
      "Incluye 6 prensatelas de cambio rápido Snap-On: ojales, cierres/cremalleras, zigzag, botones, puntada invisible y estrecho",
      "Enhebrador automático de aguja, luz LED brillante y canillero superior Jam-Resistant que usa bobinas Brother SA156 (Clase 15)",
    ],
    rating: "4.7",
    reviewsCount: "29.400+",
    categoryType: "sewing-machine",
    specs: {
      budget: "~$125–$145 USD",
      easeOfUse: "9.8/10 (Ideal Principiantes)",
      projects: "Arreglar Pantalones, Cierres, Cojines y Cortinas Ligeras",
      compatibility: "Aguja 130/705 H · Bobina SA156 (Clase 15) · Caña Baja",
    },
    queryUS: "Brother XM2701 Lightweight Full Featured Sewing Machine",
    queryES: "Brother XM2701 Máquina de Coser 27 Puntadas",
    ctaLabel: "Ver Oferta de Brother XM2701 en Amazon",
  },
  SINGER_HEAVY_DUTY_4452: {
    id: "singer-heavy-duty-4452",
    badge: "🛡️ Kit Completo Telas Gruesas · Incluye Walking Foot",
    title: "Singer Heavy Duty 4452 — Máquina de Coser Reforzada con Prensatelas de Doble Arrastre y Teflón Incluidos",
    subtitle:
      "La versión más equipada de la serie Singer Heavy Duty: tiene el mismo motor potente de 32 puntadas pero ya trae en la caja el prensatelas de doble arrastre (Walking Foot), el prensatelas antiadherente y agujas #16 para jeans.",
    features: [
      "Incluye de fábrica el Prensatelas de Doble Arrastre (Walking Foot) indispensable para coser cortinas largas y varias capas de tela sin que se desplacen",
      "Incluye prensatelas antiadherente (Non-Stick) para cuero sintético y vinilo + placa elevadora para costuras gruesas de pantalón vaquero",
      "32 puntadas, ojal en 1 paso, enhebrador automático y chasis interior de acero de alta resistencia",
    ],
    rating: "4.6",
    reviewsCount: "19.200+",
    categoryType: "heavy-duty-machine",
    specs: {
      budget: "~$219–$249 USD",
      easeOfUse: "9.0/10 (Accesorios Pro)",
      projects: "Jeans, Cortinas Pesadas, Cuero Sintético y Ropa",
      compatibility: "Aguja 130/705 H · Bobina Clase 15 Transparente · Caña Baja",
    },
    queryUS: "SINGER Heavy Duty 4452 Sewing Machine with Walking Foot",
    queryES: "SINGER Heavy Duty 4452 Máquina de Coser",
    ctaLabel: "Ver Singer Heavy Duty 4452 en Amazon",
  },
  BROTHER_ST371HD: {
    id: "brother-st371hd",
    badge: "💪 Mejor Brother para Pantalones Vaqueros y Lona",
    title: "Brother ST371HD Strong & Tough — Máquina de Coser Reforzada de 37 Puntadas con Placa Metálica",
    subtitle:
      "La alternativa directa de Brother a la Singer Heavy Duty: más silenciosa y suave al controlar el pedal, diseñada para coser desde dobladillos de jeans gruesos hasta telas elásticas con sus 6 prensatelas incluidos.",
    features: [
      "Placa de aguja de acero inoxidable que desliza pantalones gruesos y cortinas sin enganches + agujas #14 y #16 incluidas",
      "Incluye prensatelas antiadherente (Non-Stick), prensatelas para puntada invisible (bajos de pantalón) y prensatelas con resorte de nivelación",
      "37 puntadas utilitarias y decorativas, brazo libre para mangas/perneras y bobina horizontal Drop-In Clase 15 (SA156)",
    ],
    rating: "4.7",
    reviewsCount: "8.900+",
    categoryType: "heavy-duty-machine",
    specs: {
      budget: "~$199–$229 USD",
      easeOfUse: "9.5/10 (Pedal Suave)",
      projects: "Dobladillos de Jeans, Pantalones de Vestir y Cortinas",
      compatibility: "Aguja 130/705 H · Bobina SA156 (Clase 15) · Caña Baja",
    },
    queryUS: "Brother ST371HD Strong and Tough Sewing Machine",
    queryES: "Brother ST371HD Strong & Tough Máquina de Coser",
    ctaLabel: "Ver Brother ST371HD Strong & Tough en Amazon",
  },
  JANOME_2212: {
    id: "janome-2212",
    badge: "🇯🇵 Mejor Mecánica Clásica · Precisión y Durabilidad",
    title: "Janome 2212 — Máquina de Coser Mecánica de 12 Puntadas con Chasis Interno de Aluminio",
    subtitle:
      "La máquina favorita de las escuelas de costura en Estados Unidos: cero pantallas complicadas, pedal ultra-progresivo que cose puntada a puntada y mecánica japonesa fiable durante décadas.",
    features: [
      "12 puntadas esenciales con diales grandes de largo (0-4 mm) y ancho de zigzag (0-5 mm) muy fáciles de entender",
      "Dientes de arrastre abatibles (Drop Feed) y brazo libre extraíble para subir bajos de pantalones y coser puños",
      "Usa agujas universales 130/705 H, bobinas Clase 15 estándar y prensatelas de caña baja Snap-On",
    ],
    rating: "4.7",
    reviewsCount: "7.400+",
    categoryType: "sewing-machine",
    specs: {
      budget: "~$179–$199 USD",
      easeOfUse: "9.6/10 (Escuela de Costura)",
      projects: "Arreglos de Ropa, Pantalones, Cortinas y Aprendizaje",
      compatibility: "Aguja 130/705 H · Bobina Clase 15 · Caña Baja Snap-On",
    },
    queryUS: "Janome 2212 Sewing Machine",
    queryES: "Janome 2212 Máquina de Coser Mecánica",
    ctaLabel: "Ver Janome 2212 en Amazon",
  },
  JANOME_HD3000: {
    id: "janome-hd3000",
    badge: "👑 Reina Heavy Duty de Aluminio · Inversión para Toda la Vida",
    title: "Janome HD3000 Heavy Duty — Máquina de Coser Mecánica Profesional con Cuerpo de Aluminio Fundido",
    subtitle:
      "Si buscas una máquina mecánica indestructible para coser cortinas pesadas, jeans, mochilas, ropa y tapicería en casa sin vibraciones, la Janome HD3000 es el referente de gama media-alta en Amazon US.",
    features: [
      "Cuerpo de aluminio fundido de una sola pieza con motor de alto torque de 1.0 AMP y guía de puntadas integrada en la tapa superior",
      "Presión del prensatelas ajustable en 7 niveles, elevación extra alta del prensatelas para meter dobladillos gruesos y funda rígida incluida",
      "18 puntadas + ojal automático en 1 paso, enhebrador integrado y canillero superior transparente Clase 15",
    ],
    rating: "4.7",
    reviewsCount: "4.100+",
    categoryType: "heavy-duty-machine",
    specs: {
      budget: "~$429–$499 USD",
      easeOfUse: "9.4/10 (Suavidad Industrial)",
      projects: "Cortinas Pesadas, Jeans, Lona, Cuero Fino y Confección",
      compatibility: "Aguja 130/705 H · Bobina Clase 15 · Caña Baja Snap-On",
    },
    queryUS: "Janome HD3000 Heavy Duty Sewing Machine",
    queryES: "Janome HD3000 Heavy Duty Máquina de Coser",
    ctaLabel: "Ver Janome HD3000 Heavy Duty en Amazon",
  },
  SINGER_M1500: {
    id: "singer-m1500",
    badge: "💵 Mejor Ultra-Económica y Portátil (< $115)",
    title: "Singer M1500 — Máquina de Coser Ligera y Portátil de 57 Aplicaciones de Puntada para Arreglos Rápidos",
    subtitle:
      "Ideal si tienes poco espacio o presupuesto ajustado y solo quieres una máquina sencilla de 4 kg para remendar ropa, subir el bajo de un pantalón, coser cojines o aprender con niños.",
    features: [
      "Puntadas preajustadas en largo y ancho para que un principiante absoluto no tenga que adivinar configuraciones",
      "Pesa menos de 10 lb (4.5 kg), cabe en cualquier estante y tiene brazo libre para dobladillos tubulares",
      "Canillero superior transparente con bobinas Clase 15 y chasis interno metálico",
    ],
    rating: "4.5",
    reviewsCount: "16.300+",
    categoryType: "sewing-machine",
    specs: {
      budget: "~$99–$119 USD",
      easeOfUse: "9.5/10 (Cero Complicación)",
      projects: "Remiendos Rápidos, Dobladillos Ligeros y Cojines",
      compatibility: "Aguja 130/705 H · Bobina Clase 15 Transparente · Caña Baja",
    },
    queryUS: "SINGER M1500 Mechanical Sewing Machine",
    queryES: "SINGER M1500 Máquina de Coser Portátil",
    ctaLabel: "Ver Singer M1500 Económica en Amazon",
  },
  BROTHER_1034D_SERGER: {
    id: "brother-1034d-serger",
    badge: "✂️ #1 Remalladora Overlock en Amazon US · Acabado Profesional",
    title: "Brother 1034D / 1034DX Serger — Remalladora Overlock de 3 y 4 Hilos con Arrastre Diferencial",
    subtitle:
      "El complemento soñado para tu máquina de coser: corta el borde sobrante de la tela y sobrehila al mismo tiempo a 1.300 puntadas por minuto para que tus pantalones, cortinas y camisetas queden como comprados en tienda.",
    features: [
      "Arrastre diferencial ajustable (0.7 a 2.0) que evita que las telas de punto elásticas se estiren o que las cortinas finas se frunzan",
      "Sistema de enhebrado guiado por código de colores y brazo libre desmontable para mangas y bajos de pantalón",
      "Utiliza agujas domésticas estándar 130/705 H (calibres 80/12 y 90/14), por lo que no necesitas agujas industriales especiales",
    ],
    rating: "4.8",
    reviewsCount: "17.600+",
    categoryType: "serger-machine",
    specs: {
      budget: "~$259–$289 USD",
      easeOfUse: "9.2/10 (Guía por Colores)",
      projects: "Rematar Bordes de Pantalones, Ropa Elástica y Cortinas",
      compatibility: "Aguja Estándar 130/705 H (80/12–90/14) · Conos Overlock",
    },
    queryUS: "Brother 1034D 3/4 Thread Serger with Differential Feed",
    queryES: "Brother 1034DX Remalladora Overlock 3 y 4 Hilos",
    ctaLabel: "Ver Remalladora Brother 1034D en Amazon",
  },
  SCHMETZ_NEEDLES_COMBO: {
    id: "schmetz-needles-combo",
    badge: "📌 #1 Agujas Compatibles 130/705 H · Brother, Singer y Janome",
    title: "Combo de Agujas Alemanas Schmetz (Universal, Jeans/Denim 90/14–100/16, Jersey/Ballpoint y Stretch)",
    subtitle:
      "El 80 % de las puntadas saltadas, roturas de hilo y agujeros en la ropa se solucionan poniendo la aguja correcta. Sistema universal 130/705 H de cabo plano compatible con todas las máquinas domésticas modernas.",
    features: [
      "Estándar Universal 130/705 H (HAx1 de cabo plano) 100 % compatible con Brother, Singer, Janome, Juki, Bernette, Babylock y Pfaff",
      "Incluye agujas Jeans/Denim (banda azul 90/14 y 100/16) con caña reforzada que atraviesa dobladillos de vaqueros sin desviarse ni romperse",
      "Incluye agujas Universal (algodón y cortinas) y Ballpoint/Jersey (punta de bola que separa las fibras de camisetas y licra sin romperlas)",
    ],
    rating: "4.9",
    reviewsCount: "34.200+",
    categoryType: "needles",
    specs: {
      budget: "~$12–$18 USD",
      easeOfUse: "Código de Color Schmetz",
      projects: "Jeans (100/16), Cortinas (90/14), Algodón (80/12) y Licra",
      compatibility: "100% Compatible Brother, Singer, Janome y Juki (130/705 H)",
    },
    queryUS: "SCHMETZ Sewing Machine Needles Combo Pack Universal Jeans Jersey 130/705H",
    queryES: "Agujas Máquina de Coser Schmetz Surtidas Universal Jeans Jersey 130/705 H",
    ctaLabel: "Ver Pack de Agujas Schmetz Compatibles en Amazon",
  },
  SINGER_NEEDLES_MULTIPACK: {
    id: "singer-needles-multipack",
    badge: "🎯 Agujas Originales Codificadas por Color · Calibres 80/12 a 100/16",
    title: "Pack de Agujas Originales Singer Universal, Denim y Stretch (Calibres 80/12, 90/14 y 100/16)",
    subtitle:
      "Juego completo de agujas de cabo plano 2020 / 2045 (equivalente 130/705 H) con código de colores en el hombro para identificar de un vistazo qué grosor usar en pantalones, cortinas o telas elásticas.",
    features: [
      "Calibre 80/12 (naranja) para telas finas y camisas; 90/14 (azul) para cortinas y pantalones de vestir; 100/16 (morado) para jeans y lona",
      "Compatibles con todas las máquinas domésticas Singer, Brother, Janome y Kenmore de cabo plano",
      "Incluye aguja doble (Twin Needle) opcional para hacer dobladillos profesionales de camisetas con doble costura paralela",
    ],
    rating: "4.8",
    reviewsCount: "41.000+",
    categoryType: "needles",
    specs: {
      budget: "~$9–$14 USD",
      easeOfUse: "Identificación por Color",
      projects: "Camisas (80/12), Cortinas (90/14) y Jeans (100/16)",
      compatibility: "Sistema Universal 130/705 H (Singer, Brother, Janome)",
    },
    queryUS: "SINGER Universal and Heavy Duty Sewing Machine Needles Assorted Sizes",
    queryES: "Agujas Originales Singer Máquina de Coser 80/12 90/14 100/16",
    ctaLabel: "Ver Agujas Originales Singer en Amazon",
  },
  BOBBINS_CLASS_15_SA156: {
    id: "bobbins-class-15-sa156",
    badge: "🧵 Bobinas Oficiales Clase 15 (SA156 · 11.5 mm) · Cero Nudos",
    title: "Pack de Bobinas Transparentes Clase 15 (Brother SA156 / Singer Class 15) + Estuche Organizador",
    subtitle:
      "Usar una bobina de altura incorrecta es la causa n.º 1 de bolas de hilo debajo de la tela. Estas bobinas transparentes Clase 15 de 11.5 mm de altura encajan al milímetro en Brother, Singer Heavy Duty y Janome.",
    features: [
      "Medida exacta Clase 15 / SA156 (11.5 mm de alto × 20.3 mm de diámetro) con ranura de seguridad para el eje devanador",
      "100 % compatibles con Brother (CS7000X, XM2701, GX37, ST371HD, XR3774, SE700), Singer (Heavy Duty 4411/4423/4432/4452, M1500) y Janome (2212, HD3000)",
      "Policarbonato transparente de alta resistencia que no raya el canillero superior Drop-In y permite ver cuánto hilo queda",
    ],
    rating: "4.8",
    reviewsCount: "26.500+",
    categoryType: "bobbins",
    specs: {
      budget: "~$8–$13 USD",
      easeOfUse: "Transparentes con Estuche",
      projects: "Cambiar de Color de Hilo sin Desenrollar Bobinas",
      compatibility: "Brother SA156 · Singer Clase 15 · Janome Estándar (11.5 mm)",
    },
    queryUS: "Brother SA156 Class 15 Clear Sewing Machine Bobbins with Case",
    queryES: "Bobinas Canillas Transparentes Clase 15 SA156 Máquina de Coser Con Estuche",
    ctaLabel: "Ver Bobinas Clase 15 (SA156) Compatibles en Amazon",
  },
  PRESSER_FEET_32_KIT: {
    id: "presser-feet-32-kit",
    badge: "🦶 Kit de 32 Prensatelas Compatibles · Caña Baja Snap-On",
    title: "Kit de 32 Prensatelas Universales Snap-On de Caña Baja (Low Shank) con Estuche y Guía de Uso",
    subtitle:
      "Multiplica los proyectos que puede hacer tu primera máquina de coser: incluye los prensatelas para dobladillo enrollado de cortinas, cierre invisible de pantalones, teflón para cuero, sobrehilado falso overlock y fruncido.",
    features: [
      "Sistema estándar de Caña Baja (Low Shank Snap-On) compatible con más del 95 % de máquinas Brother, Singer, Janome, Juki y Babylock fabricadas desde 1990",
      "Incluye prensatelas de dobladillo enrollado (3 mm, 4 mm y 6 mm) para coser bordes de cortinas, pañuelos y manteles sin planchar ni hilvanar",
      "Incluye prensatelas de cierre/cremallera invisible, prensatelas de rodillo y teflón (vinilo/cuero), puntada invisible, 1/4\" patchwork y guía de bordes",
    ],
    rating: "4.6",
    reviewsCount: "19.800+",
    categoryType: "presser-feet",
    specs: {
      budget: "~$18–$26 USD",
      easeOfUse: "Cambio en 2 Segundos (Snap-On)",
      projects: "Cortinas, Cierres Invisibles, Dobladillos y Sobrehilado",
      compatibility: "Caña Baja (Low Shank): Brother, Singer, Janome, Juki",
    },
    queryUS: "32pcs Sewing Machine Presser Foot Feet Kit Low Shank Brother Singer Janome",
    queryES: "Kit 32 Prensatelas Universales Máquina de Coser Caña Baja Brother Singer Janome",
    ctaLabel: "Ver Kit de 32 Prensatelas Compatibles en Amazon",
  },
  WALKING_FOOT_LOW_SHANK: {
    id: "walking-foot-low-shank",
    badge: "🪟 Imprescindible para Cortinas, Jeans y Acolchados · Doble Arrastre",
    title: "Prensatelas de Doble Arrastre (Even Feed / Walking Foot) de Caña Baja con Guía de Acolchado",
    subtitle:
      "El secreto profesional para que las cortinas largas, las telas con forro blackout, el terciopelo o las costuras gruesas no queden desplazadas al llegar al final: añade dientes superiores que arrastran la capa de arriba al mismo ritmo que la de abajo.",
    features: [
      "Sincroniza el avance de la tela superior y la tela inferior, eliminando las ondas y desniveles al coser cortinas de 2.5 metros o dobladillos de pantalón",
      "Montaje universal para máquinas de Caña Baja (Low Shank): Brother, Singer Heavy Duty, Janome, Juki y Babylock",
      "Incluye barra guía ajustable para coser líneas rectas paralelas perfectamente equidistantes",
    ],
    rating: "4.7",
    reviewsCount: "12.300+",
    categoryType: "presser-feet",
    specs: {
      budget: "~$14–$22 USD",
      easeOfUse: "Instalación con 1 Tornillo",
      projects: "Cortinas con Forro Blackout, Jeans, Cuero y Quilting",
      compatibility: "Universal Caña Baja (Brother, Singer, Janome)",
    },
    queryUS: "Even Feed Walking Foot Low Shank Sewing Machine Brother Singer Janome",
    queryES: "Prensatelas Doble Arrastre Walking Foot Caña Baja Máquina de Coser",
    ctaLabel: "Ver Prensatelas de Doble Arrastre en Amazon",
  },
  GUTERMANN_THREAD_SHEARS_KIT: {
    id: "gutermann-thread-shears",
    badge: "✂️ Hilo Sin Pelusa + Tijeras de Sastre · Tensión Perfecta",
    title: "Set de Hilos Gütermann Sew-All 100 % Poliéster (26 Bobinas) + Tijeras de Sastre Fiskars 8\"",
    subtitle:
      "Los hilos baratos de bazar sueltan pelusa en el tensor y se rompen cada 2 minutos. El hilo alemán Gütermann Sew-All mantiene una tensión limpia y resistente tanto en pantalones como en cortinas.",
    features: [
      "Hilo 100 % poliéster de fibra larga Gütermann Sew-All (grosor No. 100): no encoge al lavar, no suelta pelusa en la caja de bobina y aguanta tracción fuerte",
      "Acompáñalo con tijeras de sastre de acero templado Fiskars RazorEdge 8\" o Gingher para cortar mezclilla y lino de cortinas sin morder la tela",
      "Incluye colores básicos indispensables (negro, blanco, azul marino, gris pantalón, beige cortina y ocre para pespuntes de jean)",
    ],
    rating: "4.8",
    reviewsCount: "22.700+",
    categoryType: "thread-shears",
    specs: {
      budget: "~$22–$34 USD",
      easeOfUse: "Cero Roturas de Hilo",
      projects: "Todo Tipo de Telas, Dobladillos de Pantalón y Cortinas",
      compatibility: "Compatible con Agujas 80/12 y 90/14 en Cualquier Máquina",
    },
    queryUS: "Gutermann Sew-All Polyester Thread Set and Fiskars 8 Inch Fabric Shears",
    queryES: "Set Hilos Gütermann Coselotodo Poliéster y Tijeras Costura Fiskars",
    ctaLabel: "Ver Set de Hilos Gütermann y Tijeras en Amazon",
  },
};

export interface ContextualAmazonBundle {
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  vsCompetitor?: AmazonProductRecommendation;
}

/**
 * Selecciona los 3 productos de Amazon más relevantes según el slug, categoría y título de la página,
 * garantizando recomendaciones exactas por presupuesto, proyecto (pantalones/jeans vs cortinas vs principiantes)
 * y compatibilidad de agujas (130/705 H), bobinas (Clase 15 / SA156) y prensatelas (Caña Baja).
 */
export function getContextualAmazonProducts(
  slug: string,
  category: string,
  title?: string
): ContextualAmazonBundle {
  const text = `${slug} ${category} ${title || ""}`.toLowerCase();

  // 1. Duelo Brother CS7000X vs Singer Heavy Duty 4423
  if (
    (text.includes("cs7000x") && text.includes("4423")) ||
    (text.includes("brother") && text.includes("singer") && text.includes("heavy-duty"))
  ) {
    return {
      sectionTitle: "Duelo en Amazon: Brother CS7000X (Computarizada Fácil) vs Singer Heavy Duty 4423 (Potencia en Jeans)",
      sectionSubtitle:
        "Compara precio actual en dólares, facilidad de uso y repuestos Clase 15 / 130/705 H compatibles con ambas máquinas.",
      products: [
        CATALOG.BROTHER_CS7000X,
        CATALOG.SINGER_HEAVY_DUTY_4423,
        CATALOG.SCHMETZ_NEEDLES_COMBO,
      ],
      vsCompetitor: CATALOG.SINGER_HEAVY_DUTY_4423,
    };
  }

  // 2. Duelo Brother XM2701 vs Singer M1500 (Económicas para Principiantes)
  if (
    (text.includes("xm2701") && text.includes("m1500")) ||
    text.includes("menos-de-150") ||
    text.includes("baratas") ||
    text.includes("economica")
  ) {
    return {
      sectionTitle: "Las Mejores Máquinas de Coser Económicas (< $150 en Amazon EE. UU.) para Empezar en Casa",
      sectionSubtitle:
        "Modelos fiables que no son de juguete, con chasis interno metálico y bobinas Clase 15 fáciles de encontrar.",
      products: [
        CATALOG.BROTHER_XM2701,
        CATALOG.SINGER_M1500,
        CATALOG.BOBBINS_CLASS_15_SA156,
      ],
      vsCompetitor: CATALOG.SINGER_M1500,
    };
  }

  // 3. Singer Heavy Duty 4452 / 4423 / 4411 / 4432
  if (
    text.includes("4452") ||
    text.includes("4423") ||
    text.includes("4411") ||
    text.includes("4432") ||
    (text.includes("singer") && text.includes("heavy"))
  ) {
    return {
      sectionTitle: "Selección Oficial Amazon: Singer Heavy Duty 4423 / 4452 + Agujas Jeans y Bobinas Clase 15",
      sectionSubtitle:
        "Máxima fuerza de motor para subir dobladillos de pantalones vaqueros y coser cortinas gruesas, junto con sus agujas 100/16 y bobinas transparentes.",
      products: [
        text.includes("4452") ? CATALOG.SINGER_HEAVY_DUTY_4452 : CATALOG.SINGER_HEAVY_DUTY_4423,
        CATALOG.SINGER_HEAVY_DUTY_4452,
        CATALOG.SCHMETZ_NEEDLES_COMBO,
      ],
      vsCompetitor: CATALOG.BROTHER_ST371HD,
    };
  }

  // 4. Brother ST371HD Strong & Tough
  if (text.includes("st371hd") || text.includes("strong-and-tough")) {
    return {
      sectionTitle: "Brother ST371HD Strong & Tough + Agujas Jeans y Bobinas SA156 en Amazon",
      sectionSubtitle:
        "La máquina reforzada de Brother con placa metálica para arreglar jeans, pantalones y cortinas con control suave del pedal.",
      products: [
        CATALOG.BROTHER_ST371HD,
        CATALOG.SCHMETZ_NEEDLES_COMBO,
        CATALOG.BOBBINS_CLASS_15_SA156,
      ],
      vsCompetitor: CATALOG.SINGER_HEAVY_DUTY_4423,
    };
  }

  // 5. Janome HD3000 / HD1000 / 2212
  if (text.includes("janome")) {
    const isHD = text.includes("hd3000") || text.includes("hd1000") || text.includes("heavy");
    return {
      sectionTitle: "Máquinas de Coser Janome (Chasis de Aluminio) + Repuestos Compatibles en Amazon",
      sectionSubtitle:
        "Ingeniería mecánica japonesa de alta durabilidad compatible con agujas 130/705 H, bobinas Clase 15 y prensatelas de caña baja.",
      products: [
        isHD ? CATALOG.JANOME_HD3000 : CATALOG.JANOME_2212,
        CATALOG.BROTHER_CS7000X,
        CATALOG.SCHMETZ_NEEDLES_COMBO,
      ],
      vsCompetitor: isHD ? CATALOG.SINGER_HEAVY_DUTY_4452 : CATALOG.BROTHER_XM2701,
    };
  }

  // 6. Remalladoras Overlock / Sergers (Brother 1034D / Juki MO-654DE)
  if (
    text.includes("1034d") ||
    text.includes("remalladora") ||
    text.includes("overlock") ||
    text.includes("serger") ||
    text.includes("654de")
  ) {
    return {
      sectionTitle: "Remalladoras Overlock Domésticas y Accesorios de Sobrehilado en Amazon EE. UU.",
      sectionSubtitle:
        "Corta y remata los bordes interiores de pantalones, vestidos y cortinas con acabado profesional de tienda.",
      products: [
        CATALOG.BROTHER_1034D_SERGER,
        CATALOG.SCHMETZ_NEEDLES_COMBO,
        CATALOG.PRESSER_FEET_32_KIT,
      ],
      vsCompetitor: CATALOG.BROTHER_CS7000X,
    };
  }

  // 7. Agujas Compatibles y Calibres (Silo 7)
  if (
    category === "agujas-compatibles-y-calibres" ||
    text.includes("aguja") ||
    text.includes("schmetz") ||
    text.includes("130/705") ||
    text.includes("130-705") ||
    text.includes("ballpoint") ||
    text.includes("calibre")
  ) {
    return {
      sectionTitle: "Agujas Compatibles Sistema Universal 130/705 H en Amazon (Brother, Singer y Janome)",
      sectionSubtitle:
        "Ten siempre a mano el calibre exacto (80/12 para algodón, 90/14 para cortinas, 100/16 para jeans y Ballpoint para punto) para evitar que la aguja se rompa o salte puntadas.",
      products: [
        CATALOG.SCHMETZ_NEEDLES_COMBO,
        CATALOG.SINGER_NEEDLES_MULTIPACK,
        CATALOG.BOBBINS_CLASS_15_SA156,
      ],
      vsCompetitor: CATALOG.SINGER_NEEDLES_MULTIPACK,
    };
  }

  // 8. Bobinas, Canillas y Enhebrado (Silo 8)
  if (
    category === "bobinas-canillas-y-enhebrado" ||
    text.includes("bobina") ||
    text.includes("canilla") ||
    text.includes("sa156") ||
    text.includes("clase-15") ||
    text.includes("clase 15") ||
    text.includes("drop-in")
  ) {
    return {
      sectionTitle: "Bobinas (Canillas) Compatibles Clase 15 (SA156 · 11.5 mm) e Hilos en Amazon",
      sectionSubtitle:
        "Usa siempre bobinas transparentes de la medida exacta de tu canillero para lograr una tensión limpia sin nudos debajo de la tela.",
      products: [
        CATALOG.BOBBINS_CLASS_15_SA156,
        CATALOG.GUTERMANN_THREAD_SHEARS_KIT,
        CATALOG.SCHMETZ_NEEDLES_COMBO,
      ],
      vsCompetitor: CATALOG.GUTERMANN_THREAD_SHEARS_KIT,
    };
  }

  // 9. Prensatelas Compatibles y Usos (Silo 9)
  if (
    category === "prensatelas-compatibles-y-usos" ||
    text.includes("prensatela") ||
    text.includes("walking-foot") ||
    text.includes("doble-arrastre") ||
    text.includes("cana-baja") ||
    text.includes("snap-on")
  ) {
    return {
      sectionTitle: "Prensatelas Compatibles de Caña Baja (Low Shank Snap-On) para Brother, Singer y Janome",
      sectionSubtitle:
        "Instala en segundos el prensatelas de doble arrastre (Walking Foot), el de dobladillo enrollado para cortinas o el de cierre invisible.",
      products: [
        CATALOG.PRESSER_FEET_32_KIT,
        CATALOG.WALKING_FOOT_LOW_SHANK,
        CATALOG.SCHMETZ_NEEDLES_COMBO,
      ],
      vsCompetitor: CATALOG.WALKING_FOOT_LOW_SHANK,
    };
  }

  // 10. Arreglos de Ropa, Pantalones y Jeans (Silo 5)
  if (
    category === "arreglos-de-ropa-y-pantalones" ||
    text.includes("pantalon") ||
    text.includes("jean") ||
    text.includes("vaquero") ||
    text.includes("mezclilla") ||
    text.includes("denim") ||
    text.includes("dobladillo") ||
    text.includes("cierre") ||
    text.includes("cremallera")
  ) {
    return {
      sectionTitle: "Equipamiento Recomendado en Amazon para Arreglar Pantalones, Subir Dobladillos y Coser Jeans",
      sectionSubtitle:
        "Combina una máquina con fuerza de perforación y brazo libre junto con agujas Schmetz Jeans 90/14–100/16 y prensatelas de dobladillo/cierre.",
      products: [
        CATALOG.SINGER_HEAVY_DUTY_4423,
        CATALOG.SCHMETZ_NEEDLES_COMBO,
        CATALOG.PRESSER_FEET_32_KIT,
      ],
      vsCompetitor: CATALOG.BROTHER_ST371HD,
    };
  }

  // 11. Cortinas y Costura del Hogar (Silo 6)
  if (
    category === "cortinas-y-costura-del-hogar" ||
    text.includes("cortina") ||
    text.includes("blackout") ||
    text.includes("cojin") ||
    text.includes("mantel") ||
    text.includes("sabana") ||
    text.includes("hogar")
  ) {
    return {
      sectionTitle: "Kit Ideal en Amazon para Coser Cortinas Rectas, Blackout, Cojines y Ropa de Hogar",
      sectionSubtitle:
        "Una máquina con mesa extensible ancha más el prensatelas de doble arrastre (Walking Foot) evita que las cortinas largas se ondulen o desnivelen.",
      products: [
        CATALOG.BROTHER_CS7000X,
        CATALOG.WALKING_FOOT_LOW_SHANK,
        CATALOG.PRESSER_FEET_32_KIT,
      ],
      vsCompetitor: CATALOG.SINGER_HEAVY_DUTY_4452,
    };
  }

  // 12. Ajuste de Tensión, Problemas, Telas, Hilos y Mantenimiento (Silos 10, 11 y 12)
  if (
    category === "ajuste-de-tension-y-solucion-de-problemas" ||
    category === "telas-hilos-y-puntadas" ||
    category === "mantenimiento-cuidado-y-taller" ||
    text.includes("tension") ||
    text.includes("nudo") ||
    text.includes("salta") ||
    text.includes("rompe") ||
    text.includes("hilo") ||
    text.includes("tijera")
  ) {
    return {
      sectionTitle: "El Kit que Resuelve el 90 % de los Problemas de Tensión, Nudos y Puntadas Saltadas",
      sectionSubtitle:
        "Cambiar a una aguja Schmetz nueva, usar una bobina Clase 15 original e hilo 100 % poliéster Gütermann devuelve una puntada limpia al instante.",
      products: [
        CATALOG.SCHMETZ_NEEDLES_COMBO,
        CATALOG.BOBBINS_CLASS_15_SA156,
        CATALOG.GUTERMANN_THREAD_SHEARS_KIT,
      ],
      vsCompetitor: CATALOG.BROTHER_CS7000X,
    };
  }

  // 13. Default: Primera Máquina de Coser y Principiantes (Top 3 Superventas Amazon US)
  return {
    sectionTitle: "Las 3 Mejores Máquinas de Coser para Empezar en Casa (Comparadas por Presupuesto y Proyectos en Amazon)",
    sectionSubtitle:
      "Desde arreglar el bajo de un pantalón hasta coser cortinas: las 3 máquinas mejor valoradas en Amazon Estados Unidos con repuestos universales fáciles de encontrar.",
    products: [
      CATALOG.BROTHER_CS7000X,
      CATALOG.SINGER_HEAVY_DUTY_4423,
      CATALOG.BROTHER_XM2701,
    ],
    vsCompetitor: CATALOG.SINGER_HEAVY_DUTY_4423,
  };
}
