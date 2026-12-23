import fs from "node:fs";
import path from "node:path";
import categories from "@/data/categories.json";
import keywordMap from "@/data/keyword_map.json";

export const SITE_URL = "https://guiadecostura.com";
export const SITE_NAME = "Guía de Costura";
export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Perú";
export const LEGAL_EMAIL = "info@charlielingan.com";
export const LEGAL_LINE =
  "Titular del sitio web: CARLOS EDEN LINGAN BORJA, domiciliado en Lima, Perú · Correo electrónico: info@charlielingan.com";
export const SEWING_DISCLAIMER =
  "las marcas comerciales mencionadas (Brother, Singer, Janome, Juki, Bernina, Bernette, Schmetz, Organ, Gütermann, Fiskars, Gingher, entre otras) pertenecen a sus respectivos propietarios; este portal realiza análisis técnicos independientes y participa en el Programa de Afiliados de Amazon";
export const PUBLISHED = "2026-11-22";
export const VERIFIED_LABEL = "22/11/2026";
export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/guiadecostura-chat";

export type Block =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | {
      type: "callout";
      variant: "etiqueta" | "fabricante" | "aviso" | "tip";
      title?: string;
      text: string;
    }
  | { type: "steps"; items: { name: string; text: string }[] }
  | { type: "cta"; text: string };

export type Article = {
  slug: string;
  pillar: string;
  path: string;
  isPillar: boolean;
  isTransactional?: boolean;
  primaryKeyword: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  quickAnswer: string;
  readingMinutes: number;
  image: { prompt: string; alt: string };
  blocks: Block[];
  faqs: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  related: string[];
  datePublished: string;
  dateModified: string;
  imageUrl: string | null;
};

export type Category = (typeof categories)[number];

const DIR = path.join(process.cwd(), "src/content/articles");
const PUBLIC = path.join(process.cwd(), "public");
let cache: Article[] | null = null;

function isValidArticle(a: Partial<Article>): a is Article {
  return Boolean(
    a && a.slug && a.pillar && a.path && a.title && Array.isArray(a.blocks)
  );
}

const PILLAR_SCENE_POOLS: Record<string, string[]> = {
  "resenas-maquinas-de-coser": [
    "cat-resenas-maquinas-de-coser",
    "scene-resenas-2",
    "scene-resenas-3",
    "scene-resenas-4",
    "home-brother-cs7000x",
    "home-singer-4423",
  ],
  comparativas: [
    "cat-comparativas",
    "scene-comparativas-2",
    "scene-comparativas-3",
    "scene-comparativas-4",
    "home-brother-cs7000x",
    "home-singer-4423",
  ],
  "mejores-maquinas-y-accesorios": [
    "cat-mejores-maquinas-y-accesorios",
    "scene-mejores-2",
    "scene-mejores-3",
    "scene-mejores-4",
    "home-hero-costura",
    "og-default",
  ],
  "primera-maquina-y-principiantes": [
    "cat-primera-maquina-y-principiantes",
    "scene-principiantes-2",
    "scene-principiantes-3",
    "scene-principiantes-4",
    "home-brother-cs7000x",
    "home-hero-costura",
  ],
  "arreglos-de-ropa-y-pantalones": [
    "cat-arreglos-de-ropa-y-pantalones",
    "scene-pantalones-2",
    "scene-pantalones-3",
    "scene-pantalones-4",
    "home-pantalones-jeans",
    "home-singer-4423",
  ],
  "cortinas-y-costura-del-hogar": [
    "cat-cortinas-y-costura-del-hogar",
    "scene-cortinas-2",
    "scene-cortinas-3",
    "scene-cortinas-4",
    "home-cortinas-hogar",
    "home-brother-cs7000x",
  ],
  "agujas-compatibles-y-calibres": [
    "cat-agujas-compatibles-y-calibres",
    "scene-agujas-2",
    "scene-agujas-3",
    "scene-agujas-4",
    "home-agujas-130-705h",
  ],
  "bobinas-canillas-y-enhebrado": [
    "cat-bobinas-canillas-y-enhebrado",
    "scene-bobinas-2",
    "scene-bobinas-3",
    "scene-bobinas-4",
    "home-bobinas-clase-15",
  ],
  "prensatelas-compatibles-y-usos": [
    "cat-prensatelas-compatibles-y-usos",
    "scene-prensatelas-2",
    "scene-prensatelas-3",
    "scene-prensatelas-4",
    "home-prensatelas-cana-baja",
  ],
  "ajuste-de-tension-y-solucion-de-problemas": [
    "cat-ajuste-de-tension-y-solucion-de-problemas",
    "scene-tension-2",
    "scene-tension-3",
    "scene-tension-4",
    "cat-bobinas-canillas-y-enhebrado",
  ],
  "telas-hilos-y-puntadas": [
    "cat-telas-hilos-y-puntadas",
    "scene-telas-2",
    "scene-telas-3",
    "scene-telas-4",
    "home-pantalones-jeans",
    "home-cortinas-hogar",
  ],
  "mantenimiento-cuidado-y-taller": [
    "cat-mantenimiento-cuidado-y-taller",
    "scene-mantenimiento-2",
    "scene-mantenimiento-3",
    "scene-mantenimiento-4",
    "og-default",
  ],
  "overlock-y-remalladoras": [
    "scene-telas-2",
    "scene-tension-4",
    "scene-mantenimiento-4",
    "cat-telas-hilos-y-puntadas",
    "scene-agujas-2",
  ],
  "patronaje-corte-y-moldes": [
    "cat-arreglos-de-ropa-y-pantalones",
    "scene-pantalones-3",
    "cat-mejores-maquinas-y-accesorios",
    "scene-mejores-4",
    "scene-cortinas-2",
  ],
  "costura-creativa-bolsos-y-accesorios": [
    "scene-telas-4",
    "scene-mejores-2",
    "scene-cortinas-4",
    "scene-prensatelas-2",
    "scene-principiantes-4",
  ],
  "planchado-entretelas-y-acabados-profesionales": [
    "scene-mejores-3",
    "scene-pantalones-2",
    "scene-cortinas-3",
    "scene-prensatelas-3",
    "cat-cortinas-y-costura-del-hogar",
  ],
  "bordado-computarizado-y-personalizacion": [
    "scene-resenas-4",
    "scene-agujas-3",
    "scene-bobinas-3",
    "home-brother-cs7000x",
    "scene-principiantes-3",
  ],
};

function resolveArticleImage(a: Article): string {
  const imgArt = path.join(PUBLIC, "img/articulos", `${a.slug}.webp`);
  if (fs.existsSync(imgArt)) {
    return `/img/articulos/${a.slug}.webp`;
  }
  const imgAmb = path.join(PUBLIC, "img/ambiente", `cat-${a.pillar}.webp`);
  return fs.existsSync(imgAmb)
    ? `/img/ambiente/cat-${a.pillar}.webp`
    : `/img/ambiente/og-default.webp`;
}

export function getAllContent(): Article[] {
  if (cache) return cache;
  const order = keywordMap.map((k: { path: string }) => k.path);
  const files = fs.existsSync(DIR)
    ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json"))
    : [];
  const list: Article[] = [];
  const seen = new Set<string>();
  const pillarCountMap = new Map<string, number>();
  for (const f of files) {
    try {
      const a = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
      if (!isValidArticle(a) || seen.has(a.path)) continue;
      seen.add(a.path);
      const imageUrl = resolveArticleImage(a);
      list.push({
        ...a,
        isPillar: Boolean(a.isPillar),
        isTransactional: Boolean(a.isTransactional),
        image:
          a.image && a.image.alt
            ? a.image
            : { prompt: "", alt: a.title },
        faqs: Array.isArray(a.faqs) ? a.faqs : [],
        related: Array.isArray(a.related) ? a.related : [],
        quickAnswer: a.quickAnswer || a.excerpt || "",
        excerpt: a.excerpt || a.metaDescription || "",
        seoTitle: a.seoTitle || a.title,
        metaDescription: a.metaDescription || a.excerpt || "",
        datePublished: a.datePublished || PUBLISHED,
        dateModified: a.dateModified || PUBLISHED,
        imageUrl,
      });
    } catch {
      // ignore invalid json during generation
    }
  }
  list.sort((x, y) => {
    const ix = order.indexOf(x.path);
    const iy = order.indexOf(y.path);
    if (ix === -1 && iy === -1) return x.path.localeCompare(y.path);
    if (ix === -1) return 1;
    if (iy === -1) return -1;
    return ix - iy;
  });
  cache = list;
  return list;
}

export const getCategories = (): Category[] => categories;
export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
export const getPillar = (slug: string) =>
  getAllContent().find((a) => a.isPillar && a.pillar === slug);
export const getArticle = (pillar: string, slug: string) =>
  getAllContent().find(
    (a) => !a.isPillar && a.pillar === pillar && a.slug === slug
  );
export const getArticlesIn = (pillar: string) =>
  getAllContent().filter((a) => !a.isPillar && a.pillar === pillar);
export const getByPath = (p: string) =>
  getAllContent().find((a) => a.path === p);

export function safeHref(p: string): string {
  if (getByPath(p)) return p;
  const pillar = p.split("/").filter(Boolean)[0];
  if (pillar && getCategory(pillar)) return `/${pillar}/`;
  return "/";
}

export function ambient(
  name: string,
  fallback = "/img/ambiente/home-hero-costura.webp"
): string {
  const rel = `/img/ambiente/${name}.webp`;
  return fs.existsSync(path.join(PUBLIC, rel)) ? rel : fallback;
}

export const hasAmbient = (name: string) =>
  fs.existsSync(path.join(PUBLIC, `/img/ambiente/${name}.webp`));

export const OG_DEFAULT = () =>
  ambient("og-default", "/img/ambiente/home-hero-costura.webp");

export function absolute(url: string) {
  return url.startsWith("http") ? url : `${SITE_URL}${url}`;
}

export function trimTitle(t: string) {
  return t.replace(/\s*\|\s*Guía de Costura\s*$/i, "");
}

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.svg`,
  founder: { "@id": `${SITE_URL}/#carlos` },
  email: LEGAL_EMAIL,
  description:
    "Guía en español para quienes quieren comprar su primera máquina de coser: comparativas por presupuesto, facilidad de uso y proyectos (desde arreglar un pantalón hasta coser cortinas), además de agujas, bobinas y prensatelas compatibles en Amazon Estados Unidos.",
};

export const personLd = {
  "@type": "Person",
  "@id": `${SITE_URL}/#carlos`,
  name: "Carlos Eden Lingan Borja",
  alternateName: "Charlie Lingan",
  email: LEGAL_EMAIL,
  jobTitle: "Fundador & Editor Jefe de GuiaDeCostura.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressCountry: "PE",
  },
  url: `${SITE_URL}/carlos-eden-lingan-borja/`,
  sameAs: ["https://charlielingan.com"],
};
