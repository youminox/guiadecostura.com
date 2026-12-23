import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import { SITE_NAME, SITE_URL } from "@/lib/content";

const PAGE_URL = "https://guiadecostura.com/carlos-eden-lingan-borja/";

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_NAME}`,
  description:
    "Información oficial sobre CARLOS EDEN LINGAN BORJA (Charlie Lingan), fundador, propietario legal y director editorial de GuiaDeCostura.com, portal de máquinas de coser y repuestos compatibles.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: `Carlos Eden Lingan Borja (Charlie Lingan) | Propietario de ${SITE_NAME}`,
    description:
      "Declaración oficial de propiedad, propósito editorial y contacto de CARLOS EDEN LINGAN BORJA en GuiaDeCostura.com.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "es_US",
    type: "profile",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#profilepage`,
    url: PAGE_URL,
    name: "Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de GuiaDeCostura.com",
    description:
      "Página oficial de titularidad, trayectoria empresarial y contacto directo de Carlos Eden Lingan Borja (Charlie Lingan) para GuiaDeCostura.com.",
    inLanguage: "es",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${PAGE_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Director Editorial de GuiaDeCostura.com",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      knowsAbout: [
        "Máquinas de coser domésticas y para principiantes",
        "Compatibilidad de agujas 130/705 H, bobinas Clase 15 y prensatelas",
        "Costura del hogar y arreglos textiles",
        "Comercio electrónico y marcas digitales",
      ],
    },
  };

  return (
    <>
      <JsonLd data={profileSchema} />
      <Header />
      <main className="pt-[68px]">
        {/* Variant 3: Warm Modern Atelier Editorial Header */}
        <section className="relative overflow-hidden border-b border-[var(--line)] bg-gradient-to-b from-fxsky via-fxsky/50 to-white">
          <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-fxblue/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-fxlime/15 blur-3xl" />
          <div className="wrap relative py-12 sm:py-16">
            <Breadcrumbs
              items={[
                {
                  name: "Carlos Eden Lingan Borja",
                  href: "/carlos-eden-lingan-borja/",
                },
              ]}
            />
            <div className="mt-6 max-w-4xl">
              <span className="eyebrow">
                Titularidad Oficial &amp; Transparencia E-E-A-T
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-fxink sm:text-5xl">
                Carlos Eden Lingan Borja{" "}
                <span className="text-fxblue">(Charlie Lingan)</span>
              </h1>
              <div className="xrule mt-5" />
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Fundador, propietario legal y director editorial de{" "}
                <strong className="text-fxink">GuiaDeCostura.com</strong>,
                donde publicamos 600 guías técnicas en español para acertar con
                tu primera máquina de coser, tus arreglos de ropa y cada
                repuesto compatible.
              </p>

              <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-fxink shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-fxblue" />
                  Titular: CARLOS EDEN LINGAN BORJA
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-fxink shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-fxlime" />
                  Google AdSense · Amazon Afiliados · E-E-A-T
                </span>
                <a
                  href="mailto:info@charlielingan.com"
                  className="inline-flex items-center gap-2 rounded-full border border-fxblue/30 bg-fxblue/10 px-4 py-2 font-bold text-fxbluedeep transition hover:bg-fxblue hover:text-white"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Variant 3: Modular Bento Grid — Identity & Sewing Niche Mission */}
        <section className="wrap py-12 sm:py-16">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Card 1: Clear Owner Identity & Compliance */}
            <article className="card card-static p-7 sm:p-9">
              <span className="inline-block rounded-full bg-fxcream px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-prune">
                Declaración de Titularidad
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-fxink sm:text-[1.65rem]">
                Propiedad legal y responsabilidad editorial en GuiaDeCostura.com
              </h2>
              <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-[#3a2c24]">
                <p>
                  El dominio{" "}
                  <strong className="text-fxink">guiadecostura.com</strong> es
                  propiedad de{" "}
                  <strong className="text-fxink">
                    CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
                  </strong>
                  , quien ejerce como fundador, propietario legal y director
                  editorial responsable de la estructura temática, la
                  verificación de especificaciones y la calidad informativa de
                  este proyecto.
                </p>
                <p>
                  Mantenemos esta ficha de identificación visible para ofrecer
                  plena trazabilidad a nuestra comunidad de costura y cumplir de
                  forma estricta con las políticas de{" "}
                  <strong className="text-fxink">Google AdSense</strong>, el{" "}
                  <strong className="text-fxink">
                    Acuerdo Operativo de Amazon Afiliados
                  </strong>{" "}
                  (Amazon Associates Operating Agreement) y las directrices{" "}
                  <strong className="text-fxink">E-E-A-T</strong> de Google.
                  Toda recomendación de equipos Brother, Singer, Janome o
                  accesorios textiles se redacta con independencia editorial y
                  criterios técnicos abiertos al escrutinio del lector.
                </p>
              </div>
            </article>

            {/* Card 2: Niche Purpose */}
            <article className="card card-static p-7 sm:p-9">
              <span className="inline-block rounded-full bg-fxsky px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-fxbluedeep border border-[var(--line)]">
                Propósito del Proyecto
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-fxink sm:text-[1.65rem]">
                Cómo nacieron nuestras 600 guías de máquinas de coser, agujas y
                bobinas compatibles
              </h2>
              <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-[#3a2c24]">
                <p>
                  Quien busca su primera máquina de coser en Amazon Estados
                  Unidos suele toparse con descripciones confusas en inglés y
                  dudas muy concretas: si el motor soportará subir el bajo de un
                  pantalón de mezclilla, coser cortinas gruesas sin saltarse
                  puntadas o qué prensa de caña baja encaja realmente en su
                  equipo. Creamos{" "}
                  <strong className="text-fxink">GuiaDeCostura.com</strong> para
                  responder cada pregunta con claridad, ordenando presupuesto,
                  facilidad de manejo y proyectos reales del hogar.
                </p>
                <p>
                  Además de las comparativas paso a paso, documentamos con
                  precisión las medidas exactas de agujas sistema 130/705 H,
                  bobinas Clase 15 frente a Clase 15J o 66 y prensatelas
                  compatibles. Nuestro propósito es ahorrarle al lector
                  devoluciones innecesarias, gastos repetidos y frustraciones en
                  su mesa de costura.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/mejores-maquinas-y-accesorios/mejores-maquinas-de-coser-para-principiantes-amazon/"
                  className="btn btn-buy text-xs sm:text-sm"
                >
                  Ver mejores máquinas para principiantes
                </Link>
                <Link
                  href="/politica-editorial/"
                  className="btn btn-ghost text-xs sm:text-sm"
                >
                  Leer política editorial
                </Link>
              </div>
            </article>
          </div>

          {/* Full-Width Dark Atelier Business Trajectory Credential Band (ZERO links to brands) */}
          <section className="relative mt-8 overflow-hidden rounded-[26px] border border-prune/40 bg-[#181513] p-8 text-white sm:p-11">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fxblue/25 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 -bottom-24 h-64 w-64 rounded-full bg-fxlime/15 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-flex items-center rounded-full border border-fxlime/35 bg-fxlime/15 px-3.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-fxlime">
                  Credencial Empresarial del Fundador
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Experiencia emprendedora que respalda a GuiaDeCostura.com: You
                  Minox, Venzzio y Proflimsa
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                  Detrás de este portal de costura no hay una cuenta anónima,
                  sino la trayectoria real de{" "}
                  <strong className="text-white">Charlie Lingan</strong> como
                  emprendedor digital y constructor de marcas consolidadas. Su
                  recorrido empresarial incluye la creación y desarrollo de
                  marcas reconocidas como{" "}
                  <strong className="text-fxlime">You Minox</strong>,{" "}
                  <strong className="text-fxlime">Venzzio</strong> y{" "}
                  <strong className="text-fxlime">Proflimsa</strong>, proyectos
                  que respaldan su enfoque práctico en análisis de producto,
                  comercio electrónico y atención real a las necesidades del
                  comprador.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-4">
                  <p className="font-display text-base font-extrabold text-fxlime">
                    You Minox
                  </p>
                  <p className="mt-1 text-xs text-white/70">
                    Marca consolidada de cuidado personal y comercio digital
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-4">
                  <p className="font-display text-base font-extrabold text-fxlime">
                    Venzzio
                  </p>
                  <p className="mt-1 text-xs text-white/70">
                    Iniciativa comercial construida con foco en producto y
                    experiencia del cliente
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-4">
                  <p className="font-display text-base font-extrabold text-fxlime">
                    Proflimsa
                  </p>
                  <p className="mt-1 text-xs text-white/70">
                    Respaldo operativo y trayectoria en gestión de negocios y
                    soluciones de mercado
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom 2-Column Row: Single Dofollow Link + Direct Official Contact */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Single External Dofollow Link to https://charlielingan.com */}
            <section className="rounded-[24px] border border-fxblue/25 bg-fxsky p-7 sm:p-9">
              <span className="inline-block rounded-full bg-white px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-fxbluedeep border border-[var(--line)]">
                Sitio Personal del Fundador
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-fxink">
                Conoce más proyectos del creador de GuiaDeCostura.com en su web
                oficial
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-[#3a2c24]">
                Para explorar el portafolio completo de marcas digitales,
                artículos sobre emprendimiento y otros medios especializados
                desarrollados por Carlos Eden Lingan Borja, visita directamente{" "}
                <a
                  href="https://charlielingan.com"
                  target="_blank"
                  rel="noopener"
                  className="font-bold text-fxbluedeep underline decoration-fxblue/60 underline-offset-4 hover:text-fxink"
                >
                  charlielingan.com
                </a>
                , donde comparte su experiencia construyendo proyectos
                independientes orientados a ayudar a los consumidores a elegir
                mejor.
              </p>
            </section>

            {/* Direct Official Contact */}
            <section className="card card-static p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-fxcream px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-prune">
                  Contacto Oficial Directo
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-fxink">
                  Escríbenos sobre máquinas de coser, correcciones técnicas o
                  alianzas en GuiaDeCostura.com
                </h2>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-[#3a2c24]">
                  Si encontraste un dato técnico para actualizar en nuestras
                  tablas de compatibilidad de agujas y bobinas, quieres sugerir
                  una nueva reseña de máquina de coser o deseas plantear una
                  consulta editorial o comercial, escribe directamente al correo
                  oficial del titular:
                </p>
              </div>
              <div className="mt-6 rounded-2xl border border-[var(--line)] bg-fxsky/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                    Correo directo verificado
                  </p>
                  <a
                    href="mailto:info@charlielingan.com"
                    className="mt-1 inline-block font-display text-lg font-extrabold text-fxbluedeep hover:underline break-all"
                  >
                    info@charlielingan.com
                  </a>
                </div>
                <Link
                  href="/aviso-legal/"
                  className="btn btn-ghost text-xs py-2.5 px-4"
                >
                  Ver Aviso Legal
                </Link>
              </div>
            </section>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickyBar={false} />
    </>
  );
}
