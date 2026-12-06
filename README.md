# 🧵 GuiaDeCostura.com — Guía en Español para tu Primera Máquina de Coser, Proyectos y Repuestos Compatibles

Portal de autoridad SEO y afiliación Amazon en español para quienes buscan comprar su **primera máquina de coser**, comparar modelos según **presupuesto**, **facilidad de uso** y **proyectos reales** (desde arreglar un pantalón y subir dobladillos de jeans hasta coser cortinas), y acertar con **agujas (`130/705 H`), bobinas (`Clase 15 / SA156`, `15J`, `66`) y prensatelas compatibles (`Caña Baja / Low Shank Snap-On`)**.

---

## 🚀 Arquitectura y Contenido (Cero Canibalización)

- **830+ páginas estáticas SSG** pre-renderizadas en Next.js 16 App Router:
  - **17 Silos Pilares (`isPillar: true`)** con taxonomía ortogonal.
  - **145 Artículos Transaccionales (`isTransactional: true`)**:
    - 58 Reseñas individuales (`/resenas-maquinas-de-coser/`)
    - 44 Comparativas cara a cara X vs Y (`/comparativas/`)
    - 43 Rankings y Guías de Compra Amazon (`/mejores-maquinas-y-accesorios/`)
  - **655 Artículos SEO Informacionales (`isTransactional: false`)** distribuidos en 14 silos técnicos (Principiantes, Pantalones y Ropa, Cortinas y Hogar, Agujas Compatibles, Bobinas y Enhebrado, Prensatelas, Tensión y Fallos, Telas e Hilos, Mantenimiento y Taller, Overlock y Remalladoras, Patronaje y Corte, Costura Creativa y Bolsos, Planchado y Entretelas, Bordado Computarizado).
  - **7 Páginas Legales y E-E-A-T** + Home interactiva de 15 secciones inspirada en `prunex1.com`.

## 🛒 Monetización Amazon Afiliados (`viniloretro.com` System)

- 🇺🇸 **Amazon Estados Unidos (`amazon.com` — Foco Principal)**: `guiadecostura-20` (StoreID: `charlielingan-20`)
- 🇪🇸 **Amazon España (`amazon.es`)**: `guiadecostura-21` (StoreID: `charlielingan-21`)
- Tarjetas contextuales instaladas en el **100 % de las páginas** (`verdict`, `vs`, `inline`, `showcase`, `sidebar`).

## 🤖 Asesora de Costura IA Online (`gpt-4o-mini` + Supabase `charlielingan`)

- **Edge Function**: `https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/guiadecostura-chat`
- **Modelo predeterminado**: `gpt-4o-mini`
- **Panel Administrador**: Integrado en `charlielingan.com/es/admin` bajo el apartado **`guiadecostura.com`**.

## 🖼️ Imágenes Fotorrealistas y Diversas (`< 100 KB`)

- Generadas mediante ChatGPT Image API (`gpt-image-1`, `quality: "medium"`) vía Supabase Edge Function `guiadecostura-images`.
- Comprimidas en formato `.webp` en `1200×675`, `800×450` y `400×225` con peso estricto **`<= 68 KB` (`< 100 KB`)**.

## ⚖️ Titularidad Legal

- **Titular**: CARLOS LINGAN BORJA
- **Domicilio**: Lima, Perú
- **Correo electrónico**: `info@charlielingan.com`
