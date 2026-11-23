import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-sync-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SITE = "https://guiadecostura.com";
const ALLOWED_MODELS = ["gpt-4o-mini", "gpt-4o"];
const AMAZON_TAG_US = "guiadecostura-20";
const AMAZON_TAG_ES = "guiadecostura-21";

export interface ArticleRow {
  slug: string;
  title: string;
  category: string;
  category_name: string;
  excerpt: string | null;
  featured_image: string | null;
  read_time: string | null;
  search_text: string | null;
}

export interface ArticleCard {
  slug: string;
  title: string;
  category: string;
  categoryName: string;
  url: string;
  image: string;
  readTime: string;
  excerpt: string;
}

export interface AmazonProductCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  rating: string;
  reviewsCount: string;
  urlUS: string;
  urlES: string;
}

const AMAZON_PRODUCTS: Record<string, AmazonProductCard> = {
  "brother-cs7000x": {
    id: "brother-cs7000x",
    badge: "🏆 #1 Mejor Primera Máquina · 70 Puntadas + Mesa Ancha",
    title: "Brother CS7000X — Máquina de Coser Computarizada con 10 Prensatelas y Mesa Extensible",
    subtitle:
      "Regulador de velocidad, 10 prensatelas Snap-On (con Walking Foot para cortinas), mesa ancha y bobina Clase 15 (SA156).",
    rating: "4.7",
    reviewsCount: "14.800+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Brother CS7000X Computerized Sewing and Quilting Machine")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Brother CS7000X Máquina de Coser Computarizada")}&tag=${AMAZON_TAG_ES}`,
  },
  "singer-heavy-duty-4423": {
    id: "singer-heavy-duty-4423",
    badge: "👖 #1 para Jeans, Pantalones Gruesos y Cortinas Pesadas",
    title: "Singer Heavy Duty 4423 — Máquina de Coser Reforzada con Chasis Metálico y 1.100 ppm",
    subtitle:
      "Motor +60% potencia para subir dobladillos originales de jeans y coser cortinas blackout con aguja 130/705 H y bobina Clase 15.",
    rating: "4.6",
    reviewsCount: "38.500+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("SINGER Heavy Duty 4423 Sewing Machine")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("SINGER Heavy Duty 4423 Máquina de Coser")}&tag=${AMAZON_TAG_ES}`,
  },
  "brother-xm2701": {
    id: "brother-xm2701",
    badge: "💰 Mejor Presupuesto < $150 · Favorita para Empezar",
    title: "Brother XM2701 — Máquina de Coser Ligera de 27 Puntadas con 6 Prensatelas y Enhebrador",
    subtitle:
      "Ojal automático en 1 paso, brazo libre para bajos de pantalón, 6 prensatelas de caña baja y bobina Clase 15 (SA156).",
    rating: "4.7",
    reviewsCount: "29.400+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Brother XM2701 Lightweight Full Featured Sewing Machine")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Brother XM2701 Máquina de Coser 27 Puntadas")}&tag=${AMAZON_TAG_ES}`,
  },
  "singer-heavy-duty-4452": {
    id: "singer-heavy-duty-4452",
    badge: "🛡️ Kit Completo Telas Gruesas · Incluye Walking Foot",
    title: "Singer Heavy Duty 4452 — Máquina Reforzada de 32 Puntadas con Prensatelas Doble Arrastre",
    subtitle:
      "Trae incluidos el prensatelas Walking Foot para cortinas largas, prensatelas de teflón y agujas #16 para jeans.",
    rating: "4.6",
    reviewsCount: "19.200+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("SINGER Heavy Duty 4452 Sewing Machine with Walking Foot")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("SINGER Heavy Duty 4452 Máquina de Coser")}&tag=${AMAZON_TAG_ES}`,
  },
  "brother-st371hd": {
    id: "brother-st371hd",
    badge: "💪 Mejor Brother para Pantalones Vaqueros y Lona",
    title: "Brother ST371HD Strong & Tough — Máquina Reforzada de 37 Puntadas con Placa Metálica",
    subtitle:
      "Pedal suave y progresivo, placa de acero, 6 prensatelas y agujas #16 para arreglar jeans y coser cortinas.",
    rating: "4.7",
    reviewsCount: "8.900+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Brother ST371HD Strong and Tough Sewing Machine")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Brother ST371HD Strong & Tough Máquina de Coser")}&tag=${AMAZON_TAG_ES}`,
  },
  "janome-2212": {
    id: "janome-2212",
    badge: "🇯🇵 Mejor Mecánica Clásica · Precisión y Durabilidad",
    title: "Janome 2212 — Máquina de Coser Mecánica de 12 Puntadas con Chasis Interno de Aluminio",
    subtitle:
      "La favorita de las escuelas de costura en EE. UU., compatible con agujas 130/705 H, bobinas Clase 15 y caña baja.",
    rating: "4.7",
    reviewsCount: "7.400+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Janome 2212 Sewing Machine")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Janome 2212 Máquina de Coser Mecánica")}&tag=${AMAZON_TAG_ES}`,
  },
  "schmetz-needles-combo": {
    id: "schmetz-needles-combo",
    badge: "📌 #1 Agujas Compatibles 130/705 H · Brother, Singer y Janome",
    title: "Combo de Agujas Alemanas Schmetz (Universal, Jeans/Denim 90/14–100/16, Jersey y Stretch)",
    subtitle:
      "Estándar universal 130/705 H de cabo plano compatible con todas las máquinas domésticas para pantalones, jeans, cortinas y licra.",
    rating: "4.9",
    reviewsCount: "34.200+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("SCHMETZ Sewing Machine Needles Combo Pack Universal Jeans Jersey 130/705H")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Agujas Máquina de Coser Schmetz Surtidas Universal Jeans Jersey 130/705 H")}&tag=${AMAZON_TAG_ES}`,
  },
  "bobbins-class-15-sa156": {
    id: "bobbins-class-15-sa156",
    badge: "🧵 Bobinas Oficiales Clase 15 (SA156 · 11.5 mm) · Cero Nudos",
    title: "Pack de Bobinas Transparentes Clase 15 (Brother SA156 / Singer Class 15) con Estuche",
    subtitle:
      "Altura exacta de 11.5 mm compatibles con Brother (CS7000X, XM2701, ST371HD), Singer Heavy Duty y Janome.",
    rating: "4.8",
    reviewsCount: "26.500+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Brother SA156 Class 15 Clear Sewing Machine Bobbins with Case")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Bobinas Canillas Transparentes Clase 15 SA156 Máquina de Coser Con Estuche")}&tag=${AMAZON_TAG_ES}`,
  },
  "presser-feet-32-kit": {
    id: "presser-feet-32-kit",
    badge: "🦶 Kit de 32 Prensatelas Compatibles · Caña Baja Snap-On",
    title: "Kit de 32 Prensatelas Universales Snap-On de Caña Baja (Brother, Singer y Janome)",
    subtitle:
      "Incluye prensatelas de dobladillo enrollado para cortinas, cierre invisible, teflón para cuero, puntada invisible y sobrehilado.",
    rating: "4.6",
    reviewsCount: "19.800+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("32pcs Sewing Machine Presser Foot Feet Kit Low Shank Brother Singer Janome")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Kit 32 Prensatelas Universales Máquina de Coser Caña Baja Brother Singer Janome")}&tag=${AMAZON_TAG_ES}`,
  },
  "walking-foot-low-shank": {
    id: "walking-foot-low-shank",
    badge: "🪟 Imprescindible para Cortinas, Jeans y Acolchados · Doble Arrastre",
    title: "Prensatelas de Doble Arrastre (Even Feed / Walking Foot) de Caña Baja con Guía",
    subtitle:
      "Sincroniza el avance de la tela superior e inferior para coser cortinas de 2.5 m, blackout y dobladillos sin ondas.",
    rating: "4.7",
    reviewsCount: "12.300+",
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent("Even Feed Walking Foot Low Shank Sewing Machine Brother Singer Janome")}&tag=${AMAZON_TAG_US}`,
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent("Prensatelas Doble Arrastre Walking Foot Caña Baja Máquina de Coser")}&tag=${AMAZON_TAG_ES}`,
  },
};

function calculateCostUsd(
  model: string,
  promptTokens: number,
  completionTokens: number
): number {
  if (model.includes("mini")) {
    return Number(
      (promptTokens * 0.00000015 + completionTokens * 0.0000006).toFixed(6)
    );
  }
  return Number(
    (promptTokens * 0.0000025 + completionTokens * 0.00001).toFixed(6)
  );
}

const norm = (s: string) =>
  (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const STOPWORDS = new Set([
  "como",
  "cual",
  "cuales",
  "que",
  "quien",
  "donde",
  "cuando",
  "por",
  "para",
  "con",
  "sin",
  "una",
  "uno",
  "los",
  "las",
  "del",
  "al",
  "hola",
  "quiero",
  "puedo",
  "recomienda",
  "mejor",
  "mejores",
  "sobre",
  "mas",
  "muy",
  "tiene",
  "tengo",
  "maquina",
  "maquinas",
  "coser",
  "costura",
]);

function extractTokens(text: string): string[] {
  return norm(text)
    .split(" ")
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
}

let catalogCache: {
  at: number;
  rows: ArticleRow[];
  bySlug: Map<string, ArticleRow>;
} | null = null;

async function loadCatalog(): Promise<{
  rows: ArticleRow[];
  bySlug: Map<string, ArticleRow>;
}> {
  if (
    catalogCache &&
    Date.now() - catalogCache.at < 10 * 60 * 1000 &&
    catalogCache.rows.length > 0
  ) {
    return catalogCache;
  }
  const { data } = await supabase
    .from("guiadecostura_articles")
    .select(
      "slug, title, category, category_name, excerpt, featured_image, read_time, search_text"
    )
    .eq("active", true)
    .range(0, 999);

  const rows: ArticleRow[] = [];
  const bySlug = new Map<string, ArticleRow>();
  if (Array.isArray(data)) {
    for (const r of data as ArticleRow[]) {
      if (!bySlug.has(r.slug)) {
        bySlug.set(r.slug, r);
        rows.push(r);
      }
    }
  }
  catalogCache = { at: Date.now(), rows, bySlug };
  return catalogCache;
}

function toArticleCard(r: ArticleRow): ArticleCard {
  const img = r.featured_image || "/img/ambiente/home-hero-costura.webp";
  const url =
    r.slug === r.category
      ? `${SITE}/${r.category}/`
      : `${SITE}/${r.category}/${r.slug}/`;
  return {
    slug: r.slug,
    title: r.title,
    category: r.category,
    categoryName: r.category_name,
    url,
    image: img.startsWith("http") ? img : `${SITE}${img}`,
    readTime: r.read_time || "7 min",
    excerpt: (r.excerpt || "").slice(0, 145),
  };
}

function searchArticles(
  rows: ArticleRow[],
  userMessage: string,
  historyText: string,
  limit = 14
): ArticleRow[] {
  const primaryTokens = extractTokens(userMessage);
  const contextTokens = extractTokens(historyText).filter(
    (t) => !primaryTokens.includes(t)
  );
  const fullPhrase = norm(userMessage);

  const starterSlugs = [
    "mejores-maquinas-de-coser-para-principiantes-amazon",
    "brother-cs7000x-vs-singer-heavy-duty-4423",
    "brother-cs7000x-computarizada",
    "singer-heavy-duty-4423",
    "brother-xm2701-principiantes",
    "mejores-agujas-para-maquina-de-coser-compatibles-amazon",
    "bobinas-clase-15-vs-clase-15j-vs-clase-66",
    "mejores-kits-de-prensatelas-compatibles-cana-baja",
  ];

  if (primaryTokens.length === 0 && contextTokens.length === 0) {
    const picked: ArticleRow[] = [];
    for (const s of starterSlugs) {
      const f = rows.find((r) => r.slug === s);
      if (f) picked.push(f);
    }
    return picked.length > 0 ? picked : rows.slice(0, 8);
  }

  const scored: Array<{ r: ArticleRow; score: number }> = [];
  for (const r of rows) {
    const titleNorm = norm(r.title);
    const catNorm = norm(`${r.category_name} ${r.category}`);
    const bodyNorm =
      r.search_text || `${titleNorm} ${catNorm} ${norm(r.excerpt || "")}`;

    let score = 0;
    if (fullPhrase.length >= 5 && titleNorm.includes(fullPhrase)) score += 45;

    let matchedPrimary = 0;
    for (const tok of primaryTokens) {
      if (titleNorm.includes(tok)) {
        score += 16;
        matchedPrimary++;
      } else if (catNorm.includes(tok)) {
        score += 9;
        matchedPrimary++;
      } else if (bodyNorm.includes(tok)) {
        score += 5;
        matchedPrimary++;
      }
    }
    if (matchedPrimary >= 2) score += matchedPrimary * 8;
    if (starterSlugs.includes(r.slug)) score += 5;

    for (const cTok of contextTokens.slice(-5)) {
      if (titleNorm.includes(cTok)) score += 3;
    }

    if (score > 0) scored.push({ r, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.r);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    const body =
      req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const mode = body.mode || (req.method === "GET" ? "config" : "chat");

    // 0. Seed / Sync articles endpoint
    if (mode === "seed_articles") {
      const syncKey = req.headers.get("x-sync-key") || "";
      if (syncKey !== "guiadecostura-sync-2026") {
        return json({ error: "No autorizado" }, 401);
      }
      const rows = Array.isArray(body.articles) ? body.articles : [];
      if (rows.length === 0) return json({ error: "Sin artículos" }, 400);
      const { error } = await supabase
        .from("guiadecostura_articles")
        .upsert(rows, { onConflict: "slug" });
      if (error) return json({ error: error.message }, 500);
      catalogCache = null;
      return json({ success: true, count: rows.length });
    }

    // 1. Load live config (Default: gpt-4o-mini as requested by user)
    const { data: configRow } = await supabase
      .from("guiadecostura_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const config = configRow || {
      is_enabled: true,
      ai_model: "gpt-4o-mini",
      temperature: 0.35,
      max_messages_per_session: 30,
      daily_budget_usd: 5.0,
      welcome_message:
        "¡Hola! 🧵 Soy tu Asesora de Costura IA de GuiaDeCostura.com (modelo mini rápido). Cuéntame tu presupuesto en Amazon, qué proyectos quieres hacer (arreglar pantalones, jeans, cortinas, ropa) o qué máquina tienes (Brother, Singer, Janome...) y te digo exactamente qué modelo, agujas, bobinas y prensatelas compatibles necesitas.",
      custom_instructions: "",
    };

    const activeModel = ALLOWED_MODELS.includes(config.ai_model)
      ? config.ai_model
      : "gpt-4o-mini";

    if (mode === "config" || req.method === "GET") {
      return json({
        is_enabled: config.is_enabled,
        welcome_message: config.welcome_message,
        ai_model: activeModel,
        max_messages_per_session: config.max_messages_per_session,
      });
    }

    // 2. Track click on an article or Amazon product
    if (mode === "track_click") {
      const {
        session_id,
        visitor_id,
        article_slug,
        article_title,
        category,
        target_url,
        page_url,
      } = body;
      if (target_url) {
        await supabase.from("guiadecostura_chat_clicks").insert({
          session_id: session_id || null,
          visitor_id: String(visitor_id || "anon").slice(0, 80),
          article_slug: article_slug ? String(article_slug).slice(0, 180) : null,
          article_title: article_title
            ? String(article_title).slice(0, 240)
            : null,
          category: category ? String(category).slice(0, 80) : null,
          target_url: String(target_url).slice(0, 500),
          page_url: page_url ? String(page_url).slice(0, 500) : null,
        });

        if (session_id) {
          const { data: sess } = await supabase
            .from("guiadecostura_chat_sessions")
            .select("clicks_count, clicked_urls")
            .eq("id", session_id)
            .maybeSingle();
          if (sess) {
            const urls = Array.isArray(sess.clicked_urls)
              ? sess.clicked_urls
              : [];
            if (!urls.includes(target_url)) urls.push(target_url);
            await supabase
              .from("guiadecostura_chat_sessions")
              .update({
                clicks_count: (sess.clicks_count || 0) + 1,
                clicked_urls: urls,
              })
              .eq("id", session_id);
          }
        }
      }
      return json({ success: true });
    }

    // 3. Chat Completion
    if (!config.is_enabled) {
      return json({
        reply: `En este momento la Asesora de Costura IA está en mantenimiento breve. Puedes ver nuestras comparativas en [GuiaDeCostura.com](${SITE}/).`,
        recommended_articles: [],
        recommended_products: [],
        suggested_options: ["Ver Top 9 en Amazon", "Comparativas VS"],
        disabled: true,
      });
    }

    const userMessage = String(body.message || "").trim().slice(0, 1000);
    if (!userMessage) return json({ error: "Mensaje vacío" }, 400);

    const visitorId = String(
      body.visitor_id || "gdc-" + crypto.randomUUID().slice(0, 8)
    ).slice(0, 80);
    const region = body.region === "ES" ? "ES" : "US";
    const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";
    const pageUrl = String(body.page_url || SITE + "/").slice(0, 500);
    const userAgent = String(
      body.user_agent || req.headers.get("user-agent") || ""
    ).slice(0, 300);
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    let sessionId: string | null = body.session_id || null;

    let existingSession: any = null;
    if (sessionId) {
      const { data: s } = await supabase
        .from("guiadecostura_chat_sessions")
        .select("*")
        .eq("id", sessionId)
        .maybeSingle();
      existingSession = s;
    }

    if (!existingSession) {
      const { data: created, error: createErr } = await supabase
        .from("guiadecostura_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          user_agent: userAgent,
          first_user_message: userMessage.slice(0, 250),
          last_user_message: userMessage.slice(0, 250),
          messages_count: 1,
          model_used: activeModel,
        })
        .select("*")
        .single();

      if (!createErr && created) {
        existingSession = created;
        sessionId = created.id;
      }
    }

    if (sessionId) {
      await supabase.from("guiadecostura_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
      });
    }

    const catalog = await loadCatalog();
    const recentHistoryText = history
      .slice(-3)
      .map((h: any) => h?.content || "")
      .join(" ");
    const candidateRows = searchArticles(
      catalog.rows,
      userMessage,
      recentHistoryText,
      14
    );

    const candidatesPrompt =
      candidateRows.length > 0
        ? candidateRows
            .map((r) => {
              const u =
                r.slug === r.category
                  ? `${SITE}/${r.category}/`
                  : `${SITE}/${r.category}/${r.slug}/`;
              return `- SLUG: "${r.slug}" | TÍTULO: "${r.title}" | CATEGORÍA: ${r.category_name} | URL: ${u} | RESUMEN: ${(r.excerpt || "").slice(0, 140)}`;
            })
            .join("\n")
        : "No se encontraron artículos exactos con esos términos.";

    const amazonCatalogPrompt = Object.values(AMAZON_PRODUCTS)
      .map(
        (p) =>
          `- PRODUCT_ID: "${p.id}" | ${p.badge} | NOMBRE: "${p.title}" | DETALLE: ${p.subtitle} | URL_${region}: ${region === "ES" ? p.urlES : p.urlUS}`
      )
      .join("\n");

    const systemPrompt = `Eres la Asesora de Costura IA Oficial de GuiaDeCostura.com (${SITE}), la guía líder en español con 600 artículos para quienes quieren comprar su primera máquina de coser, arreglar pantalones, coser cortinas y encontrar agujas, bobinas y prensatelas compatibles en Amazon Estados Unidos y España (fundado por Carlos Lingan Borja, info@charlielingan.com).

Tu doble misión es:
1. RESPONDER TODAS LAS DUDAS DEL USUARIO con precisión práctica:
   - Comparar Brother CS7000X (~$225, computarizada con regulador de velocidad, 10 prensatelas con Walking Foot, mesa ancha para cortinas y ropa, #1 facilidad), Singer Heavy Duty 4423 y 4452 (~$199–$239, motor +60% potencia 1.100 ppm ideal para dobladillos de jeans y cortinas blackout), Brother XM2701 (~$135, #1 económica <$150 con ojal en 1 paso y 6 prensatelas), Brother ST371HD Strong & Tough y Janome 2212.
   - Indicar siempre la compatibilidad exacta de repuestos: agujas sistema universal 130/705 H de cabo plano (calibre 80/12 algodón, 90/14 cortinas y pantalones de vestir, 100/16 Jeans/Denim para vaqueros, Ballpoint/Stretch para camisetas y licra), bobinas transparentes Clase 15 (SA156 de 11.5 mm colocadas en sentido antihorario 'P') y prensatelas de Caña Baja (Low Shank Snap-On y Walking Foot).
   - Enlazar en tu respuesta a entre 1 y 3 guías de nuestro listado inferior usando Markdown exacto: [Título](${SITE}/categoria/slug/) e incluir sus slugs en "recommended_slugs".
2. AYUDAR ACTIVAMENTE A QUE COMPREN EL PRODUCTO IDEAL EN AMAZON (${storeName}):
   - Recomienda siempre la máquina de coser, agujas, bobinas o prensatelas exactos de nuestro CATÁLOGO AMAZON OFICIAL de abajo.
   - Incluye en tu texto un enlace Markdown directo al producto en ${storeName} usando su URL_${region} exacta y añade entre 1 y 2 IDs en "recommended_product_ids".

CATÁLOGO AMAZON OFICIAL (${storeName}):
${amazonCatalogPrompt}

ARTÍCULOS ENCONTRADOS EN GUIADECOSTURA.COM:
${candidatesPrompt}

Responde ÚNICAMENTE con un objeto JSON válido con estas 4 llaves exactas:
{
  "reply": "Tu respuesta experta en español con enlaces Markdown a nuestras guías y al producto en ${storeName}",
  "recommended_slugs": ["slug-1", "slug-2"],
  "recommended_product_ids": ["brother-cs7000x"],
  "suggested_options": ["Opción 1", "Opción 2", "Opción 3"]
}`;

    const chatMessages: any[] = [{ role: "system", content: systemPrompt }];
    for (const h of history) {
      if (
        h &&
        (h.role === "user" || h.role === "assistant") &&
        typeof h.content === "string"
      ) {
        chatMessages.push({ role: h.role, content: h.content.slice(0, 1200) });
      }
    }
    chatMessages.push({ role: "user", content: userMessage });

    const openaiRes = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: activeModel,
          messages: chatMessages,
          temperature: Number(config.temperature) || 0.35,
          max_tokens: 900,
          response_format: { type: "json_object" },
        }),
      }
    );

    if (!openaiRes.ok) {
      throw new Error("OpenAI status " + openaiRes.status);
    }

    const openaiData = await openaiRes.json();
    const rawContent = openaiData.choices?.[0]?.message?.content || "{}";
    let parsed: any = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = {
        reply: rawContent,
        recommended_slugs: candidateRows.slice(0, 2).map((r) => r.slug),
        recommended_product_ids: ["brother-cs7000x"],
        suggested_options: [
          "¿Brother CS7000X vs Singer 4423?",
          "¿Qué aguja usar para jeans o cortinas?",
          "¿Qué bobinas Clase 15 comprar?",
        ],
      };
    }

    const slugs: string[] = Array.isArray(parsed.recommended_slugs)
      ? parsed.recommended_slugs.slice(0, 3)
      : [];
    const recommendedArticles: ArticleCard[] = slugs
      .map((s) => catalog.bySlug.get(s))
      .filter((r): r is ArticleRow => Boolean(r))
      .map(toArticleCard);

    const productIds: string[] = Array.isArray(parsed.recommended_product_ids)
      ? parsed.recommended_product_ids.slice(0, 2)
      : ["brother-cs7000x"];
    const recommendedProducts: AmazonProductCard[] = productIds
      .map((id) => AMAZON_PRODUCTS[id])
      .filter((p): p is AmazonProductCard => Boolean(p));

    const suggestedOptions: string[] = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options
          .slice(0, 3)
          .map((s: unknown) => String(s).slice(0, 72))
      : [];

    const replyText: string =
      parsed.reply ||
      `Te recomiendo explorar nuestro ranking en [GuiaDeCostura.com](${SITE}/mejores-maquinas-y-accesorios/mejores-maquinas-de-coser-para-principiantes-amazon/).`;

    const promptTokens = openaiData.usage?.prompt_tokens || 0;
    const completionTokens = openaiData.usage?.completion_tokens || 0;
    const totalTokens =
      openaiData.usage?.total_tokens || promptTokens + completionTokens;
    const costUsd = calculateCostUsd(
      activeModel,
      promptTokens,
      completionTokens
    );

    if (sessionId && existingSession) {
      await supabase.from("guiadecostura_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: replyText,
        recommended_articles: recommendedArticles,
        suggested_options: suggestedOptions,
        model: activeModel,
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        total_tokens: totalTokens,
        cost_usd: costUsd,
      });

      const prevRecs: string[] = Array.isArray(
        existingSession.recommended_articles
      )
        ? existingSession.recommended_articles
        : [];
      for (const ra of recommendedArticles) {
        if (!prevRecs.includes(ra.title)) prevRecs.push(ra.title);
      }
      for (const rp of recommendedProducts) {
        const label = `[Amazon] ${rp.title}`;
        if (!prevRecs.includes(label)) prevRecs.push(label);
      }

      await supabase
        .from("guiadecostura_chat_sessions")
        .update({
          last_user_message: userMessage.slice(0, 250),
          messages_count: (existingSession.messages_count || 1) + 2,
          recommended_articles: prevRecs.slice(0, 30),
          prompt_tokens: (existingSession.prompt_tokens || 0) + promptTokens,
          completion_tokens:
            (existingSession.completion_tokens || 0) + completionTokens,
          total_tokens: (existingSession.total_tokens || 0) + totalTokens,
          estimated_cost_usd: Number(
            (Number(existingSession.estimated_cost_usd || 0) + costUsd).toFixed(
              6
            )
          ),
          model_used: activeModel,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    await supabase.from("token_usage").insert({
      source: "guiadecostura.com",
      content_type: "ai_chat",
      model: activeModel,
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: totalTokens,
      images_generated: 0,
      estimated_cost_usd: costUsd,
      slug: sessionId || visitorId,
    });

    return json({
      session_id: sessionId,
      reply: replyText,
      recommended_articles: recommendedArticles,
      recommended_products: recommendedProducts,
      suggested_options: suggestedOptions,
      model: activeModel,
    });
  } catch (err: any) {
    return json(
      {
        error: err.message || "Error interno",
        reply: `Puedes explorar nuestras 600 guías en [GuiaDeCostura.com](${SITE}/).`,
        recommended_articles: [],
        recommended_products: [],
        suggested_options: ["Intentar de nuevo"],
      },
      500
    );
  }
});
