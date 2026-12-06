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
    categoryType: "sewing-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "heavy-duty-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    badge: "💰 Mejor Presupuesto precio variable en Amazon · Favorita para Empezar",
    title: "Brother XM2701 — Máquina de Coser Ligera de 27 Puntadas con 6 Prensatelas y Enhebrador Automático",
    subtitle:
      "La reina de la relación calidad-precio en Amazon EE. UU. precio variable en Amazon: súper intuitiva para quien nunca ha cosido, con ojal automático en 1 paso, bobina superior Drop-In y brazo libre para bajos de pantalón.",
    features: [
      "27 puntadas integradas (recta, zigzag, puntada invisible para dobladillos de pantalón de vestir, elástica y ojal en 1 paso)",
      "Incluye 6 prensatelas de cambio rápido Snap-On: ojales, cierres/cremalleras, zigzag, botones, puntada invisible y estrecho",
      "Enhebrador automático de aguja, luz LED brillante y canillero superior Jam-Resistant que usa bobinas Brother SA156 (Clase 15)",
    ],
    categoryType: "sewing-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "heavy-duty-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "heavy-duty-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "sewing-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "heavy-duty-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    badge: "💵 Mejor Ultra-Económica y Portátil",
    title: "Singer M1500 — Máquina de Coser Ligera y Portátil de 57 Aplicaciones de Puntada para Arreglos Rápidos",
    subtitle:
      "Ideal si tienes poco espacio o presupuesto ajustado y solo quieres una máquina sencilla de 4 kg para remendar ropa, subir el bajo de un pantalón, coser cojines o aprender con niños.",
    features: [
      "Puntadas preajustadas en largo y ancho para que un principiante absoluto no tenga que adivinar configuraciones",
      "Pesa menos de 10 lb (4.5 kg), cabe en cualquier estante y tiene brazo libre para dobladillos tubulares",
      "Canillero superior transparente con bobinas Clase 15 y chasis interno metálico",
    ],
    categoryType: "sewing-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "serger-machine",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "needles",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "needles",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "bobbins",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "presser-feet",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "presser-feet",
    specs: {
      budget: "precio variable en Amazon",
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
    categoryType: "thread-shears",
    specs: {
      budget: "precio variable en Amazon",
      easeOfUse: "Cero Roturas de Hilo",
      projects: "Todo Tipo de Telas, Dobladillos de Pantalón y Cortinas",
      compatibility: "Compatible con Agujas 80/12 y 90/14 en Cualquier Máquina",
    },
    queryUS: "Gutermann Sew-All Polyester Thread Set and Fiskars 8 Inch Fabric Shears",
    queryES: "Set Hilos Gütermann Coselotodo Poliéster y Tijeras Costura Fiskars",
    ctaLabel: "Ver Set de Hilos Gütermann y Tijeras en Amazon",
  },
  SINGER_14CG754_SERGER: {
    id: "singer-14cg754-serger",
    badge: "⚡ Overlock Económica 2/3/4 Hilos · Brazo Libre",
    title: "Singer ProFinish 14CG754 — Máquina Remalladora Overlock de 2, 3 y 4 Hilos con Arrastre Diferencial",
    subtitle:
      "La alternativa económica de Singer para sobrehilar prendas de punto, hacer repulgos finos y evitar que los tejidos elásticos se ondulen gracias a su arrastre diferencial.",
    features: [
      "Permite 4 configuraciones distintas (2, 3 y 4 hilos + dobladillo enrollado sin cambiar la placa)",
      "Brazo libre extraíble para remallar puños, mangas y perneras de pantalón en redondo",
      "Guía de enhebrado codificada por colores y velocidad de hasta 1.300 puntadas por minuto",
    ],
    categoryType: "serger-machine",
    specs: {
      budget: "precio variable en Amazon",
      easeOfUse: "8.8/10 (Guía por Colores)",
      projects: "Camisetas, Licra, Repulgos y Sobrehilado",
      compatibility: "Agujas 2022 / ELx705 · Conos Poliéster Overlock",
    },
    queryUS: "Singer ProFinish 14CG754 2 3 4 Thread Serger",
    queryES: "Singer 14SH654 Remalladora Overlock",
    ctaLabel: "Ver Singer ProFinish 14CG754 en Amazon",
  },
  JUKI_MO654DE_SERGER: {
    id: "juki-mo654de-serger",
    badge: "🏆 Overlock Semi-Profesional · Silenciosa y Precisa",
    title: "Juki MO-654DE — Máquina Remalladora Overlock Portátil de 2/3/4 Hilos con Cuchilla Reforzada",
    subtitle:
      "El estándar de oro en talleres domésticos exigentes: mecánica japonesa ultrasilenciosa, enhebrador automático de áncora inferior y costura impecable desde gasa hasta mezclilla.",
    features: [
      "Cuchilla inferior de acero templado con ajuste milimétrico de ancho de corte",
      "Enhebrador rápido para el áncora inferior que elimina el mayor dolor de cabeza de las overlock",
      "Convertidor de 2 hilos integrado para acabados ligeros y repulgos de alta costura",
    ],
    categoryType: "serger-machine",
    specs: {
      budget: "gama media-alta en Amazon",
      easeOfUse: "9.2/10 (Enhebrador Áncora)",
      projects: "Confección Profesional, Licra, Gasa y Jeans",
      compatibility: "Agujas 130/705 H o ELx705 · Conos Overlock",
    },
    queryUS: "Juki MO-654DE Portable Thread Serger",
    queryES: "Juki MO-654DE Remalladora Overlock",
    ctaLabel: "Ver Juki MO-654DE en Amazon",
  },
  SCHMETZ_ELX705_NEEDLES: {
    id: "schmetz-elx705-needles",
    badge: "📌 Agujas Oficiales Overlock / Coverstitch",
    title: "Schmetz ELx705 (80/12 y 90/14) — Pack de Agujas Especiales con Doble Ranura para Overlock",
    subtitle:
      "Diseñadas específicamente para altas velocidades de remalladoras y recubridoras: reducen saltos de puntada y evitan roturas de hilo en las áncoras.",
    features: [
      "Doble ranura delantera y trasera para formar bucles limpios con las áncoras de la overlock",
      "Vástago reforzado para soportar 1.300+ puntadas por minuto sin vibrar ni doblarse",
      "Compatibles con Brother 1034D/1034DX, Singer 14CG754/14HD854, Janome 8002D y Juki MO-654DE",
    ],
    categoryType: "needles",
    specs: {
      budget: "muy económico en Amazon",
      easeOfUse: "Instalación Universal Cabo Plano",
      projects: "Punto, Licra, Algodón y Recubierto",
      compatibility: "Sistema ELx705 (80/12 y 90/14)",
    },
    queryUS: "Schmetz ELx705 Serger Overlock Needles 80/12 90/14",
    queryES: "Agujas Schmetz ELx705 Overlock Remalladora",
    ctaLabel: "Ver Agujas Schmetz ELx705 en Amazon",
  },
  OLFA_ROTARY_MAT_KIT: {
    id: "olfa-rotary-mat-kit",
    badge: "📐 Corte de Precisión Japonés · 45 mm + Base A2",
    title: "Olfa 45 mm Cortador Rotativo + Tapete Autocicatrizante y Regla Acrílica de Patronaje",
    subtitle:
      "Corta patrones completos, tiras al bies, patchwork y telas resbaladizas en segundos con precisión milimétrica sin levantar la tela de la mesa.",
    features: [
      "Cuchilla japonesa de acero tungsteno de 45 mm con bloqueo automático de seguridad",
      "Base de corte autocicatrizante de doble cara que protege tu mesa y conserva el filo",
      "Ideal para cortar tela de punto, gasa, lino de cortinas y bloques de patchwork",
    ],
    categoryType: "thread-shears",
    specs: {
      budget: "precio variable en Amazon",
      easeOfUse: "9.5/10 (Corte Limpio Sin Esfuerzo)",
      projects: "Patronaje, Corte al Bies, Patchwork y Licra",
      compatibility: "Cuchillas de Repuesto Universales 45 mm",
    },
    queryUS: "Olfa 45mm Rotary Cutter Self Healing Cutting Mat Kit",
    queryES: "Olfa Cortador Rotativo 45mm y Base de Corte",
    ctaLabel: "Ver Kit Cortador Rotativo Olfa en Amazon",
  },
  PATTERN_RULERS_CURVES_KIT: {
    id: "pattern-rulers-curves-kit",
    badge: "📏 Patronaje en Casa · Curvas Francesas y Escuadra",
    title: "Set Completo de Reglas de Patronaje, Curvas Francesas, Regla de Cadera y Ruleta de Trazado",
    subtitle:
      "Todo lo necesario para clonar tu ropa favorita, unir dos tallas distintas en cintura y cadera o trazar sisas y escotes suaves sin ángulos forzados.",
    features: [
      "Acrílico transparente flexible con graduación milimétrica fácil de leer sobre papel kraft o seda",
      "Incluye curva francesa de sisas/escotes, regla de cadera, escuadra L y ruleta marcadora",
      "Imprescindible para añadir márgenes de costura de 1 cm o 1.5 cm a patrones estilo Burda",
    ],
    categoryType: "thread-shears",
    specs: {
      budget: "muy económico en Amazon",
      easeOfUse: "9.4/10 (Trazado Guiado)",
      projects: "Moldes Propios, Ajustes de Talla y Transformaciones",
      compatibility: "Escala Métrica (cm/mm) y Pulgadas",
    },
    queryUS: "French Curve Sewing Pattern Drafting Ruler Kit Metric",
    queryES: "Reglas Patronaje Costura Curva Francesa",
    ctaLabel: "Ver Set de Reglas de Patronaje en Amazon",
  },
  KAM_SNAPS_STARTER_KIT: {
    id: "kam-snaps-starter-kit",
    badge: "🔘 Broches Sin Coser · 360 Snaps + Pinza Metálica",
    title: "Kit Completo de Broches a Presión KAM Snaps T5 (24 Colores) con Pinza Metálica y Punzón",
    subtitle:
      "Coloca cierres duraderos y lavables en segundos en baberos de bebé, bolsas reutilizables, fundas de cojín y ropa infantil sin coser ojales.",
    features: [
      "Tenaza de aluminio resistente con adaptadores para tamaños T3, T5 y T8",
      "Incluye 360 juegos de broches de resina inoxidable lavables en lavadora y secadora",
      "Instalación en 10 segundos sobre tela reforzada con entretela",
    ],
    categoryType: "presser-feet",
    specs: {
      budget: "económico en Amazon",
      easeOfUse: "9.7/10 (Clic en 10 Segundos)",
      projects: "Baberos, Bolsos, Organizadores y Ropa de Bebé",
      compatibility: "Estándar T5 (12 mm)",
    },
    queryUS: "KAM Snaps Starter Kit with Pliers T5",
    queryES: "Kit Broches Presion KAM Snaps con Alicates",
    ctaLabel: "Ver Kit de Broches KAM Snaps en Amazon",
  },
  OLISO_M3PRO_IRON: {
    id: "oliso-m3pro-iron",
    badge: "♨️ Plancha Mini de Precisión · Luz LED + Vapor",
    title: "Oliso M3Pro Project Iron — Mini Plancha de Vapor para Costura, Patchwork y Entretelas",
    subtitle:
      "Diseñada para tenerla justo al lado de tu máquina de coser: calienta en 45 segundos, su punta estrecha abre costuras sin quemar tus dedos e ilumina las telas oscuras con LED.",
    features: [
      "Base de descanso de silicona Solemate incluida para apoyarla directamente en tu mesa de trabajo",
      "Doble voltaje y vapor continuo de alta potencia para pegar entretelas Pellon SF101 sin burbujas",
      "Apagado automático de seguridad y cable largo giratorio de 360°",
    ],
    categoryType: "thread-shears",
    specs: {
      budget: "precio variable en Amazon",
      easeOfUse: "9.6/10 (Ergonómica de Mesa)",
      projects: "Planchar Costuras, Patchwork, Entretelas y Cuellos",
      compatibility: "Uso Directo Sobre Tapete de Lana",
    },
    queryUS: "Oliso M3Pro Mini Project Steam Iron",
    queryES: "Oliso Mini Plancha Costura Vapor",
    ctaLabel: "Ver Plancha Mini Oliso M3Pro en Amazon",
  },
  PELLON_SF101_INTERFACING: {
    id: "pellon-sf101-interfacing",
    badge: "🧵 Entretela #1 Tejida 100 % Algodón",
    title: "Pellon SF101 Shape-Flex — Entretela Termoadhesiva Tejida 100 % Algodón para Bolsos y Camisas",
    subtitle:
      "La entretela favorita de modistas y creadores de bolsos: aporta cuerpo natural y firmeza sin acartonar ni despegarse tras decenas de lavados.",
    features: [
      "Tejido 100 % algodón con adhesivo termofusible de una cara que respeta la caída de la tela",
      "Evita arrugas en cuellos de camisa, tapetas de botones, bolsillos tote y neceseres",
      "Se corta al hilo igual que la tela principal y se fusiona con plancha de vapor en 10 segundos",
    ],
    categoryType: "thread-shears",
    specs: {
      budget: "muy económico por yarda/rollo",
      easeOfUse: "9.5/10 (Fusión Limpia Sin Burbujas)",
      projects: "Cuellos, Bolsos Tote, Neceseres y Tapetas",
      compatibility: "Telas Ligeras a Medias (Algodón, Lino, Popelín)",
    },
    queryUS: "Pellon SF101 Shape-Flex Woven Fusible Interfacing",
    queryES: "Entretela Termoadhesiva Algodon Tejida",
    ctaLabel: "Ver Entretela Pellon SF101 en Amazon",
  },
  DRITZ_TAILOR_HAM_ROLL: {
    id: "dritz-tailor-ham-roll",
    badge: "♨️ Acabado de Sastrería · Pinzas, Sisas y Mangas",
    title: "Dritz Jamón de Sastre (Tailor's Ham) + Manguero (Seam Roll) para Planchar Curvas",
    subtitle:
      "Imprescindible para planchar pinzas de pecho, copas de manga, cuellos y costuras de pantalón sin marcar el borde de la tela por el derecho.",
    features: [
      "Doble cara: lado de lana para temperaturas medias/bajas y lado de algodón para vapor alto",
      "Relleno firme de aserrín prensado que conserva la forma ergonómica del cuerpo",
      "El manguero cilíndrico permite abrir costuras de mangas y perneras sin arrugar el resto",
    ],
    categoryType: "thread-shears",
    specs: {
      budget: "económico en Amazon",
      easeOfUse: "9.8/10 (Resultados de Sastre)",
      projects: "Pinzas, Mangas, Hombros y Pantalones",
      compatibility: "Cualquier Plancha Doméstica o Mini",
    },
    queryUS: "Dritz Tailor Ham and Seam Roll Pressing Kit",
    queryES: "Jamon de Sastre Planchado Costura",
    ctaLabel: "Ver Jamón de Sastre y Manguero Dritz en Amazon",
  },
  BROTHER_PE545_EMBROIDERY: {
    id: "brother-pe545-embroidery",
    badge: "🎨 #1 Bordadora Económica WiFi · Bastidor 4×4",
    title: "Brother PE545 — Máquina de Bordar Computarizada con WiFi, Pantalla Táctil y 135 Diseños",
    subtitle:
      "La puerta de entrada más fácil al bordado computarizado doméstico: envía diseños PES desde tu PC o móvil por WiFi, personaliza toallas, uniformes y parches con precisión total.",
    features: [
      "Área de bordado de 4×4 pulgadas (10×10 cm) con pantalla táctil LCD a color para editar diseños",
      "Conectividad inalámbrica WiFi + puerto USB para importar tus propios diseños PES",
      "Enhebrador automático de aguja, cortahilos integrado y compatible con bobinas SA156 (Clase 15)",
    ],
    categoryType: "sewing-machine",
    specs: {
      budget: "mejor relación calidad-precio en bordadoras",
      easeOfUse: "9.4/10 (WiFi + Pantalla Táctil)",
      projects: "Nombres, Monogramas, Parches, Toallas y Ropa Infantil",
      compatibility: "Agujas Bordado 75/11 · Bobina SA156 · Hilo 40wt",
    },
    queryUS: "Brother PE545 Embroidery Machine WiFi",
    queryES: "Brother Bordadora Computarizada WiFi",
    ctaLabel: "Ver Brother PE545 en Amazon",
  },
  BROTHER_SE700_COMBO: {
    id: "brother-se700-combo",
    badge: "✨ 2 en 1: Coser + Bordar · WiFi + Bastidor 4×4",
    title: "Brother SE700 — Máquina Combinada de Coser (103 Puntadas) y Bordar Computarizada con WiFi",
    subtitle:
      "Si solo quieres una máquina para coser ropa, cortinas y además personalizar tus proyectos con bordados computarizados desde el móvil o PC, la SE700 lo hace todo.",
    features: [
      "Doble función: 103 puntadas de costura + brazo de bordado de 4×4 pulgadas con 135 diseños incluidos",
      "Transferencia inalámbrica WiFi vía Artspira y puerto USB para archivos PES",
      "Control de velocidad deslizante, cortahilos automático y 7 prensatelas Snap-On incluidos",
    ],
    categoryType: "sewing-machine",
    specs: {
      budget: "gama media en Amazon",
      easeOfUse: "9.3/10 (Combo Completo)",
      projects: "Costura General + Personalización y Proyectos ITH",
      compatibility: "Agujas 130/705 H · Bobina SA156 · Caña Baja",
    },
    queryUS: "Brother SE700 Sewing and Embroidery Machine",
    queryES: "Brother SE700 Maquina Coser y Bordar",
    ctaLabel: "Ver Brother SE700 (Coser y Bordar) en Amazon",
  },
  EMBROIDERY_STABILIZER_THREAD_KIT: {
    id: "embroidery-stabilizer-thread-kit",
    badge: "🧵 Pack Inicio Bordado · Hilos 40wt + Estabilizadores",
    title: "Kit Completo de Estabilizadores (Tear-Away, Cut-Away, Wash-Away) + 40 Conos de Hilo Bordado 40wt",
    subtitle:
      "Todo el material imprescindible para empezar a bordar sin frunces ni roturas desde el primer día en toallas, camisetas elásticas y algodón.",
    features: [
      "40 conos de hilo poliéster trilobal 40wt (500 m c/u) con brillo duradero resistente a lavados",
      "Estabilizadores Tear-Away (telas planas), Cut-Away (camisetas) y film hidrosoluble (toallas)",
      "Compatible con todas las bordadoras Brother PE545, SE700, SE2000, Singer y Janome",
    ],
    categoryType: "thread-shears",
    specs: {
      budget: "ahorro en pack Amazon",
      easeOfUse: "9.5/10 (Cero Roturas)",
      projects: "Toallas, Camisetas, Parches y Uniformes",
      compatibility: "Agujas Embroidery 75/11 + Hilo Bobina 60wt",
    },
    queryUS: "Machine Embroidery Thread 40wt and Stabilizer Tear Away Cut Away Kit",
    queryES: "Hilo Bordar Maquina 40wt y Estabilizador Bordado",
    ctaLabel: "Ver Kit de Hilos 40wt y Estabilizadores en Amazon",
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
      sectionTitle: "Las Mejores Máquinas de Coser Económicas para Empezar en Casa",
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

  // 6. Remalladoras Overlock / Sergers (Silo nuevo + reseñas y comparativas overlock)
  if (
    category === "overlock-y-remalladoras" ||
    text.includes("1034d") ||
    text.includes("14cg754") ||
    text.includes("14hd854") ||
    text.includes("8002d") ||
    text.includes("remalladora") ||
    text.includes("overlock") ||
    text.includes("serger") ||
    text.includes("654de") ||
    text.includes("coverstitch") ||
    text.includes("recubridora")
  ) {
    return {
      sectionTitle: "Remalladoras Overlock Domésticas y Agujas ELx705 en Amazon EE. UU.",
      sectionSubtitle:
        "Corta y remata los bordes interiores de camisetas, licra, pantalones y cortinas con acabado profesional de tienda.",
      products: [
        text.includes("14cg754") || text.includes("14hd854")
          ? CATALOG.SINGER_14CG754_SERGER
          : text.includes("654de")
          ? CATALOG.JUKI_MO654DE_SERGER
          : CATALOG.BROTHER_1034D_SERGER,
        CATALOG.SINGER_14CG754_SERGER,
        CATALOG.SCHMETZ_ELX705_NEEDLES,
      ],
      vsCompetitor: CATALOG.JUKI_MO654DE_SERGER,
    };
  }

  // 6B. Bordado Computarizado y Personalización (Silo nuevo + reseñas/comparativas bordado)
  if (
    category === "bordado-computarizado-y-personalizacion" ||
    text.includes("bordar") ||
    text.includes("bordado") ||
    text.includes("pe545") ||
    text.includes("se700") ||
    text.includes("se2000") ||
    text.includes("estabilizador") ||
    text.includes("bastidor") ||
    text.includes("40wt")
  ) {
    return {
      sectionTitle: "Máquinas de Bordar Computarizadas, Hilos 40wt y Estabilizadores en Amazon",
      sectionSubtitle:
        "Personaliza uniformes, toallas, parches y camisetas con precisión WiFi, estabilizadores Tear-Away/Cut-Away e hilo poliéster trilobal.",
      products: [
        text.includes("se700") || text.includes("se2000")
          ? CATALOG.BROTHER_SE700_COMBO
          : CATALOG.BROTHER_PE545_EMBROIDERY,
        CATALOG.BROTHER_SE700_COMBO,
        CATALOG.EMBROIDERY_STABILIZER_THREAD_KIT,
      ],
      vsCompetitor: CATALOG.BROTHER_PE545_EMBROIDERY,
    };
  }

  // 6C. Patronaje, Corte y Moldes (Silo nuevo + cortadores rotativos y reglas)
  if (
    category === "patronaje-corte-y-moldes" ||
    text.includes("patron") ||
    text.includes("molde") ||
    text.includes("rotativo") ||
    text.includes("olfa") ||
    text.includes("curva-francesa") ||
    text.includes("curvas-francesas") ||
    text.includes("regla-de-patchwork") ||
    text.includes("tapete-autocicatrizante")
  ) {
    return {
      sectionTitle: "Herramientas de Patronaje, Corte Rotativo 45 mm y Reglas Métricas en Amazon",
      sectionSubtitle:
        "Corta patrones completos y telas resbaladizas con precisión milimétrica usando cuchilla de 45 mm, base autocicatrizante y curvas francesas.",
      products: [
        CATALOG.OLFA_ROTARY_MAT_KIT,
        CATALOG.PATTERN_RULERS_CURVES_KIT,
        CATALOG.GUTERMANN_THREAD_SHEARS_KIT,
      ],
      vsCompetitor: CATALOG.PATTERN_RULERS_CURVES_KIT,
    };
  }

  // 6D. Planchado, Entretelas y Acabados Profesionales (Silo nuevo + planchas, Pellon, jamón)
  if (
    category === "planchado-entretelas-y-acabados-profesionales" ||
    text.includes("plancha") ||
    text.includes("oliso") ||
    text.includes("rowenta") ||
    text.includes("entretela") ||
    text.includes("pellon") ||
    text.includes("jamon") ||
    text.includes("clapper") ||
    text.includes("manguero")
  ) {
    return {
      sectionTitle: "Planchas de Costura, Entretela Pellon SF101 y Acabados de Sastrería en Amazon",
      sectionSubtitle:
        "Consigue cuellos nítidos, costuras planas sin brillos y curvas profesionales con entretela tejida 100 % algodón y jamón de sastre.",
      products: [
        CATALOG.OLISO_M3PRO_IRON,
        CATALOG.PELLON_SF101_INTERFACING,
        CATALOG.DRITZ_TAILOR_HAM_ROLL,
      ],
      vsCompetitor: CATALOG.PELLON_SF101_INTERFACING,
    };
  }

  // 6E. Costura Creativa, Bolsos y Accesorios (Silo nuevo + KAM snaps, Clover, guata)
  if (
    category === "costura-creativa-bolsos-y-accesorios" ||
    text.includes("bolso") ||
    text.includes("tote") ||
    text.includes("neceser") ||
    text.includes("kam") ||
    text.includes("broche") ||
    text.includes("bies") ||
    text.includes("patchwork") ||
    text.includes("guata")
  ) {
    return {
      sectionTitle: "Accesorios Imprescindibles para Bolsos, Neceseres y Costura Creativa en Amazon",
      sectionSubtitle:
        "Refuerza tus bolsos con entretela Pellon SF101, coloca broches a presión en segundos y cose capas acolchadas sin que resbalen.",
      products: [
        CATALOG.PELLON_SF101_INTERFACING,
        CATALOG.KAM_SNAPS_STARTER_KIT,
        CATALOG.WALKING_FOOT_LOW_SHANK,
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
