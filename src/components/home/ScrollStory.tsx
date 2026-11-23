"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    n: "01",
    t: "Tu primer arreglo: subir el bajo de un pantalón de vestir",
    d: "Enhebras en 30 segundos con bobina superior Drop-In Clase 15 (SA156), colocas una aguja Universal 80/12 y usas el brazo libre y el prensatelas de puntada invisible para un dobladillo impecable.",
  },
  {
    n: "02",
    t: "Dobladillos de jeans y mezclilla gruesa sin romper la aguja",
    d: "Cambias a una aguja Schmetz Jeans/Denim 100/16 (banda azul), alargas la puntada recta a 3.5 mm y presionas el botón negro de nivelación del prensatelas J para cruzar las 9 capas de la costura lateral.",
  },
  {
    n: "03",
    t: "Coser cortinas rectas y blackout sin que se frunzan",
    d: "Acoplas la mesa extensible ancha (Brother CS7000X / XR3774) y el prensatelas de doble arrastre (Walking Foot de caña baja) para que los 2.5 metros de tela superior e inferior avancen exactamente al mismo ritmo.",
  },
  {
    n: "04",
    t: "Cierres invisibles, ojales en 1 paso y prendas a medida",
    d: "Con el kit de prensatelas Snap-On de caña baja cambias cierres de pantalones y cojines, haces ojales automáticos del tamaño exacto de tu botón y coses camisetas elásticas con aguja Ballpoint.",
  },
];

/** Escena fijada con GSAP ScrollTrigger clonada de prunex1.com: muestra los 4 proyectos que dominas con tu primera máquina de coser. */
export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let io: IntersectionObserver | null = null;

    const init = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        if (reduce) {
          gsap.set(q(".step"), { opacity: 1 });
          gsap.set(q(".bar"), { scaleX: 1 });
          gsap.set(q(".phone-alert, .night, .stitch-line"), { opacity: 1 });
          return;
        }
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=2200",
            scrub: 0.7,
            pin: q(".pin")[0],
            anticipatePin: 1,
          },
        });
        tl.to(q(".step-0"), { opacity: 1, duration: 0.2 }, 0)
          .to(
            q(".step-0 .dot"),
            { backgroundColor: "#C85A32", color: "#fff", duration: 0.2 },
            0
          )
          .fromTo(
            q(".needle-bar"),
            { y: -18 },
            { y: 12, duration: 0.6 },
            0.1
          )
          .to(q(".step-0"), { opacity: 0.75, duration: 0.2 }, 1)
          .to(q(".step-1"), { opacity: 1, duration: 0.2 }, 1)
          .to(
            q(".step-1 .dot"),
            { backgroundColor: "#6B2D18", color: "#fff", duration: 0.2 },
            1
          )
          .to(
            q(".tension-dial"),
            { rotate: 60, svgOrigin: "200 132", duration: 0.5 },
            1.15
          )
          .to(q(".stitch-line"), { opacity: 0.65, scaleX: 0.6, duration: 0.5 }, 1.25)
          .to(q(".step-1"), { opacity: 0.75, duration: 0.2 }, 2)
          .to(q(".step-2"), { opacity: 1, duration: 0.2 }, 2)
          .to(
            q(".step-2 .dot"),
            { backgroundColor: "#E5A93C", color: "#1e1206", duration: 0.2 },
            2
          )
          .to(
            q(".bobbin-spin"),
            { rotate: 240, svgOrigin: "200 332", duration: 0.7 },
            2.05
          )
          .to(q(".stitch-line"), { opacity: 1, scaleX: 1, duration: 0.5 }, 2.1)
          .to(q(".denim-layer"), { opacity: 1, duration: 0.6 }, 2.4)
          .to(q(".step-2"), { opacity: 0.75, duration: 0.2 }, 3.1)
          .to(q(".step-3"), { opacity: 1, duration: 0.2 }, 3.1)
          .to(
            q(".step-3 .dot"),
            { backgroundColor: "#C85A32", color: "#fff", duration: 0.2 },
            3.1
          )
          .to(q(".night"), { opacity: 1, duration: 0.6 }, 3.1)
          .to(q(".phone-alert"), { opacity: 1, y: 0, duration: 0.5 }, 3.3)
          .to(q(".done"), { opacity: 1, y: 0, duration: 0.4 }, 3.4)
          .to(q(".bar"), { scaleX: 1, duration: 3.8 }, 0);
      }, el);
    };

    io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io?.disconnect();
          init();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io?.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="proyectos-costura"
      ref={root}
      className="relative bg-gradient-to-b from-white via-fxsky to-white"
    >
      <div className="pin flex min-h-[100svh] items-center overflow-hidden py-10 lg:py-14">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="eyebrow">Progresión Real de Proyectos en Casa</span>
            <h2 className="section-title mt-3">
              Cuatro proyectos.{" "}
              <span className="text-prune">De tu primer pantalón a cortinas perfectas.</span>
            </h2>
            <div className="mt-4 h-1.5 w-full max-w-sm overflow-hidden rounded bg-[var(--line)]">
              <div className="bar h-full origin-left scale-x-0 bg-gradient-to-r from-fxblue via-drinklight to-prune" />
            </div>
            <ol className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  className={`step step-${i} flex gap-4`}
                  style={{ opacity: 0.78 }}
                >
                  <span className="dot grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white font-display font-extrabold text-fxink shadow-md">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold sm:text-xl">
                      {s.t}
                    </p>
                    <p className="text-sm text-[#5c4b3e] sm:text-base">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p
              className="done mt-5 hidden text-sm text-[var(--muted)] sm:block"
              style={{ opacity: 0, transform: "translateY(10px)" }}
            >
              Regla de oro del taller: cambia la aguja cada 8 horas de costura y
              elige el calibre según el proyecto (80/12 algodón, 90/14 cortinas,
              100/16 jeans y Ballpoint para punto).
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[360px] lg:max-w-[420px]">
            <svg
              viewBox="0 0 400 440"
              className="relative w-full drop-shadow-[0_30px_50px_rgba(70,30,15,0.25)]"
              role="img"
              aria-label="Animación interactiva de máquina de coser: aguja 130/705 H, prensatelas snap-on, pespunte sobre tela de jean y cortina y bobina Clase 15"
            >
              <defs>
                <linearGradient id="ss-day" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#faf7f2" />
                  <stop offset="1" stopColor="#f1e6d6" />
                </linearGradient>
                <linearGradient id="ss-night" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#181513" />
                  <stop offset="0.65" stopColor="#261812" />
                  <stop offset="1" stopColor="#3b1509" />
                </linearGradient>
                <clipPath id="ss-panel">
                  <rect x="0" y="0" width="400" height="440" rx="36" />
                </clipPath>
              </defs>
              <g clipPath="url(#ss-panel)">
                <rect width="400" height="440" fill="url(#ss-day)" />
                <rect
                  className="night"
                  width="400"
                  height="440"
                  fill="url(#ss-night)"
                  opacity="0"
                />

                {/* Cabezal de la Máquina de Coser */}
                <rect
                  x="112"
                  y="72"
                  width="176"
                  height="122"
                  rx="22"
                  fill="#f4f4f5"
                  stroke="#a1a1aa"
                  strokeWidth="3"
                />
                {/* Dial de Tensión Superior (4-5) */}
                <g className="tension-dial">
                  <circle
                    cx="200"
                    cy="132"
                    r="34"
                    fill="#181513"
                    stroke="#c85a32"
                    strokeWidth="4"
                  />
                  <line
                    x1="200"
                    y1="132"
                    x2="200"
                    y2="104"
                    stroke="#fef08a"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <text
                    x="200"
                    y="150"
                    textAnchor="middle"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="800"
                    fontSize="9"
                    fill="#fef08a"
                  >
                    TENSIÓN 4.5
                  </text>
                </g>

                {/* Barra de Aguja 130/705 H y Prensatelas Caña Baja */}
                <g className="needle-bar">
                  <rect x="195" y="194" width="10" height="42" rx="3" fill="#71717a" />
                  {/* Aguja 130/705 H */}
                  <path d="M200 236 L200 278" stroke="#e4e4e7" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="200" cy="268" r="1.6" fill="#c85a32" />
                  {/* Prensatelas Snap-On */}
                  <path
                    d="M170 268 H230"
                    stroke="#52525b"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </g>

                {/* Capas de Tela (Pantalón / Jean / Cortina) y Pespunte */}
                <rect
                  x="68"
                  y="274"
                  width="264"
                  height="16"
                  rx="4"
                  fill="#1e3a8a"
                />
                <rect
                  className="denim-layer"
                  x="68"
                  y="290"
                  width="264"
                  height="14"
                  rx="4"
                  fill="#b45309"
                  opacity="0.7"
                />
                <line
                  className="stitch-line"
                  x1="82"
                  y1="282"
                  x2="318"
                  y2="282"
                  stroke="#fef08a"
                  strokeWidth="3.5"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                  opacity="0.3"
                />

                {/* Placa de Aguja Milimetrada y Canillero Transparente Drop-In Clase 15 */}
                <rect
                  x="88"
                  y="304"
                  width="224"
                  height="88"
                  rx="16"
                  fill="#27272a"
                  stroke="#e5a93c"
                  strokeWidth="2"
                />
                <g className="bobbin-spin">
                  <circle
                    cx="200"
                    cy="348"
                    r="28"
                    fill="#3f3f46"
                    stroke="#fef08a"
                    strokeWidth="3"
                  />
                  <circle cx="200" cy="348" r="9" fill="#c85a32" />
                  <line x1="200" y1="320" x2="200" y2="332" stroke="#fef08a" strokeWidth="2.5" />
                  <line x1="200" y1="364" x2="200" y2="376" stroke="#fef08a" strokeWidth="2.5" />
                  <line x1="172" y1="348" x2="184" y2="348" stroke="#fef08a" strokeWidth="2.5" />
                  <line x1="216" y1="348" x2="228" y2="348" stroke="#fef08a" strokeWidth="2.5" />
                </g>

                {/* Badge Superior de Compatibilidad */}
                <g
                  className="phone-alert"
                  opacity="0"
                  transform="translate(65 18)"
                >
                  <rect
                    width="270"
                    height="44"
                    rx="14"
                    fill="#ffffff"
                    stroke="#E5A93C"
                    strokeWidth="2.5"
                  />
                  <circle cx="24" cy="22" r="12" fill="#E5A93C" />
                  <text
                    x="24"
                    y="26"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill="#181513"
                  >
                    🪡
                  </text>
                  <text
                    x="44"
                    y="19"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="800"
                    fontSize="11.5"
                    fill="#181513"
                  >
                    Aguja 130/705 H + Bobina Clase 15
                  </text>
                  <text
                    x="44"
                    y="33"
                    fontFamily="Inter, sans-serif"
                    fontWeight="600"
                    fontSize="10"
                    fill="#9b3e1c"
                  >
                    Prensatelas Caña Baja · Cero Nudos
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
