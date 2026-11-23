import { useId } from "react";

/** Logotipo de GuiaDeCostura.com: Bobina Clase 15 + Aguja de Costura 130/705 H y Pespunte Dorado */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C85A32" />
          <stop offset="0.55" stopColor="#181513" />
          <stop offset="1" stopColor="#6B2D18" />
        </linearGradient>
        <linearGradient id={`${id}ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FEF08A" />
          <stop offset="1" stopColor="#E5A93C" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id}bg)`} />
      {/* Bobina Clase 15 */}
      <circle cx="29" cy="33" r="15" fill="none" stroke={`url(#${id}ring)`} strokeWidth="3.5" />
      <circle cx="29" cy="33" r="5" fill="#FEF08A" />
      {/* Aguja 130/705 H diagonal */}
      <path
        d="M46 14 L22 48"
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <circle cx="43.5" cy="17.5" r="1.8" fill="#181513" />
      {/* Hilo de pespunte */}
      <path
        d="M44 17 C53 22 52 38 40 46"
        stroke="#FEF08A"
        strokeWidth="2.4"
        strokeDasharray="4 3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
      <LogoMark />
      <span>
        GuíaDe<span className={dark ? "text-fxlime" : "text-fxblue"}>Costura</span>
        <span
          className={`ml-1.5 hidden text-[10px] font-bold uppercase tracking-[0.18em] sm:inline ${
            dark ? "text-white/60" : "text-[var(--muted)]"
          }`}
        >
          .com
        </span>
      </span>
    </span>
  );
}
