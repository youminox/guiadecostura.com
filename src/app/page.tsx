import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import ArticleCard from "@/components/ArticleCard";
import ReadingProgress from "@/components/ReadingProgress";
import SplitHeading from "@/components/SplitHeading";
import OpenChatButton from "@/components/OpenChatButton";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { JsonLd } from "@/components/Breadcrumbs";
import Hero from "@/components/home/Hero";
import ScrollStory from "@/components/home/ScrollStory";
import SewingMechanismSvg from "@/components/home/SewingMechanismSvg";
import CompatibilityOrbit, { type OrbitItem } from "@/components/home/CompatibilityOrbit";
import MetricsCounters, { type MetricItem } from "@/components/home/MetricsCounters";
import StitchComparisonSlider from "@/components/home/StitchComparisonSlider";
import MomentsCarousel, { type Moment } from "@/components/home/MomentsCarousel";
import MachineAndAccessoryFinder, {
  type SewingMachineTier,
} from "@/components/home/MachineAndAccessoryFinder";
import { getContextualAmazonProducts } from "@/lib/amazon";
import {
  SITE_URL,
  OG_DEFAULT,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
  SEWING_DISCLAIMER,
  ambient,
  getAllContent,
  getArticlesIn,
  getByPath,
  getCategories,
  safeHref,
  type Article,
} from "@/lib/content";

export const metadata: Metadata = {
  title:
    "Guía de Costura 2026: Tu Primera Máquina de Coser en Amazon EE. UU., Proyectos y Agujas Compatibles",
  description:
    "Guía en español para quienes quieren comprar su primera máquina de coser: comparamos Brother CS7000X, Singer Heavy Duty 4423 y Brother XM2701 según presupuesto, facilidad de uso y proyectos (desde arreglar un pantalón hasta coser cortinas), además de agujas 130/705 H, bobinas Clase 15 y prensatelas compatibles en Amazon Estados Unidos.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title:
      "Guía de Costura: Comparativas de Máquinas de Coser en Amazon US, Proyectos y Repuestos",
    description:
      "600 guías especializadas para elegir tu primera máquina de coser según tu presupuesto, arreglar pantalones, coser cortinas y acertar con agujas, bobinas y prensatelas compatibles.",
    images: [
      {
        url: OG_DEFAULT(),
        width: 1200,
        height: 675,
        alt: "Máquina de coser doméstica en taller luminoso con pantalones, cortinas y agujas compatibles",
      },
    ],
  },
};

const FAQ = [
  {
    q: "¿Cuál es la mejor primera máquina de coser para comprar en Amazon Estados Unidos?",
    a: "Depende de tu presupuesto y de los proyectos que quieras hacer: si buscas una primera máquina económica por menos de $150 para arreglar pantalones, poner cierres y hacer cojines, la Brother XM2701 (27 puntadas y 6 prensatelas) es imbatible. Si tienes ~$210–$239 y quieres la máxima facilidad de uso con control electrónico de velocidad, 10 prensatelas y mesa extensible para cortinas y acolchados, la Brother CS7000X es la #1 en Amazon US. Y si tu prioridad es subir dobladillos gruesos de jeans vaqueros, coser lona o cortinas blackout pesadas (~$199–$229), elige la Singer Heavy Duty 4423 o 4452 (o la Brother ST371HD Strong & Tough).",
  },
  {
    q: "¿Qué es mejor para un principiante: una máquina de coser mecánica o una computarizada?",
    a: "Una máquina computarizada como la Brother CS7000X suele ser más fácil para un principiante absoluto porque incorpora un deslizador que limita la velocidad máxima (aunque pises el pedal a fondo, la máquina cose despacio), botón para dejar la aguja siempre clavada abajo al girar esquinas y pantalla que te dice exactamente qué letra de prensatelas poner. En cambio, una mecánica como la Janome 2212 o la Singer Heavy Duty 4423 se ajusta con ruedas físicas, tiene gran fuerza de perforación y una mecánica muy sencilla de mantener durante décadas.",
  },
  {
    q: "¿Qué máquinas de coser sirven tanto para arreglar un pantalón vaquero (jean) como para coser cortinas?",
    a: "Para ambos proyectos necesitas dos cosas: fuerza de perforación en la costura lateral del jean (donde se juntan hasta 8 o 9 capas de mezclilla) y arrastre parejo para los tramos largos de una cortina. La Brother CS7000X (que ya incluye mesa ancha y prensatelas de doble arrastre Walking Foot), la Singer Heavy Duty 4452 (que también incluye Walking Foot y motor de 1.100 ppm) y la Brother ST371HD Strong & Tough cumplen perfectamente ambas tareas si les colocas una aguja Schmetz Jeans 100/16 para los vaqueros y una 90/14 para las cortinas.",
  },
  {
    q: "¿Qué agujas son compatibles con mi máquina de coser Brother, Singer o Janome?",
    a: "Prácticamente el 99 % de las máquinas de coser domésticas modernas vendidas en Estados Unidos (Brother, Singer, Janome, Juki, Bernette, Babylock) utilizan el mismo estándar universal: el sistema 130/705 H (también llamado HAx1 o 15x1), que se reconoce porque tiene un lado plano en la parte superior del cabo. Lo que debes cambiar según tu proyecto es la punta y el calibre: 80/12 Universal para algodón y camisas, 90/14 Universal para cortinas y pantalones de vestir, 100/16 Jeans/Denim (punta aguda reforzada) para mezclilla y Ballpoint/Stretch (punta de bola) para camisetas y telas elásticas.",
  },
  {
    q: "¿Qué bobinas (canillas) debo comprar en Amazon para que no se hagan nudos debajo de la tela?",
    a: "Nunca mezcles bobinas al azar, aunque parezcan iguales a simple vista. Las máquinas Brother actuales (CS7000X, XM2701, GX37, ST371HD, XR3774, SE700), las Singer Heavy Duty (4411, 4423, 4432, 4452, M1500) y la mayoría de las Janome usan bobinas transparentes de plástico Clase 15 (en Brother llamadas SA156), que miden exactamente 11.5 mm de alto y son planas. Algunos modelos específicos de Singer usan Clase 15J (ligeramente curvadas) o Clase 66 (10.8 mm). Usar una bobina metálica o de otra altura en un canillero horizontal Drop-In descalibra la tensión y provoca bolas de hilo.",
  },
  {
    q: "¿Cómo sé si un kit de prensatelas de Amazon es compatible con mi máquina de coser?",
    a: "Comprueba si tu máquina es de Caña Baja (Low Shank), que es el estándar en casi todas las Brother, Singer, Janome y Juki domésticas: mide la distancia desde el centro del tornillo que sujeta el soporte del prensatelas hasta la placa de aguja con el prensatelas bajado; si mide 1/2 pulgada (~12.7 mm), es Caña Baja y acepta todos los prensatelas universales Snap-On y el prensatelas de doble arrastre (Walking Foot) de caña baja.",
  },
  {
    q: "¿Por qué se hacen bolas de hilo debajo de la tela cuando empiezo a coser?",
    a: "Paradójicamente, cuando el enredo o 'nido de pájaro' sale debajo de la tela, el 95 % de las veces la culpa es de haber enhebrado el hilo SUPERIOR con la palanca del prensatelas bajada. Cuando el prensatelas está abajo, los discos de tensión están cerrados y el hilo no entra entre ellos. Levanta siempre el prensatelas antes de enhebrar arriba, usa una bobina Clase 15 compatible y sujeta las dos hebras de hilo durante las primeras 2 puntadas.",
  },
];

const CLAIMS = [
  "Brother CS7000X (70 Puntadas + Mesa Ancha)",
  "Singer Heavy Duty 4423 y 4452 (Motor +60% Potencia)",
  "Brother XM2701 (#1 Calidad-Precio < $150)",
  "Agujas Compatibles Sistema Universal 130/705 H",
  "Bobinas Transparentes Clase 15 (SA156 · 11.5 mm)",
  "Prensatelas Universales Caña Baja Snap-On",
  "Dobladillos de Pantalón, Jeans y Cortinas en Casa",
  "Ofertas Verificadas en Amazon EE. UU. y España",
];

const CLAIMS_2 = [
  "Brother ST371HD Strong & Tough",
  "Janome 2212 & Janome HD3000 Aluminio",
  "Remalladora Overlock Brother 1034D",
  "Agujas Schmetz Jeans 100/16 & Ballpoint",
  "Prensatelas Doble Arrastre (Walking Foot)",
  "Hilos Gütermann Sew-All 100% Poliéster",
  "Tijeras de Sastre Fiskars RazorEdge 8\"",
  "Soluciones de Tensión y Enhebrado en 30 s",
];

export default function Home() {
  const cats = getCategories();
  const all = getAllContent();
  const heroImg = ambient("home-hero-costura", "/img/ambiente/home-hero-costura.webp");

  const orbit: OrbitItem[] = [
    {
      k: "maquina",
      name: "Tu Primera Máquina de Coser",
      img: null,
      icon: "🪡",
      role: "El motor de tu taller según presupuesto, facilidad y proyectos",
      d: "Elegir bien entre una computarizada fácil con control de velocidad (Brother CS7000X), una económica intuitiva (Brother XM2701) o una mecánica potente (Singer Heavy Duty 4423 / Janome 2212) te ahorra años de frustración.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-maquinas-de-coser-para-principiantes-amazon/"),
    },
    {
      k: "agujas",
      name: "Agujas Sistema 130/705 H",
      img: null,
      icon: "📌",
      role: "Estándar universal de cabo plano (calibres 70/10 a 110/18)",
      d: "Todas las máquinas domésticas modernas Brother, Singer y Janome usan agujas 130/705 H. Poner una Schmetz 100/16 Jeans para vaqueros, 90/14 para cortinas o Ballpoint para camisetas evita roturas y saltos de puntada.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-agujas-para-maquina-de-coser-compatibles-amazon/"),
    },
    {
      k: "bobinas",
      name: "Bobinas Clase 15 (SA156 · 11.5 mm)",
      img: null,
      icon: "🧵",
      role: "Canillas transparentes calibradas para canillero Drop-In",
      d: "Las bobinas Clase 15 (11.5 mm de altura, código SA156 en Brother) son compatibles con Brother, Singer Heavy Duty y Janome. Usar plástico transparente original en canilleros superiores evita nudos debajo de la tela.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-bobinas-y-canillas-compatibles-brother-singer-janome/"),
    },
    {
      k: "prensatelas",
      name: "Prensatelas Caña Baja Snap-On",
      img: null,
      icon: "🦶",
      role: "Cambio en 2 segundos para cierres, ojales y dobladillos",
      d: "Más del 95 % de las máquinas domésticas usan caña baja (Low Shank). Con un clic cambias entre el prensatelas de cierres, puntada invisible para pantalones de vestir, dobladillo enrollado de cortinas o sobrehilado.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-kits-de-prensatelas-compatibles-cana-baja/"),
    },
    {
      k: "walkingfoot",
      name: "Prensatelas Doble Arrastre",
      img: null,
      icon: "🪟",
      role: "Walking Foot para cortinas largas, blackout, cuero y acolchados",
      d: "Añade dientes de arrastre en la parte superior para que las dos capas de una cortina de 2.5 metros o el dobladillo de un pantalón grueso avancen exactamente a la misma velocidad sin ondularse.",
      href: safeHref("/resenas-maquinas-de-coser/prensatelas-doble-arrastre-walking-foot-universal/"),
    },
    {
      k: "hilo",
      name: "Hilo 100% Poliéster Sin Pelusa",
      img: null,
      icon: "🧶",
      role: "Gütermann Sew-All / Coats & Clark para tensión estable",
      d: "Un hilo de poliéster de fibra continua no se deshilacha en el ojo de la aguja ni llena de pelusa los discos de tensión, logrando costuras fuertes en pantalones y cortinas.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-hilos-para-maquina-de-coser-en-amazon/"),
    },
    {
      k: "tension",
      name: "Tensión (Dial 4–5) y Puntadas",
      img: null,
      icon: "🔧",
      role: "Equilibrio exacto entre hilo de aguja e hilo de bobina",
      d: "Aprender a enhebrar siempre con el prensatelas levantado y ajustar el largo de puntada (2.5 mm ropa, 3.5 mm jeans y cortinas) elimina para siempre las bolas de hilo.",
      href: safeHref("/ajuste-de-tension-y-solucion-de-problemas/"),
    },
    {
      k: "tijeras",
      name: "Tijeras de Sastre y Limpieza",
      img: null,
      icon: "✂️",
      role: "Corte preciso Fiskars 8\" y cepillado de caja de bobina",
      d: "Unas tijeras exclusivas para tela y limpiar la pelusa bajo la placa de aguja cada 3 proyectos mantienen tu máquina cosiendo suave como el primer día.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-tijeras-de-sastre-y-cortadores-rotatorios/"),
    },
  ];

  const metrics: MetricItem[] = [
    {
      v: 129,
      dec: 0,
      u: "USD",
      l: "Presupuesto inicial recomendado",
      pct: 95,
      note: "Brother XM2701 o Singer M1500 en Amazon US",
    },
    {
      v: 11.5,
      dec: 1,
      u: "mm",
      l: "Altura exacta Bobina Clase 15",
      pct: 98,
      note: "Estándar SA156 Brother, Singer HD y Janome",
    },
    {
      v: 1100,
      dec: 0,
      u: "ppm",
      l: "Velocidad máxima Heavy Duty",
      pct: 94,
      note: "Singer Heavy Duty 4423 / 4452 para jeans y cortinas",
    },
    {
      v: 100,
      dec: 0,
      u: "/16",
      l: "Calibre aguja para jeans y lona",
      pct: 96,
      note: "Sistema universal 130/705 H punta Denim",
    },
    {
      v: 1,
      dec: 0,
      u: "paso",
      l: "Ojalador automático a medida",
      pct: 100,
      note: "Colocas tu botón en el prensatelas A y cose solo",
    },
    {
      v: 8,
      dec: 0,
      u: "horas",
      l: "Vida útil óptima de cada aguja",
      pct: 90,
      note: "Cambiarla a tiempo evita el 80% de puntadas saltadas",
    },
  ];

  const moments: Moment[] = [
    {
      img: ambient("home-brother-cs7000x", heroImg),
      t: "Brother CS7000X a Fondo",
      d: "Por qué su control de velocidad, mesa ancha y 10 prensatelas la hacen la #1 para principiantes en Amazon.",
      href: safeHref("/resenas-maquinas-de-coser/brother-cs7000x-computarizada/"),
      alt: "Máquina de coser computarizada Brother CS7000X con mesa extensible",
    },
    {
      img: ambient("home-singer-4423", heroImg),
      t: "Singer Heavy Duty 4423 vs 4452",
      d: "Motor de 1.100 ppm para dobladillos de jeans y cortinas: ¿cuál de las dos versiones te conviene comprar?",
      href: safeHref("/comparativas/singer-heavy-duty-4423-vs-4452/"),
      alt: "Máquina de coser Singer Heavy Duty 4423 cosiendo mezclilla gruesa",
    },
    {
      img: ambient("home-pantalones-jeans", heroImg),
      t: "Subir el Bajo de un Pantalón o Jean",
      d: "Técnica paso a paso para cruzar la costura gruesa sin romper la aguja 100/16 y conservar el dobladillo original.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-maquinas-de-coser-para-arreglar-pantalones-y-jeans/"),
      alt: "Dobladillo de pantalón vaquero cosido en máquina doméstica",
    },
    {
      img: ambient("home-cortinas-hogar", heroImg),
      t: "Cómo Coser Cortinas Rectas en Casa",
      d: "Cálculo de tela, cabezal con cinta fruncidora u ojales y uso del prensatelas de doble arrastre (Walking Foot).",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-maquinas-de-coser-para-cortinas-y-hogar/"),
      alt: "Confección de cortinas de lino en máquina de coser doméstica",
    },
    {
      img: ambient("home-agujas-130-705h", heroImg),
      t: "Tabla de Agujas 130/705 H y Calibres",
      d: "Cómo leer los números 70/10, 80/12, 90/14 y 100/16 y elegir entre Universal, Jeans, Ballpoint y Stretch.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-agujas-para-maquina-de-coser-compatibles-amazon/"),
      alt: "Estuche de agujas Schmetz 130/705 H codificadas por colores",
    },
    {
      img: ambient("home-bobinas-clase-15", heroImg),
      t: "Bobinas Clase 15 (SA156) vs 15J vs 66",
      d: "Medidas en milímetros y tabla por marca para comprar las canillas exactas y olvidarte de los enredos.",
      href: safeHref("/comparativas/bobinas-clase-15-vs-clase-15j-vs-clase-66/"),
      alt: "Bobinas transparentes Clase 15 devanadas con hilo de colores",
    },
    {
      img: ambient("home-prensatelas-cana-baja", heroImg),
      t: "Guía de Prensatelas de Caña Baja",
      d: "Para qué sirve cada prensatelas del kit de 32 piezas Snap-On y cómo instalar el Walking Foot en 1 minuto.",
      href: safeHref("/mejores-maquinas-y-accesorios/mejores-kits-de-prensatelas-compatibles-cana-baja/"),
      alt: "Kit de prensatelas universales de caña baja snap-on para máquina de coser",
    },
  ];

  const finderOptions: SewingMachineTier[] = [
    {
      key: "cs7000x",
      label: "Brother CS7000X (Más Fácil + Cortinas y Ropa)",
      budgetUsd: "~$210–$239 USD",
      needleSystem: "130/705 H (70/10 a 100/16)",
      bobbinClass: "Clase 15 (SA156 · 11.5 mm)",
      shankType: "Caña Baja Snap-On (10 incl.)",
      img: ambient("home-brother-cs7000x", heroImg),
      alt: "Máquina de coser computarizada Brother CS7000X con mesa ancha",
      idealFor:
        "Quienes buscan la primera máquina más fácil de usar en Amazon EE. UU.: tiene limitador de velocidad para aprender sin miedo, 10 prensatelas (incluyendo Walking Foot) y mesa ancha para cortinas y pantalones.",
      reviewHref: safeHref("/resenas-maquinas-de-coser/brother-cs7000x-computarizada/"),
      productKey: "BROTHER_CS7000X",
    },
    {
      key: "singer4423",
      label: "Singer Heavy Duty 4423 (Jeans y Telas Gruesas)",
      budgetUsd: "~$189–$219 USD",
      needleSystem: "130/705 H (90/14 y 100/16 Denim)",
      bobbinClass: "Clase 15 Transparente",
      shankType: "Caña Baja Snap-On",
      img: ambient("home-singer-4423", heroImg),
      alt: "Máquina de coser Singer Heavy Duty 4423 para jeans y cortinas pesadas",
      idealFor:
        "Quienes priorizan fuerza de motor (+60 % potencia y 1.100 puntadas/minuto) para subir dobladillos originales de pantalones vaqueros, coser cortinas blackout gruesas, lona y tapicería ligera.",
      reviewHref: safeHref("/resenas-maquinas-de-coser/singer-heavy-duty-4423/"),
      productKey: "SINGER_HEAVY_DUTY_4423",
    },
    {
      key: "xm2701",
      label: "Brother XM2701 (Mejor Presupuesto < $150)",
      budgetUsd: "~$125–$145 USD",
      needleSystem: "130/705 H (80/12 y 90/14)",
      bobbinClass: "Clase 15 (SA156 · 11.5 mm)",
      shankType: "Caña Baja Snap-On (6 incl.)",
      img: ambient("home-pantalones-jeans", heroImg),
      alt: "Máquina de coser Brother XM2701 económica para principiantes",
      idealFor:
        "Quienes quieren gastar menos de $150 en Amazon EE. UU. sin caer en mini-máquinas de juguete: cose bajos de pantalón, cierres, cojines y cortinas ligeras con ojal en 1 paso y enhebrador automático.",
      reviewHref: safeHref("/resenas-maquinas-de-coser/brother-xm2701-principiantes/"),
      productKey: "BROTHER_XM2701",
    },
  ];

  const POPULAR_PATHS = [
    "/mejores-maquinas-y-accesorios/mejores-maquinas-de-coser-para-principiantes-amazon/",
    "/comparativas/brother-cs7000x-vs-singer-heavy-duty-4423/",
    "/resenas-maquinas-de-coser/brother-cs7000x-computarizada/",
    "/resenas-maquinas-de-coser/singer-heavy-duty-4423/",
    "/resenas-maquinas-de-coser/brother-xm2701-principiantes/",
    "/mejores-maquinas-y-accesorios/mejores-agujas-para-maquina-de-coser-compatibles-amazon/",
  ];
  const popular: Article[] = POPULAR_PATHS.map((p) => getByPath(p)).filter(
    Boolean
  ) as Article[];
  for (const a of all) {
    if (popular.length >= 6) break;
    if (!a.isPillar && !popular.includes(a)) popular.push(a);
  }

  const homeAmazon = getContextualAmazonProducts(
    "home",
    "mejores-maquinas-y-accesorios",
    "Mejores Máquinas de Coser para Principiantes en Amazon"
  );

  return (
    <>
      <ReadingProgress />
      <Header variant="dark" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              url: `${SITE_URL}/`,
              name: "Guía de Costura 2026: Tu Primera Máquina de Coser en Amazon EE. UU., Proyectos y Agujas Compatibles",
              inLanguage: "es",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              primaryImageOfPage: `${SITE_URL}${heroImg}`,
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <main>
        {/* 1–2. Hero 3D Tilt + Partículas + Buscador */}
        <Hero heroImage={heroImg} />

        {/* 3. Doble Cinta Marquee en sentido opuesto */}
        <div className="relative border-b border-[var(--line)] bg-white py-5">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track font-display text-lg font-bold text-fxink/80"
                aria-hidden={k === 1}
              >
                {CLAIMS.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-fxlime to-fxblue" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="marquee reverse mt-3" aria-hidden>
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track text-sm font-semibold uppercase tracking-[0.14em] text-prune/75"
              >
                {CLAIMS_2.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-drinklight" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 4. ¿Cómo elegir tu primera máquina de coser? + Mosaico Spotlight (.spot) */}
        <section id="que-es" className="wrap py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Guía de Compra en Español para Amazon EE. UU.
              </span>
              <SplitHeading
                text="Tu primera máquina de coser,"
                accent={{
                  text: "comparada por presupuesto, facilidad y proyectos",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-[var(--muted)]" data-reveal>
                Elegir tu primera máquina de coser no consiste en comprar la que
                tenga más botones, sino la que tenga un{" "}
                <strong className="text-fxink">chasis interno metálico</strong>,
                un canillero superior antiatascos y la fuerza de arrastre
                adecuada para tus proyectos reales:{" "}
                <strong className="text-fxink">
                  desde arreglar el dobladillo de un pantalón o un jean hasta
                  coser las cortinas de toda tu casa
                </strong>
                .
              </p>
              <div
                className="mt-6 rounded-2xl border border-amber-300/60 bg-amber-50/70 p-5"
                data-reveal
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-900">
                  🪡 Cómo acertar según tu presupuesto y proyecto en Amazon
                </p>
                <ul className="mt-2 space-y-1.5 text-[0.95rem] text-fxink">
                  <li>
                    • <strong>Menos de $150 USD (Mejor iniciación):</strong> la{" "}
                    <strong>Brother XM2701</strong> incluye 6 prensatelas, ojal
                    en 1 paso y brazo libre para subir bajos de pantalón y coser
                    cojines sin esfuerzo.
                  </li>
                  <li>
                    • <strong>~$210–$239 USD (La más fácil y completa):</strong>{" "}
                    la <strong>Brother CS7000X</strong> añade control deslizante
                    de velocidad, 10 prensatelas (con Walking Foot) y mesa ancha
                    para cortinas y acolchados.
                  </li>
                  <li>
                    • <strong>~$199–$239 USD (Potencia para jeans y lona):</strong>{" "}
                    la <strong>Singer Heavy Duty 4423 / 4452</strong> y la{" "}
                    <strong>Brother ST371HD</strong> atraviesan dobladillos
                    gruesos de mezclilla con aguja 100/16.
                  </li>
                  <li>
                    • <strong>Repuestos 100 % compatibles:</strong> te indicamos
                    qué <strong>agujas 130/705 H</strong>,{" "}
                    <strong>bobinas Clase 15 (SA156)</strong> y{" "}
                    <strong>prensatelas de caña baja</strong> usa cada modelo.
                  </li>
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href="/comparativas/brother-cs7000x-vs-singer-heavy-duty-4423/"
                  className="btn btn-buy shine"
                  data-magnetic
                >
                  Comparativa: Brother CS7000X vs Singer 4423
                </Link>
                <Link
                  href="/mejores-maquinas-y-accesorios/mejores-agujas-para-maquina-de-coser-compatibles-amazon/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  Guía de agujas, bobinas y prensatelas
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                className="relative col-span-2 aspect-[16/8] overflow-hidden rounded-3xl shadow-[0_30px_60px_-35px_rgba(30,15,5,0.6)]"
                data-reveal
              >
                <Image
                  src={ambient("home-cortinas-hogar", heroImg)}
                  alt="Rincón de costura en casa con máquina de coser, bobinas Clase 15, agujas Schmetz y tela de cortinas"
                  fill
                  sizes="(max-width:1024px) 100vw, 600px"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-fxink">
                  De arreglar pantalones a confeccionar cortinas en casa
                </span>
              </div>
              {[
                [
                  "💵",
                  "Por Presupuesto Real",
                  "Filtramos las mini-máquinas de juguete que se rompen al mes y comparamos modelos reales desde $100 hasta $450.",
                ],
                [
                  "✨",
                  "Facilidad sin Miedo",
                  "Bobina superior transparente Drop-In, enhebrador automático y regulador de velocidad para principiantes.",
                ],
                [
                  "👖",
                  "Pantalones a Cortinas",
                  "Sabrás de antemano cuántas capas de jean cose cada máquina y cuál incluye mesa ancha para cortinas.",
                ],
                [
                  "🪡",
                  "Compatibilidad Exacta",
                  "Tablas verificadas de agujas 130/705 H, bobinas Clase 15 / 15J / 66 y prensatelas de caña baja Snap-On.",
                ],
              ].map(([e, t, d], i) => (
                <div
                  key={t}
                  className="card spot p-5"
                  data-reveal
                  data-reveal-delay={String(i)}
                >
                  <p className="text-2xl" aria-hidden>
                    {e}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold leading-tight">
                    {t}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ScrollStory: Los 4 proyectos paso a paso (de pantalón a cortinas) */}
        <ScrollStory />

        {/* 6. Ciencia Mecánica de Agujas 130/705 H, Bobinas Clase 15 y Prensatelas (SewingMechanismSvg) */}
        <section className="relative isolate overflow-hidden bg-[#0f0d0c] py-24 text-white">
          <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-fxblue/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-prune/40 blur-3xl" />
          <div className="hero-grid opacity-50" />
          <div className="wrap relative grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="eyebrow !text-fxlime" data-reveal>
                Compatibilidad Mecánica sin Errores
              </span>
              <SplitHeading
                text="Por qué el 85% de los fallos al coser"
                accent={{
                  text: "se resuelven con la aguja y bobina correctas",
                  className: "text-gradient",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-white/75" data-reveal>
                Muchos principiantes creen que su máquina de coser vino
                defectuosa cuando salta puntadas en una camiseta o hace bolas de
                hilo al subir un pantalón. En{" "}
                <strong className="text-white">GuiaDeCostura.com</strong> te
                enseñamos la tríada de compatibilidad mecánica:{" "}
                <strong className="text-white">
                  Agujas sistema 130/705 H del calibre y punta adecuados
                </strong>
                ,{" "}
                <strong className="text-white">
                  Bobinas Clase 15 (SA156 de 11.5 mm)
                </strong>{" "}
                y{" "}
                <strong className="text-white">
                  Prensatelas de Caña Baja (Low Shank Snap-On)
                </strong>
                .
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3" data-reveal>
                {[
                  ["📌", "Aguja 130/705 H"],
                  ["🧵", "Bobina Clase 15"],
                  ["🦶", "Caña Baja Snap-On"],
                ].map(([e, t]) => (
                  <div key={t} className="glass p-4 text-center">
                    <p className="text-2xl" aria-hidden>
                      {e}
                    </p>
                    <p className="mt-1 text-sm font-semibold">{t}</p>
                  </div>
                ))}
              </div>
              <div className="glass mt-6 p-5 text-sm text-white/75" data-reveal>
                <strong className="text-white">
                  ¿Cómo cruzar la costura gruesa al subir el bajo de un jean sin
                  romper la aguja?
                </strong>{" "}
                Instala una aguja <strong>Schmetz Jeans 100/16</strong>, pon
                largo de puntada en <strong>3.5 mm</strong> y, justo al subir al
                escalón de la costura lateral, presiona el{" "}
                <em>botón negro nivelador</em> del prensatelas <code>J</code>{" "}
                para mantenerlo horizontal.
              </div>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href={safeHref(
                    "/resenas-maquinas-de-coser/agujas-schmetz-universal-y-jeans-130-705h/"
                  )}
                  className="btn btn-glass"
                  data-magnetic
                >
                  Ver guía de agujas Schmetz 130/705 H
                </Link>
                <Link
                  href={safeHref(
                    "/resenas-maquinas-de-coser/bobinas-brother-sa156-clase-15/"
                  )}
                  className="btn btn-glass"
                  data-magnetic
                >
                  Qué máquinas usan bobina Clase 15 (SA156)
                </Link>
              </div>
            </div>
            <div data-reveal>
              <SewingMechanismSvg />
            </div>
          </div>
        </section>

        {/* 7. Órbita interactiva de los 8 componentes compatibles */}
        <section className="wrap py-24">
          <CompatibilityOrbit items={orbit} center={heroImg} />
        </section>

        {/* 8. Contadores animados + Tabla comparativa por Presupuesto, Facilidad, Proyectos y Repuestos */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#211510] via-[#0f0d0c] to-[#3b1509] py-24 text-white">
          <div className="hero-aurora opacity-40" />
          <div className="wrap relative grid items-start gap-12 lg:grid-cols-[1.18fr_1fr]">
            <div>
              <span className="eyebrow !text-fxlime" data-reveal>
                Especificaciones y Compatibilidad Verificada
              </span>
              <SplitHeading
                text="Compara modelos y repuestos antes de"
                accent={{ text: "comprar en Amazon EE. UU.", className: "text-gradient" }}
                className="section-title mt-3"
              />
              <p className="mt-4 max-w-xl text-white/70" data-reveal>
                Verificamos el rango de precio en dólares, el nivel de facilidad
                para quien cose por primera vez, qué proyectos soporta cada
                motor y qué agujas, bobinas y prensatelas utiliza.
              </p>
              <div className="mt-8">
                <MetricsCounters data={metrics} />
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/comparativas/brother-cs7000x-vs-singer-heavy-duty-4423/"
                  className="btn btn-lime shine text-sm"
                  data-magnetic
                >
                  Brother CS7000X vs Singer Heavy Duty 4423
                </Link>
                <Link
                  href="/comparativas/brother-xm2701-vs-singer-m1500/"
                  className="btn btn-glass text-sm"
                  data-magnetic
                >
                  Brother XM2701 vs Singer M1500 (Menos de $150)
                </Link>
              </div>
            </div>

            <div
              className="rounded-3xl border border-white/15 bg-white/95 p-5 sm:p-6 text-fxink shadow-2xl"
              data-reveal
            >
              <span className="inline-block rounded-full bg-fxsky px-3 py-1 text-xs font-extrabold text-fxbluedeep">
                📊 Tabla Comparativa Oficial Amazon EE. UU.
              </span>
              <h3 className="mt-2 font-display text-xl font-extrabold">
                Top 6 Máquinas por Presupuesto, Proyectos y Bobina
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--line)] bg-fxsky text-fxink font-display">
                      <th className="p-2.5">Modelo</th>
                      <th className="p-2.5">Precio Est.</th>
                      <th className="p-2.5">Bobina / Aguja</th>
                      <th className="p-2.5">Proyectos Ideales</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    <tr>
                      <td className="p-2.5 font-bold">Brother CS7000X</td>
                      <td className="p-2.5">~$225</td>
                      <td className="p-2.5 font-bold text-amber-800">Clase 15 (SA156)</td>
                      <td className="p-2.5">Cortinas, Pantalones y Quilting</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Singer HD 4423</td>
                      <td className="p-2.5">~$199</td>
                      <td className="p-2.5 font-bold text-amber-800">Clase 15 Transp.</td>
                      <td className="p-2.5">Dobladillos de Jeans y Blackout</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Brother XM2701</td>
                      <td className="p-2.5">~$135</td>
                      <td className="p-2.5 font-bold text-amber-800">Clase 15 (SA156)</td>
                      <td className="p-2.5">1.ª Máquina, Ropa y Cojines</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Singer HD 4452</td>
                      <td className="p-2.5">~$235</td>
                      <td className="p-2.5 font-bold text-amber-800">Clase 15 + Walking</td>
                      <td className="p-2.5">Jeans, Cortinas Pesadas y Cuero</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Brother ST371HD</td>
                      <td className="p-2.5">~$215</td>
                      <td className="p-2.5 font-bold text-amber-800">Clase 15 (SA156)</td>
                      <td className="p-2.5">Pantalones Gruesos y Lona</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Janome 2212</td>
                      <td className="p-2.5">~$189</td>
                      <td className="p-2.5 font-bold text-amber-800">Clase 15 Estándar</td>
                      <td className="p-2.5">Aprender Mecánica y Arreglos</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-[var(--muted)]">
                Nota: los 6 modelos utilizan agujas domésticas universales{" "}
                <strong>130/705 H (cabo plano)</strong> y prensatelas de{" "}
                <strong>Caña Baja (Low Shank Snap-On)</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* 9. Comparador interactivo Antes ↔ Después (Costura con Nudos vs Pespunte Perfecto con Repuestos Compatibles) */}
        <section className="wrap py-24">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Diagnóstico Visual de Costura
              </span>
              <SplitHeading
                text="Olvídate de los nudos debajo de la tela,"
                accent={{
                  text: "cose con aguja 130/705 H y bobina Clase 15",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
            </div>
            <p className="text-lg text-[var(--muted)]" data-reveal>
              Arrastra el control: observa cómo una bobina de altura equivocada
              o enhebrar con el prensatelas abajo forma bucles, y cómo el combo
              de <strong className="text-fxink">aguja Schmetz + bobina Clase 15</strong>{" "}
              logra una puntada perfecta en pantalones y cortinas.
            </p>
          </div>
          <div data-reveal>
            <StitchComparisonSlider />
          </div>
        </section>

        {/* 10. MomentsCarousel 4:5 */}
        <section className="overflow-hidden bg-fxsky py-24">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow" data-reveal>
                Guías visuales paso a paso
              </span>
              <SplitHeading
                text="Domina cada proyecto y repuesto de"
                accent={{
                  text: "tu primera máquina de coser",
                  className: "text-fxbluedeep",
                }}
                className="section-title mt-3"
              />
            </div>
            <MomentsCarousel items={moments} />
          </div>
        </section>

        {/* 11. Recomendador por Presupuesto/Proyecto + Verificador de Compatibilidad y Ahorro */}
        <section id="calculadora" className="wrap py-24">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Simulador de Presupuesto, Proyectos y Repuestos
              </span>
              <SplitHeading
                text="Tu primera máquina de coser se paga sola"
                accent={{
                  text: "con tus primeros 6 a 9 arreglos en casa",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
            </div>
            <ul className="grid gap-2 text-[var(--muted)] text-sm" data-reveal>
              {[
                "Compara Brother CS7000X, Singer Heavy Duty 4423 y Brother XM2701",
                "Verifica aguja (130/705 H), bobina (Clase 15) y caña de prensatelas",
                "Enlaces directos a Amazon.com (EE. UU.) y Amazon.es (España)",
                "Asesora de Costura IA en línea (modelo mini rápido) para armar tu kit",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fxlime/25 text-sm text-[#6b2d18]">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <MachineAndAccessoryFinder options={finderOptions} />
          </div>

          {/* Vitrina Amazon Showcase en la Home */}
          <div className="mt-12" data-reveal>
            <AmazonAffiliateBox
              variant="showcase"
              sectionTitle={homeAmazon.sectionTitle}
              sectionSubtitle={homeAmazon.sectionSubtitle}
              products={homeAmazon.products}
              source="home"
            />
          </div>
        </section>

        {/* 12. Bento Grid de los 12 Silos + Las 6 Guías Más Consultadas */}
        <section className="bg-gradient-to-b from-white to-fxsky py-24">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow" data-reveal>
                Arquitectura de 12 Silos Temáticos · 600 Artículos
              </span>
              <SplitHeading
                text="Explora nuestras 600 guías"
                accent={{
                  text: "sin canibalización y 100% prácticas",
                  className: "text-fxbluedeep",
                }}
                className="section-title mt-3"
              />
            </div>
            <div className="grid auto-rows-[minmax(190px,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
              {cats.map((c, i) => {
                const count = getArticlesIn(c.slug).length;
                const big = i === 0;
                const wide = i === 1 || i === 2;
                const isTrans = i < 3;
                return (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}/`}
                    className={`card spot group flex flex-col p-6 sm:p-7 ${
                      big
                        ? "spot-dark border-transparent bg-gradient-to-br from-[#211510] via-[#6b2d18] to-[#c85a32] text-white md:col-span-2 lg:row-span-2"
                        : ""
                    } ${wide ? "lg:col-span-2" : ""}`}
                    data-reveal
                    data-reveal-delay={String(i % 4)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${
                          big ? "bg-white/15" : "bg-fxsky"
                        }`}
                        aria-hidden
                      >
                        {c.icon || "🪡"}
                      </span>
                      <div className="flex items-center gap-2">
                        {isTrans && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                              big
                                ? "bg-amber-400 text-slate-950"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            🛒 Transaccional Amazon
                          </span>
                        )}
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            big ? "text-fxlime" : "text-fxbluedeep"
                          }`}
                        >
                          {count} guías
                        </span>
                      </div>
                    </div>
                    <h3
                      className={`mt-5 font-display font-extrabold ${
                        big ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
                      }`}
                    >
                      {c.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm ${
                        big ? "text-white/80" : "text-[var(--muted)]"
                      }`}
                    >
                      {c.description}
                    </p>
                    {big && (
                      <ul className="mt-6 space-y-2 text-sm text-white/85">
                        {getArticlesIn(c.slug)
                          .slice(0, 6)
                          .map((a) => (
                            <li key={a.path}>→ {a.title}</li>
                          ))}
                      </ul>
                    )}
                    <span
                      className={`mt-auto pt-5 text-sm font-semibold ${
                        big ? "text-fxlime" : "text-fxbluedeep"
                      }`}
                    >
                      Explorar silo completo →
                    </span>
                  </Link>
                );
              })}
            </div>

            {popular.length > 0 && (
              <div className="mt-16">
                <h3
                  className="font-display text-2xl font-extrabold sm:text-3xl"
                  data-reveal
                >
                  Las 6 reseñas y comparativas más consultadas
                </h3>
                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {popular.slice(0, 6).map((a) => (
                    <div key={a.path} data-reveal>
                      <ArticleCard a={a} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 13. Criterio Editorial E-E-A-T de CARLOS LINGAN BORJA */}
        <section className="wrap py-24">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Rigor Mecánico & Transparencia
              </span>
              <SplitHeading
                text="Comparativas honestas por proyecto,"
                accent={{
                  text: "pensadas para compradores en Amazon EE. UU.",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-[var(--muted)]" data-reveal>
                Dirigido por <strong className="text-fxink">{LEGAL_OWNER}</strong>{" "}
                ({LEGAL_LOCATION} ·{" "}
                <a
                  href={`mailto:${LEGAL_EMAIL}`}
                  className="text-fxblue underline"
                >
                  {LEGAL_EMAIL}
                </a>
                ), en GuiaDeCostura.com evaluamos cada máquina según su
                presupuesto real, facilidad de enhebrado, proyectos que puede
                coser (desde pantalones y jeans hasta cortinas) y compatibilidad
                física de agujas 130/705 H, bobinas Clase 15 / 15J / 66 y
                prensatelas de caña baja.
              </p>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href="/politica-editorial/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  Nuestra metodología de pruebas
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  Sobre Carlos Eden Lingan Borja
                </Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card spot p-6" data-reveal>
                <span className="inline-flex rounded-full bg-fxlime/25 px-3 py-1 text-xs font-bold text-[#6b2d18]">
                  ✓ Lo que verificamos en cada máquina
                </span>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  <li>• Presupuesto en dólares y relación calidad-precio</li>
                  <li>• Facilidad de enhebrado, bobina Drop-In y pedal</li>
                  <li>• Fuerza real cosiendo bajos de jean y cortinas largas</li>
                  <li>• Compatibilidad exacta de agujas, bobinas y prensatelas</li>
                </ul>
              </div>
              <div
                className="card spot p-6"
                data-reveal
                data-reveal-delay="1"
              >
                <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  🛒 Transparencia Amazon Associates
                </span>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  <li>• Enlaces directos a Amazon.com (guiadecostura-20)</li>
                  <li>• Soporte dual para Amazon.es (guiadecostura-21)</li>
                  <li>• Recomendación de repuestos 100 % compatibles</li>
                  <li>• Nota legal: {SEWING_DISCLAIMER}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 14. FAQ */}
        <section className="wrap pb-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Preguntas frecuentes
              </span>
              <SplitHeading
                text="Todo lo que debes saber antes de comprar tu primera máquina"
                className="section-title mt-3"
              />
              <p className="mt-4 text-[var(--muted)]" data-reveal>
                ¿Dudas entre la Brother CS7000X, la Singer Heavy Duty 4423 o la
                Brother XM2701? Nuestra Asesora de Costura IA te responde al
                instante.
              </p>
              <div className="mt-6 flex flex-wrap gap-3" data-reveal>
                <OpenChatButton
                  label="Preguntar a la Asesora IA"
                  className="btn btn-buy"
                />
                <Link href="/comparativas/" className="btn btn-ghost">
                  Ver todas las comparativas
                </Link>
              </div>
            </div>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="card card-static group p-5 open:shadow-lg"
                  data-reveal
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fxsky text-fxbluedeep transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[var(--muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 15. CTA Aurora Final */}
        <section className="wrap pb-6">
          <div className="relative isolate overflow-hidden rounded-[36px] bg-gradient-to-br from-[#211510] via-[#6b2d18] to-[#c85a32] px-6 py-14 text-white sm:px-14 sm:py-20">
            <Image
              src={heroImg}
              alt=""
              fill
              sizes="1200px"
              className="-z-[2] object-cover opacity-20 mix-blend-luminosity"
            />
            <div className="hero-grid opacity-60" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-drinklight/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-fxlime/25 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
              <div className="text-center lg:text-left">
                <SplitHeading
                  text="Estrena hoy tu primera máquina de coser"
                  accent={{
                    text: "con las agujas, bobinas y prensatelas exactos",
                    className: "text-fxlime",
                  }}
                  className="text-4xl font-extrabold sm:text-5xl"
                />
                <p className="mt-4 text-lg text-white/85">
                  Consulta nuestro ranking actualizado con precios, ofertas y
                  envío rápido en Amazon Estados Unidos (
                  <code>guiadecostura-20</code>) y Amazon España (
                  <code>guiadecostura-21</code>).
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <Link
                    href="/mejores-maquinas-y-accesorios/mejores-maquinas-de-coser-para-principiantes-amazon/"
                    className="btn btn-lime shine text-base"
                    data-magnetic
                  >
                    🏆 Ver Ranking Top 9 en Amazon
                  </Link>
                  <OpenChatButton
                    label="Pedir recomendación a la Asesora IA"
                    className="btn btn-glass text-base"
                    magnetic
                  />
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[340px]">
                <div className="absolute inset-[12%] rounded-full bg-white/20 blur-3xl" />
                <div className="float-y relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-white/25 shadow-2xl">
                  <Image
                    src={heroImg}
                    alt="Máquina de coser recomendada en Amazon"
                    fill
                    sizes="340px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickySource="home-sticky" />
    </>
  );
}
