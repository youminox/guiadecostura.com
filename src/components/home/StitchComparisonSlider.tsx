"use client";

import { useCallback, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Escena arrastrable Antes ↔ Después clonada de DayNightSlider.tsx de prunex1.com: Costura con Aguja Incorrecta y Bobina Desajustada (Nudos y Saltos) vs Aguja 130/705 H + Bobina Clase 15 + Prensatelas Compatible (Pespunte Perfecto). */
export default function StitchComparisonSlider() {
  const [v, setV] = useState(25);
  const [touched, setTouched] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const t = v / 100;
  const mid = clamp(1 - Math.abs(t - 0.5) * 2.4);
  const pro = clamp((t - 0.45) / 0.45);
  const cleanStitch = clamp((t - 0.55) / 0.4);

  const phase =
    t < 0.35
      ? "Antes · Aguja Despuntada + Bobina Incorrecta"
      : t < 0.68
      ? "Ajustando · Aguja Schmetz 130/705 H + Tensión 4.5"
      : "Después · Bobina Clase 15 + Prensatelas Compatible";

  const needleReading = t < 0.45 ? "Nudos y Saltos" : "Pespunte 3.0 mm";

  const fromPointer = useCallback((clientX: number) => {
    const el = scene.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setV(Math.round(clamp((clientX - r.left) / r.width) * 100));
    setTouched(true);
  }, []);

  return (
    <div className="daynight bg-[#0f0d0c] shadow-[0_40px_80px_-40px_rgba(30,15,5,0.7)]">
      <div
        ref={scene}
        className="relative aspect-[4/5] cursor-ew-resize select-none sm:aspect-[16/9]"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") e.preventDefault();
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId))
              fromPointer(e.clientX);
          }
        }}
      >
        <svg
          viewBox="0 0 800 450"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="dn-day" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e8dcd0" />
              <stop offset="1" stopColor="#faf7f2" />
            </linearGradient>
            <linearGradient id="dn-dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7c2d12" />
              <stop offset="0.55" stopColor="#c85a32" />
              <stop offset="1" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="dn-night" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0f0d0c" />
              <stop offset="0.7" stopColor="#23140e" />
              <stop offset="1" stopColor="#3b1509" />
            </linearGradient>
            <radialGradient id="dn-lamp" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#e5a93c" stopOpacity="0.45" />
              <stop offset="1" stopColor="#c85a32" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#dn-day)" />
          <rect width="800" height="450" fill="url(#dn-dusk)" opacity={mid} />
          <rect width="800" height="450" fill="url(#dn-night)" opacity={pro} />

          {/* Luz LED de taller */}
          <circle cx="400" cy="245" r="220" fill="url(#dn-lamp)" opacity={pro} />

          {/* Placa de aguja metálica inferior */}
          <rect
            x="0"
            y="360"
            width="800"
            height="90"
            fill={pro > 0.5 ? "#1c1917" : "#d6c7b8"}
          />

          {/* Barra de aguja y prensatelas superior */}
          <rect
            x="384"
            y="50"
            width="32"
            height="105"
            rx="6"
            fill="#52525b"
            stroke="#d4d4d8"
            strokeWidth="2"
          />
          {/* Aguja 130/705 H */}
          <path
            d="M400 155 L400 245"
            stroke={pro > 0.5 ? "#fef08a" : "#71717a"}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Prensatelas */}
          <rect
            x="330"
            y="224"
            width="140"
            height="18"
            rx="6"
            fill={pro > 0.5 ? "#e5a93c" : "#71717a"}
          />

          {/* Capas de tela: Jean / Pantalón / Cortina */}
          <rect x="90" y="242" width="620" height="32" rx="6" fill="#1e3a8a" />
          <rect x="90" y="274" width="620" height="32" rx="6" fill="#172554" />

          {/* Si está mal ajustada (bucles y nudos debajo) vs Bien ajustada (pespunte uniforme en el centro de las 2 telas) */}
          {pro < 0.5 ? (
            <g>
              {/* Hilo superior tenso y bucles desordenados debajo (Bird's Nest) */}
              <line x1="115" y1="242" x2="685" y2="242" stroke="#ef4444" strokeWidth="4" />
              <path
                d="M150 306 C165 345 185 340 195 306 M240 306 C260 352 280 345 295 306 M360 306 C380 355 415 348 430 306 M510 306 C530 346 560 345 575 306"
                stroke="#f97316"
                strokeWidth="4.5"
                fill="none"
              />
            </g>
          ) : (
            <g opacity={cleanStitch}>
              {/* Pespunte equilibrado bloqueado justo en la unión de las dos capas */}
              <line
                x1="115"
                y1="274"
                x2="685"
                y2="274"
                stroke="#fef08a"
                strokeWidth="6"
                strokeDasharray="22 12"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Caja de lectura inferior */}
          <rect
            x="245"
            y="324"
            width="310"
            height="32"
            rx="10"
            fill="#181513"
            stroke="#e5a93c"
            strokeWidth="2"
          />
          <text
            x="400"
            y="345"
            textAnchor="middle"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="13"
            fill="#fef08a"
          >
            {pro > 0.5
              ? "Aguja Schmetz 130/705 H + Bobina SA156 = 0 Nudos"
              : "Bobina incorrecta o enhebrado con prensatelas abajo"}
          </text>
        </svg>

        <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/30 bg-black/40 px-4 py-2 text-white backdrop-blur-md sm:left-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/75">
            {phase}
          </p>
          <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
            {needleReading}
          </p>
        </div>
        <div className="pointer-events-none absolute right-4 top-4 max-w-[54%] rounded-2xl border border-white/30 bg-black/40 px-4 py-3 text-right text-white backdrop-blur-md sm:right-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-fxlime">
            {pro > 0.5 ? "Repuestos 100% Compatibles" : "Fallo de Compatibilidad"}
          </p>
          <p className="font-display text-sm font-bold leading-snug sm:text-lg">
            {pro > 0.5
              ? "Aguja del calibre exacto + Bobina Clase 15 + Walking Foot"
              : "El 85% de los atascos ocurren por usar la bobina o aguja equivocada"}
          </p>
        </div>
        {!touched && (
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 animate-pulse whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-fxink shadow-lg sm:bottom-5 sm:px-4 sm:py-2 sm:text-sm">
            ← Arrastra para comparar Costura con Nudos vs Pespunte Perfecto →
          </div>
        )}
      </div>
      <div className="flex items-center gap-4 bg-[#0f0d0c] px-5 py-4 text-white sm:px-7">
        <span className="text-xs font-bold whitespace-nowrap">⚠️ Con Nudos</span>
        <label className="sr-only" htmlFor="dn-range">
          Calidad de puntada y compatibilidad
        </label>
        <input
          id="dn-range"
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => {
            setV(Number(e.target.value));
            setTouched(true);
          }}
          aria-valuetext={`${phase}, ${needleReading}`}
        />
        <span className="text-xs font-bold whitespace-nowrap text-fxlime">🪡 Puntada Perfecta</span>
      </div>
    </div>
  );
}
