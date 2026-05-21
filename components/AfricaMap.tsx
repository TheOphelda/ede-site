"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import paths from "@/data/africa-paths.json";

type Country = { id: string; name: string; d: string; ede: number; centroid: [number, number] };
const countries = paths as Country[];

export function AfricaMap({ locale }: { locale: Locale }) {
  const [hover, setHover] = useState<Country | null>(null);
  const { map } = getContent(locale).home;

  return (
    <section id="carte-projets" className="scroll-mt-28 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-ede-teal">{map.title}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ede-ink md:text-4xl">{map.subtitle}</h2>
            <p className="mt-4 text-ede-ink/70">{map.hint}</p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-l-4 border-ede-blue pl-4">
              <div>
                <p className="font-display text-3xl font-bold text-ede-blue">25</p>
                <p className="text-xs uppercase tracking-wide text-ede-ink/55">
                  {locale === "fr" ? "Pays" : "Countries"}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-ede-teal">300+</p>
                <p className="text-xs uppercase tracking-wide text-ede-ink/55">
                  {locale === "fr" ? "Projets" : "Projects"}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-ede-red">25</p>
                <p className="text-xs uppercase tracking-wide text-ede-ink/55">
                  {locale === "fr" ? "Ans" : "Years"}
                </p>
              </div>
            </div>

            <Link
              href={localePath(locale, "/projets")}
              className="mt-8 inline-flex rounded-full bg-ede-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-ede-blue-dark"
            >
              {map.cta} →
            </Link>

            {hover && (
              <div className="mt-6 rounded-2xl border border-ede-blue/15 bg-ede-sand p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ede-ink/50">{map.hoverCountry}</p>
                <p className="mt-1 font-display text-xl font-semibold text-ede-ink">{hover.name}</p>
                {hover.ede > 0 ? (
                  <p className="mt-1 text-sm font-medium text-ede-teal">
                    {hover.ede} {map.projectsLabel}
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-ede-ink/55">{map.noProjects}</p>
                )}
              </div>
            )}
          </div>

          <div className="relative rounded-3xl border border-ede-ink/5 bg-ede-sand/50 p-4 shadow-inner">
            <svg viewBox="0 0 600 600" className="h-auto w-full" role="img" aria-label={map.title}>
              {countries.map((c) => {
                const active = c.ede > 0;
                const isSenegal = c.id === "686";
                const fill = isSenegal ? "#008085" : active ? "#007db0" : "#e2e8f0";
                return (
                  <path
                    key={c.id}
                    d={c.d}
                    fill={hover?.id === c.id ? (isSenegal ? "#00a89e" : "#0096c7") : fill}
                    stroke="#fff"
                    strokeWidth={0.6}
                    className={active ? "cursor-pointer transition-colors" : "cursor-default"}
                    onMouseEnter={() => active && setHover(c)}
                    onMouseLeave={() => setHover(null)}
                  />
                );
              })}
              {(() => {
                const sn = countries.find((c) => c.id === "686");
                if (!sn) return null;
                const [cx, cy] = sn.centroid;
                return (
                  <g>
                    <circle cx={cx} cy={cy} r={10} fill="#d11528" opacity={0.35} className="animate-pulse" />
                    <circle cx={cx} cy={cy} r={4} fill="#fff" stroke="#d11528" strokeWidth={2} />
                  </g>
                );
              })()}
            </svg>
            <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-ede-ink/60">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-ede-red" /> {map.legendHq}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-ede-blue" /> {map.legendActive}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-ede-teal" />
                {locale === "fr" ? "Siège (Dakar)" : "HQ (Dakar)"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
