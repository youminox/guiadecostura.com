"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CATALOG,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
  type AmazonProductRecommendation,
} from "@/lib/amazon";
import { trackClick } from "@/lib/client-constants";
import OpenChatButton from "@/components/OpenChatButton";

export type SewingMachineTier = {
  key: string;
  label: string;
  budgetUsd: string;
  needleSystem: string;
  bobbinClass: string;
  shankType: string;
  img: string;
  alt: string;
  idealFor: string;
  reviewHref: string;
  productKey: keyof typeof CATALOG;
};

/**
 * Recomendador interactivo de Máquina + Verificador de Agujas/Bobinas/Prensatelas Compatibles y Calculadora de Ahorro en Arreglos y Cortinas (clonado de PriceBlock.tsx de prunex1.com).
 */
export default function MachineAndAccessoryFinder({
  options,
}: {
  options: SewingMachineTier[];
}) {
  const [k, setK] = useState(options[0].key);
  const [projectsPerMonth, setProjectsPerMonth] = useState(3);
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const p = options.find((o) => o.key === k) || options[0];
  const amzProd: AmazonProductRecommendation =
    CATALOG[p.productKey] || CATALOG.BROTHER_CS7000X;
  const amzUrl = buildAmazonUrl(amzProd, region);
  const storeName = region === "US" ? "Amazon.com" : "Amazon.es";
  const currency = region === "US" ? "$" : "€";

  // En EE. UU., subir el bajo de un pantalón o jean en tintorería/sastre cuesta ~$18-$25 USD y confeccionar/ajustar un par de cortinas ~$45 USD (promedio ~$24 por arreglo/proyecto).
  const tailorCostYear = Math.round(projectsPerMonth * 24 * 12);
  const homeThreadCostYear = Math.round(projectsPerMonth * 1.5 * 12);
  const savedMoneyYear = tailorCostYear - homeThreadCostYear;
  const machinePriceNum =
    p.key === "cs7000x" ? 225 : p.key === "singer4423" ? 199 : 135;
  const paybackProjects = Math.max(4, Math.ceil(machinePriceNum / 22.5));

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="card card-static spot relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-drink/10 blur-3xl" />
        <div className="relative">
          <div
            className="inline-flex flex-wrap rounded-full bg-fxsky p-1 gap-1"
            role="tablist"
            aria-label="Selector de máquina de coser por presupuesto y proyecto"
          >
            {options.map((o) => (
              <button
                key={o.key}
                role="tab"
                type="button"
                aria-selected={o.key === k}
                onClick={() => setK(o.key)}
                className={`rounded-full px-3.5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  o.key === k
                    ? "bg-white text-fxbluedeep shadow"
                    : "text-[var(--muted)] hover:text-fxink"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-center gap-6 sm:grid-cols-[1fr_1.15fr]">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[240px] overflow-hidden rounded-2xl border border-[var(--line)] shadow-sm">
              <Image
                key={p.img}
                src={p.img}
                alt={p.alt}
                fill
                sizes="240px"
                className="object-cover"
                style={{ animation: "fadeup .45s ease both" }}
              />
            </div>
            <div>
              <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                {amzProd.badge}
              </span>
              <p className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-fxink leading-snug">
                {amzProd.title.split("—")[0].trim()}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)] leading-relaxed">
                {p.idealFor}
              </p>
              <div className="mt-2.5 rounded-xl bg-fxsky p-2.5 text-xs">
                <p className="font-bold text-prune">
                  Presupuesto: {p.budgetUsd} · Aguja: {p.needleSystem}
                </p>
                <p className="mt-0.5 font-semibold text-fxink">
                  Bobina: {p.bobbinClass} · Prensatelas: {p.shankType}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={amzUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              onClick={() =>
                trackClick(`calc-amazon-${p.key}`, {
                  article_slug: amzProd.id,
                  article_title: amzProd.title,
                  category: "amazon",
                  target_url: amzUrl,
                })
              }
              className="btn btn-buy shine flex-1 text-sm"
              data-magnetic
            >
              🛒 Ver precio en {storeName} ↗
            </a>
            <Link href={p.reviewHref} className="btn btn-ghost text-sm">
              Leer reseña y repuestos →
            </Link>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#211510] via-[#0f0d0c] to-[#3b1509] p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-fxlime/15 blur-3xl" />
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-fxlime">
          Calculadora de Presupuesto, Proyectos y Repuestos Compatibles
        </p>
        <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          ¿Con cuántos arreglos de pantalón o cortinas se paga sola tu máquina?
        </h3>
        <p className="mt-2 text-sm text-white/70">
          Desliza según cuántos arreglos de ropa (subir bajos de pantalón,
          ajustar jeans, cambiar cierres) o proyectos del hogar (cortinas,
          cojines) haces al mes. En EE. UU. un sastre cobra ~{currency}20–{currency}25 por dobladillo.
        </p>
        <label
          htmlFor="projects-count"
          className="mt-6 flex items-center justify-between text-sm font-semibold"
        >
          <span>Arreglos de ropa o proyectos de hogar al mes</span>
          <span className="rounded-full bg-white/10 px-3.5 py-1 font-display text-lg text-fxlime">
            {projectsPerMonth} {projectsPerMonth === 1 ? "proyecto / mes" : "proyectos / mes"}
          </span>
        </label>
        <input
          id="projects-count"
          type="range"
          min={1}
          max={8}
          step={1}
          value={projectsPerMonth}
          onChange={(e) => setProjectsPerMonth(Number(e.target.value))}
          className="mt-3 w-full accent-[#E5A93C]"
        />
        <div className="mt-1 flex justify-between text-[0.7rem] text-white/45">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <span key={n}>
              {n} {n === 1 ? "arreglo" : "arreglos"}
            </span>
          ))}
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            ["Ahorro en sastre / año", `${currency}${savedMoneyYear.toLocaleString()}`],
            ["Se paga sola con", `${paybackProjects} arreglos`],
            ["Bobina compatible", p.bobbinClass],
          ].map(([l, val], i) => (
            <div
              key={l}
              className={`glass flex flex-col-reverse p-3 ${
                i === 0 ? "border-fxlime/50 bg-fxlime/10" : ""
              }`}
            >
              <dt className="mt-1 text-[0.7rem] leading-tight text-white/60">
                {l}
              </dt>
              <dd
                className={`font-display font-extrabold ${
                  i === 0
                    ? "text-xl text-fxlime sm:text-2xl"
                    : "text-base sm:text-xl"
                }`}
              >
                {val}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs text-white/60">
          <span>
            Con solo <strong>{paybackProjects} dobladillos o cortinas</strong>{" "}
            recuperas el 100 % de tu inversión.
          </span>
          <OpenChatButton
            label="Ver mi kit de agujas y bobinas con la IA"
            prompt={`Me interesa la ${p.label} (${p.budgetUsd}) para hacer ${projectsPerMonth} proyectos al mes. ¿Qué agujas 130/705 H, bobinas ${p.bobbinClass} y prensatelas compatibles me recomiendas en Amazon?`}
            className="text-fxlime font-bold hover:underline !bg-transparent !p-0"
          />
        </div>
      </div>
    </div>
  );
}
