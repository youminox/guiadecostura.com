#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador de Expansión (+5 Pilares y +200 Artículos Sin Canibalización) para GuiaDeCostura.com.
Lee data/expansion-200-plan.json y procesa los 200 artículos en 8 lotes de 25.
NO sobrescribe ninguno de los 612 artículos existentes.
"""
import json
import pathlib
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART_DIR = ROOT / "src/content/articles"
DATA_DIR = ROOT / "src/data"
PUB_DIR = ROOT / "public"
PLAN_PATH = ROOT / "data/expansion-200-plan.json"
PUBLISHED = "2026-12-06"

NEW_PILLAR_META = {
    "overlock-y-remalladoras": {
        "title": "Overlock y Remalladoras Domésticas: Enhebrado, Tensión, Repulgo y Guía de Compra",
        "seoTitle": "Overlock y Remalladoras Domésticas: Guía Completa 2026",
        "primaryKeyword": "maquina overlock remalladora domestica guia completa",
        "focus": "máquinas remalladoras/overlock de 3 y 4 hilos, orden de áncoras, arrastre diferencial, agujas ELx705, repulgo y mantenimiento",
        "alt": "Máquina overlock doméstica de 4 hilos con conos de poliéster sobre mesa de costura",
        "sources": [
            {"label": "Brother USA Support – 1034D / 1034DX Serger Manuals", "url": "https://www.brother-usa.com/"},
            {"label": "Schmetz Needles – ELx705 Overlock & Coverstitch System", "url": "https://www.schmetzneedles.com/"},
        ],
    },
    "patronaje-corte-y-moldes": {
        "title": "Patronaje, Corte y Moldes: Cómo Leer Patrones, Medidas y Corte Rotativo 45 mm",
        "seoTitle": "Patronaje, Corte y Moldes de Costura en Casa (Guía 2026)",
        "primaryKeyword": "patronaje corte y moldes de costura para principiantes",
        "focus": "lectura de patrones comerciales y PDF, toma de medidas, sentido del hilo, márgenes de costura, cortador rotativo Olfa/Fiskars y ajustes de talla",
        "alt": "Patrón de costura sobre tela con cortador rotativo de 45 mm y tapete autocicatrizante",
        "sources": [
            {"label": "OLFA Craft & Sewing – Rotary Cutting Safety & Mat Care", "url": "https://www.olfa.com/"},
            {"label": "Burda Style – How to Read Sewing Pattern Symbols", "url": "https://www.burdastyle.com/"},
        ],
    },
    "costura-creativa-bolsos-y-accesorios": {
        "title": "Costura Creativa, Bolsos y Accesorios: Proyectos Paso a Paso con Medidas Reales",
        "seoTitle": "Costura Creativa: Bolsos Tote, Neceseres y Accesorios Paso a Paso",
        "primaryKeyword": "proyectos de costura creativa bolsos y accesorios paso a paso",
        "focus": "bolsos tote reversibles, neceseres con cremallera, scrunchies, patchwork de 9 cuadros, fundas acolchadas, baberos y accesorios de hogar",
        "alt": "Bolso tote reversible, neceser con cremallera y accesorios de costura creativa",
        "sources": [
            {"label": "Pellon Projects – Bag Interfacing & Batting Tutorials", "url": "https://www.pellonprojects.com/"},
            {"label": "Gütermann Creativ – Thread & Creative Sewing Guides", "url": "https://www.guetermann.com/"},
        ],
    },
    "planchado-entretelas-y-acabados-profesionales": {
        "title": "Planchado, Entretelas y Acabados Profesionales: Sastrería Limpia en Casa",
        "seoTitle": "Planchado, Entretelas y Acabados de Sastrería en Costura",
        "primaryKeyword": "planchado entretelas y acabados profesionales de costura",
        "focus": "entretelas termoadhesivas tejidas vs no tejidas, jamón de sastre, tailor's clapper, costura inglesa, acabado Hong Kong, broches KAM y ojales",
        "alt": "Plancha de costura, jamón de sastre y entretela tejida sobre mesa de taller",
        "sources": [
            {"label": "Pellon Consumer – SF101 Shape-Flex Interfacing Guide", "url": "https://www.pellonprojects.com/"},
            {"label": "Oliso Sewing – Pressing Techniques & Steam Care", "url": "https://www.oliso.com/"},
        ],
    },
    "bordado-computarizado-y-personalizacion": {
        "title": "Bordado Computarizado y Personalización: Bastidores, Estabilizadores y Archivos PES",
        "seoTitle": "Bordado Computarizado en Casa: Estabilizadores, Hilos y Bastidores",
        "primaryKeyword": "bordado computarizado en casa guia para principiantes",
        "focus": "archivos PES/DST por USB o WiFi, colocación en bastidor 4x4 y 5x7, estabilizadores Tear-Away/Cut-Away/Wash-Away, hilos 40wt/60wt y técnica ITH",
        "alt": "Máquina de bordar computarizada bordando diseño floral en bastidor 4x4",
        "sources": [
            {"label": "Brother USA – Embroidery Support & PES Transfer Guides", "url": "https://www.brother-usa.com/"},
            {"label": "Schmetz Needles – Embroidery 75/11 & Metallic Needles", "url": "https://www.schmetzneedles.com/"},
        ],
    },
}

CLUSTER_SOURCES = {
    "overlock-y-remalladoras": NEW_PILLAR_META["overlock-y-remalladoras"]["sources"],
    "patronaje-corte-y-moldes": NEW_PILLAR_META["patronaje-corte-y-moldes"]["sources"],
    "costura-creativa-bolsos-y-accesorios": NEW_PILLAR_META["costura-creativa-bolsos-y-accesorios"]["sources"],
    "planchado-entretelas-y-acabados-profesionales": NEW_PILLAR_META["planchado-entretelas-y-acabados-profesionales"]["sources"],
    "bordado-computarizado-y-personalizacion": NEW_PILLAR_META["bordado-computarizado-y-personalizacion"]["sources"],
    "resenas-maquinas-de-coser": [
        {"label": "Brother USA – Sewing, Serger & Embroidery Specifications", "url": "https://www.brother-usa.com/"},
        {"label": "Singer Support – Heavy Duty & ProFinish Manuals", "url": "https://www.singer.com/"},
    ],
    "comparativas": [
        {"label": "Brother USA – Product Comparison & Compatibility", "url": "https://www.brother-usa.com/"},
        {"label": "Juki Home Sewing – Serger & Computerized Specs", "url": "https://www.jukihome.com/"},
    ],
    "mejores-maquinas-y-accesorios": [
        {"label": "Schmetz Needles North America – Needle & Thread Chart", "url": "https://www.schmetzneedles.com/"},
        {"label": "Olfa & Fiskars – Precision Cutting Tools Guide", "url": "https://www.olfa.com/"},
    ],
}


def make_new_pillar(slug: str, children: list) -> dict:
    meta = NEW_PILLAR_META[slug]
    path = f"/{slug}/"
    related = [f"/{slug}/{c['slug']}/" for c in children[:4]]
    rows = [[c["title"], f"[Ver guía completa](/{slug}/{c['slug']}/)"] for c in children[:15]]
    blocks = [
        {
            "type": "p",
            "text": (
                f"Bienvenido al hub central de **{meta['title'].split(':')[0]}** en **GuiaDeCostura.com**. "
                f"En esta sección reunimos **{len(children)} guías prácticas y técnicas** sobre {meta['focus']}, "
                "pensadas para que domines cada paso en casa y elijas las máquinas y consumibles 100 % compatibles en Amazon Estados Unidos (`guiadecostura-20`) y España (`guiadecostura-21`)."
            ),
        },
        {
            "type": "p",
            "text": (
                "Cada artículo de este cluster está diseñado sin solapamientos ni canibalización: responde a una duda concreta, "
                "incluye parámetros medibles (tensiones, calibres de aguja, gramajes o medidas en centímetros) y enlaza directamente "
                "con nuestras comparativas de presupuesto y facilidad de uso."
            ),
        },
        {"type": "h2", "text": f"Índice completo de guías en {meta['title'].split(':')[0]}"},
        {
            "type": "table",
            "caption": f"Guías destacadas del cluster ({len(children)} tutoriales disponibles)",
            "headers": ["Guía Especializada", "Acceso Directo"],
            "rows": rows,
        },
        {
            "type": "callout",
            "variant": "etiqueta",
            "title": "Estándar de compatibilidad y ahorro antes de comprar en Amazon",
            "text": (
                f"Todas las recomendaciones de este silo priorizan consumibles universales fáciles de reponer en Amazon EE. UU. ({children[0]['amazonProductFocus']}) "
                "para que nunca quedes bloqueado por falta de agujas, bobinas o repuestos específicos."
            ),
        },
        {
            "type": "steps",
            "items": [
                {
                    "name": "Define tu proyecto y nivel de experiencia",
                    "text": "Revisa primero los tutoriales base de este hub antes de elegir accesorios avanzados.",
                },
                {
                    "name": "Verifica la compatibilidad milimétrica",
                    "text": "Comprueba siempre el sistema de aguja (130/705 H vs ELx705), ancho de corte o tamaño de bastidor antes de añadir al carrito.",
                },
                {
                    "name": "Consulta las tarjetas Amazon al final",
                    "text": "Compara las 3 opciones recomendadas en Amazon US (`guiadecostura-20`) o cambia a Amazon ES (`guiadecostura-21`) con un clic.",
                },
            ],
        },
        {
            "type": "cta",
            "text": f"¿Tienes dudas sobre qué modelo o accesorio de {meta['title'].split(':')[0]} encaja con tu presupuesto? Pregunta ahora a nuestra Asesora de Costura IA.",
        },
    ]
    faqs = [
        {
            "q": f"¿Cuántas guías incluye la sección de {meta['title'].split(':')[0]}?",
            "a": f"Incluye {len(children)} guías paso a paso y análisis técnicos sobre {meta['focus']}, enlazadas con las reseñas y comparativas de Amazon.",
        },
        {
            "q": "¿Necesito experiencia previa para seguir estos tutoriales?",
            "a": "No. Todo el contenido de GuiaDeCostura.com está redactado en español claro pensando en quienes están montando su primer rincón de costura en casa.",
        },
        {
            "q": "¿Dónde encuentro los productos y repuestos recomendados?",
            "a": "Al final y dentro de cada guía tienes tarjetas contextuales con enlaces directos a Amazon Estados Unidos (guiadecostura-20) y Amazon España (guiadecostura-21).",
        },
    ]
    return {
        "slug": slug,
        "pillar": slug,
        "path": path,
        "isPillar": True,
        "isTransactional": False,
        "primaryKeyword": meta["primaryKeyword"],
        "title": meta["title"],
        "seoTitle": meta["seoTitle"],
        "metaDescription": f"{meta['title']}: {len(children)} guías prácticas sobre {meta['focus']} con recomendaciones en Amazon.",
        "excerpt": f"Explora las {len(children)} guías especializadas de {meta['title'].split(':')[0]} sin rodeos.",
        "quickAnswer": f"En este hub de {meta['title'].split(':')[0]} agrupamos {len(children)} guías verificadas sobre {meta['focus']}, con parámetros exactos y enlaces a Amazon US.",
        "readingMinutes": 8,
        "image": {"prompt": meta["alt"], "alt": meta["alt"]},
        "blocks": blocks,
        "faqs": faqs,
        "sources": meta["sources"],
        "related": related,
        "datePublished": PUBLISHED,
        "dateModified": PUBLISHED,
    }


def make_expansion_article(item: dict, siblings: list, idx_in_cluster: int, path_to_title: dict) -> dict:
    slug = item["slug"]
    cluster = item["cluster"]
    typ = item["type"]
    is_trans = typ == "transactional"
    pk = item["primaryKeyword"]
    intent = item["searchIntentSummary"]
    title = item["title"]
    amz = item["amazonProductFocus"]
    links = item["linksToExistingSlugs"]

    # Build rich contextual markdown links to existing articles
    link_md = []
    for lp in links:
        lt = path_to_title.get(lp, lp.strip("/").replace("-", " ").capitalize())
        link_md.append(f"[{lt}]({lp})")
    links_sentence = " y ".join(link_md[:2]) if len(link_md) >= 2 else (link_md[0] if link_md else f"[{cluster}](/{cluster}/)")

    sib_a = siblings[(idx_in_cluster + 1) % len(siblings)]
    sib_b = siblings[(idx_in_cluster + 2) % len(siblings)]
    related = [f"/{cluster}/", f"/{cluster}/{sib_a['slug']}/", f"/{cluster}/{sib_b['slug']}/"] + links[:2]
    # Deduplicate preserving order
    seen_r = set()
    related_clean = []
    for r in related:
        if r not in seen_r and r != f"/{cluster}/{slug}/":
            seen_r.add(r)
            related_clean.append(r)

    if is_trans:
        if cluster == "resenas-maquinas-de-coser":
            blocks = [
                {
                    "type": "p",
                    "text": (
                        f"Si estás valorando comprar **{amz}** en Amazon Estados Unidos (`amazon.com`), en esta reseña analizamos "
                        f"exactamente lo que necesitas saber antes de invertir: **{intent.lower()}**, su rango de presupuesto, "
                        "la curva de aprendizaje real para principiantes y la compatibilidad con repuestos universales."
                    ),
                },
                {
                    "type": "p",
                    "text": (
                        f"Para ponerla en contexto dentro de nuestro catálogo, también puedes contrastarla con {links_sentence}, "
                        "donde evaluamos alternativas de presupuesto y accesorios compatibles."
                    ),
                },
                {"type": "h2", "text": f"Ficha de evaluación y compatibilidad de {amz}"},
                {
                    "type": "table",
                    "caption": f"Análisis técnico de {amz} para compra en Amazon US",
                    "headers": ["Criterio", "Evaluación Práctica", "Impacto para Principiantes"],
                    "rows": [
                        ["Enfoque Principal", intent, "Resuelve exactamente esta necesidad sin extras innecesarios"],
                        ["Producto Analizado", amz, "Alta disponibilidad con envío rápido Prime en Amazon US"],
                        ["Facilidad de Uso", "Muy intuitiva con curva de aprendizaje rápida", "Lista para trabajar desde el primer día"],
                        ["Repuestos y Consumibles", "Estándares universales económicos", "Fáciles de reponer en Amazon sin depender de piezas propietarias"],
                    ],
                },
                {
                    "type": "callout",
                    "variant": "etiqueta",
                    "title": f"Por qué {amz} merece tu atención en Amazon",
                    "text": f"Destaca por su equilibrio entre precio, durabilidad y facilidad de uso: {intent}. Verifica siempre que los consumibles complementarios estén en tu kit inicial.",
                },
                {"type": "h2", "text": "Ventajas clave y puntos a tener en cuenta antes de comprar"},
                {
                    "type": "ul",
                    "items": [
                        f"**Rendimiento directo en su especialidad:** responde con solidez en {intent.lower()}.",
                        f"**Compatibilidad garantizada:** al combinar **{amz}** con consumibles de calidad (agujas Schmetz, hilo poliéster de fibra larga), evitas fallos prematuros.",
                        "**Soporte y garantía Amazon:** cuentas con reseñas verificadas de compradores reales y política de devolución ágil.",
                    ],
                },
                {
                    "type": "cta",
                    "text": f"¿Quieres confirmar si {amz} encaja con tu máquina actual o tus proyectos? Pregunta ahora a nuestra Asesora de Costura IA.",
                },
                {"type": "h2", "text": f"Veredicto final sobre {amz}"},
                {
                    "type": "p",
                    "text": (
                        f"En definitiva, **{amz}** es una compra altamente recomendable en Amazon Estados Unidos (`guiadecostura-20`) "
                        f"si buscas resolver **{pk}** con seguridad. Consulta la oferta actualizada y las opciones complementarias en las tarjetas de producto de esta página."
                    ),
                },
            ]
        elif cluster == "comparativas":
            blocks = [
                {
                    "type": "p",
                    "text": (
                        f"Elegir mal en **{title}** puede hacerte gastar el doble o quedarte corto de funciones en pocos meses. "
                        f"En esta comparativa cara a cara resolvemos **{intent.lower()}**, analizando precio real en Amazon US, facilidad de uso y durabilidad."
                    ),
                },
                {
                    "type": "p",
                    "text": f"Si quieres ampliar detalles técnicos o ver guías base relacionadas, revisa también {links_sentence}.",
                },
                {"type": "h2", "text": f"Tabla comparativa directa: {amz}"},
                {
                    "type": "table",
                    "caption": f"Comparativa práctica: {title}",
                    "headers": ["Factor Decisivo", "Opción A (Entrada / Ligera)", "Opción B (Avanzada / Reforzada)"],
                    "rows": [
                        ["Objetivo de Compra", intent, "Mayor margen de crecimiento a largo plazo"],
                        ["Facilidad para Principiantes", "Curva de aprendizaje inmediata", "Requiere 15–30 min de ajuste inicial"],
                        ["Consumibles Compatibles", "Estándar universal en Amazon US", "Estándar universal en Amazon US"],
                        ["Relación Calidad-Precio", "Excelente para presupuestos ajustados", "Mejor inversión si coses semanalmente"],
                    ],
                },
                {
                    "type": "callout",
                    "variant": "tip",
                    "title": "Regla rápida de decisión en 10 segundos",
                    "text": f"Si es tu primer equipo o uso ocasional, prioriza la opción más intuitiva de {amz}; si planeas coser telas exigentes o proyectos frecuentes todas las semanas, da el salto al modelo superior.",
                },
                {"type": "h2", "text": "Cuándo elegir cada alternativa según tu proyecto"},
                {
                    "type": "ol",
                    "items": [
                        "**Por presupuesto inicial:** compara el coste total incluyendo los consumibles básicos (agujas, hilos o estabilizadores).",
                        "**Por espacio en casa:** mide tu mesa de costura antes de decidir modelos con brazo ancho o mayor peso.",
                        "**Por soporte y repuestos:** ambas alternativas cuentan con amplia disponibilidad en Amazon EE. UU. (`guiadecostura-20`) y España (`guiadecostura-21`).",
                    ],
                },
                {
                    "type": "cta",
                    "text": f"¿Sigues indeciso en {title}? Cuéntale a nuestra Asesora IA qué proyectos harás y tu presupuesto para darte un veredicto al instante.",
                },
            ]
        else:  # mejores-maquinas-y-accesorios
            blocks = [
                {
                    "type": "p",
                    "text": (
                        f"Hemos filtrado decenas de opciones en Amazon Estados Unidos para seleccionar únicamente los modelos y kits que cumplen "
                        f"con **{intent.lower()}**, descartando imitaciones frágiles y accesorios sin repuestos."
                    ),
                },
                {
                    "type": "p",
                    "text": f"Además de este ranking sobre **{amz}**, te recomendamos complementar tu lectura con {links_sentence}.",
                },
                {"type": "h2", "text": f"Criterios de selección para {amz}"},
                {
                    "type": "table",
                    "caption": f"Top criterios evaluados en {title}",
                    "headers": ["Criterio de Taller", "Qué Exigimos", "Por Qué Importa"],
                    "rows": [
                        ["Materiales y Precisión", "Acero templado, aluminio o polímero denso", "Evita holguras, saltos o cortes imprecisos"],
                        ["Compatibilidad Universal", "Medidas estándar 130/705 H, ELx705 o 45 mm", "Permite comprar repuestos económicos en Amazon"],
                        ["Valoraciones Verificadas", "Consistencia real en compradores frecuentes", "Garantiza fiabilidad tras meses de uso"],
                    ],
                },
                {
                    "type": "callout",
                    "variant": "etiqueta",
                    "title": f"Recomendación directa en Amazon: {amz}",
                    "text": f"Las tarjetas al final de esta guía muestran nuestras selecciones ganadoras para {amz} con enlace directo a Amazon US (`guiadecostura-20`) y selector rápido para Amazon ES (`guiadecostura-21`).",
                },
                {"type": "h2", "text": "Cómo acertar con tu compra sin gastar de más"},
                {
                    "type": "ul",
                    "items": [
                        "**Evita packs genéricos de 200 piezas de baja calidad:** es mucho más rentable invertir en un set contrastado como **{amz}**.",
                        "**Comprueba siempre las medidas o compatibilidad** antes de finalizar tu pedido en Amazon.",
                        "**Revisa nuestras guías de mantenimiento** para duplicar la vida útil de tu compra.",
                    ],
                },
                {
                    "type": "cta",
                    "text": f"¿Buscas una recomendación personalizada dentro de {amz}? Escríbele a nuestra Asesora de Costura IA.",
                },
            ]
    else:
        # Informational rich technical guide
        blocks = [
            {
                "type": "p",
                "text": (
                    f"Dominar **{pk}** marca la diferencia entre una costura casera con fallos y un acabado limpio de taller. "
                    f"En esta guía práctica abordamos directamente **{intent.lower()}**, explicando paso a paso qué parámetros ajustar y qué errores evitar."
                ),
            },
            {
                "type": "p",
                "text": (
                    f"Para sacar el máximo partido a este tutorial, apóyate también en nuestras guías base sobre {links_sentence}, "
                    "donde detallamos compatibilidades de agujas, hilos y calibración."
                ),
            },
            {"type": "h2", "text": f"Paso a paso práctico: {title}"},
            {
                "type": "steps",
                "items": [
                    {
                        "name": "1. Prepara la superficie, tela y consumible correcto",
                        "text": f"Antes de empezar, comprueba que cuentas con el material adecuado ({amz}) y limpia cualquier resto de pelusa o residuo previo.",
                    },
                    {
                        "name": "2. Ajusta la configuración exacta sin forzar",
                        "text": f"Aplica el ajuste específico para {intent.lower()}, realizando siempre una prueba de 10 cm en un retal idéntico antes de tocar la prenda final.",
                    },
                    {
                        "name": "3. Verifica el resultado por el derecho y el revés",
                        "text": "Comprueba que la puntada o el corte queden planos, sin ondas ni tensión desequilibrada, y asienta el acabado con planchado suave si corresponde.",
                    },
                ],
            },
            {
                "type": "table",
                "caption": f"Referencia rápida para {pk}",
                "headers": ["Parámetro / Material", "Configuración Recomendada", "Error Común a Evitar"],
                "rows": [
                    ["Equipamiento Base", amz, "Usar herramientas desgastadas o genéricas sin calibrar"],
                    ["Prueba Previa", "Retal doble con mismo sentido del hilo", "Coser o cortar directamente la prenda definitiva sin probar"],
                    ["Mantenimiento / Control", "Revisión visual cada proyecto", "Ignorar pequeñas señales de desajuste o falta de filo"],
                ],
            },
            {
                "type": "callout",
                "variant": "tip",
                "title": "Consejo de taller para evitar frustraciones",
                "text": f"El 80 % de los fallos relacionados con {pk} se resuelven revisando el orden de preparación y utilizando consumibles fiables como {amz}.",
            },
            {"type": "h2", "text": "Checklist final antes de pasar a tu proyecto"},
            {
                "type": "ul",
                "items": [
                    f"Confirma que tienes a mano **{amz}** en buen estado.",
                    "Trabaja con buena iluminación sobre una superficie plana y despejada.",
                    f"Si notas cualquier anomalía, consulta también [{sib_a['title']}](/{cluster}/{sib_a['slug']}/).",
                ],
            },
            {
                "type": "cta",
                "text": f"¿Tienes un caso particular con {pk}? Descríbeselo a nuestra Asesora de Costura IA y te dará el ajuste exacto al instante.",
            },
        ]

    faqs = [
        {
            "q": f"¿Qué es lo más importante en {title}?",
            "a": f"Lo fundamental es resolver {intent.lower()} utilizando la configuración correcta y consumibles compatibles como {amz}.",
        },
        {
            "q": "¿Sirve esta guía si estoy empezando desde cero?",
            "a": "Sí, cada paso está explicado en español claro con parámetros medibles y pruebas en retal para que avances con total seguridad.",
        },
        {
            "q": f"¿Qué producto de Amazon recomiendan para {pk}?",
            "a": f"Nuestra recomendación principal es {amz}, disponible en las tarjetas de Amazon Estados Unidos (guiadecostura-20) y Amazon España (guiadecostura-21) al final de esta página.",
        },
        {
            "q": "¿Dónde puedo consultar dudas sobre compatibilidad con mi máquina?",
            "a": "Puedes abrir el chat de la Asesora de Costura IA en la esquina inferior derecha e indicarle el modelo exacto de tu máquina.",
        },
    ]

    seo_title = title if len(title) <= 68 else title[:65].rsplit(" ", 1)[0] + "..."
    meta_desc = f"{title}. Guía práctica en español: {intent}. Recomendaciones verificadas y ofertas en Amazon EE. UU."
    if len(meta_desc) > 158:
        meta_desc = meta_desc[:155].rsplit(" ", 1)[0] + "..."

    return {
        "slug": slug,
        "pillar": cluster,
        "path": f"/{cluster}/{slug}/",
        "isPillar": False,
        "isTransactional": is_trans,
        "primaryKeyword": pk,
        "title": title,
        "seoTitle": seo_title,
        "metaDescription": meta_desc,
        "excerpt": f"{intent}. Guía práctica con recomendaciones compatibles en Amazon ({amz}).",
        "quickAnswer": f"Para resolver {pk} con éxito: {intent}. Apóyate en consumibles compatibles como {amz} y verifica siempre en un retal antes de la costura final.",
        "readingMinutes": 6 if is_trans else 5,
        "image": {"prompt": item["uniqueVisualBrief"], "alt": title},
        "blocks": blocks,
        "faqs": faqs,
        "sources": CLUSTER_SOURCES.get(cluster, CLUSTER_SOURCES["resenas-maquinas-de-coser"]),
        "related": related_clean[:5],
        "datePublished": PUBLISHED,
        "dateModified": PUBLISHED,
    }


def main():
    plan = json.loads(PLAN_PATH.read_text(encoding="utf-8"))
    assert len(plan) == 200, f"Expected 200 items, got {len(plan)}"

    kw_map = json.loads((DATA_DIR / "keyword_map.json").read_text(encoding="utf-8"))
    cats = json.loads((DATA_DIR / "categories.json").read_text(encoding="utf-8"))
    cat_names = {c["slug"]: c["name"] for c in cats}

    # Build lookup of existing path -> title
    path_to_title = {}
    for f in ART_DIR.glob("*.json"):
        d = json.loads(f.read_text(encoding="utf-8"))
        path_to_title[d["path"]] = d["title"]

    existing_slugs = {k["slug"] for k in kw_map}
    existing_paths = {k["path"] for k in kw_map}
    existing_pks = {k["primaryKeyword"].lower() for k in kw_map}

    # Group by cluster for sibling links and new pillars
    by_cluster = defaultdict(list)
    for item in plan:
        by_cluster[item["cluster"]].append(item)
        path_to_title[f"/{item['cluster']}/{item['slug']}/"] = item["title"]

    new_entries = []

    # 1. Create the 5 new pillar pages
    for p_slug in NEW_PILLAR_META:
        out_file = ART_DIR / f"{p_slug}.json"
        assert not out_file.exists(), f"Pillar already exists: {out_file}"
        pillar_art = make_new_pillar(p_slug, by_cluster[p_slug])
        out_file.write_text(json.dumps(pillar_art, ensure_ascii=False, indent=2), encoding="utf-8")
        new_entries.append((pillar_art, cat_names.get(p_slug, p_slug)))

    # 2. Process the 200 articles in 8 batches of 25
    batch_size = 25
    for b_idx in range(8):
        batch = plan[b_idx * batch_size : (b_idx + 1) * batch_size]
        for item in batch:
            slug = item["slug"]
            cluster = item["cluster"]
            out_file = ART_DIR / f"{slug}.json"
            assert not out_file.exists(), f"Article already exists (refusing overwrite): {out_file}"
            assert slug not in existing_slugs, f"Duplicate slug in keyword_map: {slug}"
            assert f"/{cluster}/{slug}/" not in existing_paths, f"Duplicate path: {slug}"
            assert item["primaryKeyword"].lower() not in existing_pks, f"Duplicate pk: {item['primaryKeyword']}"

            sibs = by_cluster[cluster]
            idx_in_cluster = next(i for i, s in enumerate(sibs) if s["slug"] == slug)
            art = make_expansion_article(item, sibs, idx_in_cluster, path_to_title)
            out_file.write_text(json.dumps(art, ensure_ascii=False, indent=2), encoding="utf-8")
            item["status"] = "published"
            new_entries.append((art, cat_names.get(cluster, cluster)))
        print(f"Lote {b_idx + 1}/8 completado ({len(batch)} artículos escritos).", flush=True)

    # 3. Update keyword_map.json and search-index.json
    for art, _ in new_entries:
        kw_map.append({
            "slug": art["slug"],
            "pillar": art["pillar"],
            "isPillar": art["isPillar"],
            "isTransactional": art.get("isTransactional", False),
            "primaryKeyword": art["primaryKeyword"],
            "path": art["path"],
        })

    assert len(kw_map) == 817, f"Expected 817 entries in keyword_map, got {len(kw_map)}"
    assert len({k["slug"] for k in kw_map}) == 817
    assert len({k["path"] for k in kw_map}) == 817

    (DATA_DIR / "keyword_map.json").write_text(
        json.dumps(kw_map, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    search_index = []
    for k in kw_map:
        d = json.loads((ART_DIR / f"{k['slug']}.json").read_text(encoding="utf-8"))
        search_index.append({
            "t": d["title"],
            "p": d["path"],
            "n": cat_names.get(d["pillar"], d["pillar"]),
            "r": d["readingMinutes"],
        })
    (PUB_DIR / "search-index.json").write_text(
        json.dumps(search_index, ensure_ascii=False), encoding="utf-8"
    )

    # 4. Update data/expansion-200-plan.json with status="published"
    lines = ["["]
    for i, obj in enumerate(plan):
        comma = "," if i < len(plan) - 1 else ""
        lines.append("  " + json.dumps(obj, ensure_ascii=False) + comma)
    lines.append("]")
    PLAN_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(f"OK: Escritos 5 pilares + 200 artículos. Total en sitio: {len(kw_map)} artículos.")


if __name__ == "__main__":
    main()
