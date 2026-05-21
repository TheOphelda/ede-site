"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { HeroSlide } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";

const slideTint: Record<HeroSlide["accent"], string> = {
  red: "from-ede-red/25 via-transparent to-transparent",
  teal: "from-ede-teal/25 via-transparent to-transparent",
  blue: "from-ede-blue/30 via-transparent to-transparent",
  green: "from-emerald-700/25 via-transparent to-transparent",
};

type Props = {
  locale: Locale;
  slides: HeroSlide[];
  sigle: { env: string; dechet: string; eau: string };
  subsidiaries: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

export function HeroCarousel({ locale, slides, sigle, subsidiaries, ctaPrimary, ctaSecondary }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      setActive(((index % count) + count) % count);
    },
    [count],
  );

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const slide = slides[active];
  if (!slide) return null;

  return (
    <section
      className="relative min-h-[min(100svh,860px)] overflow-hidden bg-ede-ink text-white"
      aria-roledescription="carousel"
      aria-label={locale === "fr" ? "Présentation EDE" : "EDE presentation"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.title}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === active ? "z-0 opacity-100" : "z-0 opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            className="object-cover object-center"
            priority={i === 0}
            sizes="100vw"
            unoptimized
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${slideTint[s.accent]} opacity-80`} />
          <div className="absolute inset-0 bg-gradient-to-t from-ede-ink/90 via-ede-ink/40 to-ede-blue/15" />
        </div>
      ))}

      <div className="pointer-events-none relative z-10 flex min-h-[min(100svh,860px)] flex-col justify-between px-6 pb-8 pt-28 md:px-8 md:pb-10 md:pt-32">
        <p className="pointer-events-auto text-center text-sm font-semibold uppercase tracking-[0.35em] md:text-base">
          <span className="text-emerald-300">{sigle.env}</span>
          <span className="mx-3 text-white/40">·</span>
          <span className="text-red-300">{sigle.dechet}</span>
          <span className="mx-3 text-white/40">·</span>
          <span className="text-cyan-200">{sigle.eau}</span>
        </p>

        <div className="pointer-events-auto flex flex-1 flex-col justify-end pb-4 md:pb-8">
          <div key={slide.title} className="max-w-3xl transition-opacity duration-500">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/90">{slide.highlight}</p>
            <h1 className="mt-1 font-display text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-3 max-w-xl text-lg text-white/90 md:text-xl">{slide.caption}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localePath(locale, "/decouvrir-ede")}
                className="rounded-full bg-ede-red px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-red-600"
              >
                {ctaPrimary}
              </Link>
              <a
                href="#carte-projets"
                className="rounded-full border-2 border-white/50 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/10"
              >
                {ctaSecondary}
              </a>
            </div>
          </div>
        </div>

        <p className="pointer-events-auto text-center text-sm font-medium text-white/75">{subsidiaries}</p>
      </div>

      {count > 1 && (
        <>
          <div className="absolute bottom-28 left-0 right-0 z-20 flex justify-center gap-2 md:bottom-32">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`${locale === "fr" ? "Diapositive" : "Slide"} ${i + 1}`}
                aria-current={i === active}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full border-2 border-white/70 transition-all ${
                  i === active ? "w-8 bg-white" : "w-2.5 bg-transparent hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label={locale === "fr" ? "Diapositive précédente" : "Previous slide"}
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 md:left-6"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={locale === "fr" ? "Diapositive suivante" : "Next slide"}
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 md:right-6"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </>
      )}
    </section>
  );
}
