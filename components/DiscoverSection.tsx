"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getContent, type DiscoverCard } from "@/lib/content";

export function DiscoverSection({ locale }: { locale: Locale }) {
  const { discover } = getContent(locale).home;
  const [open, setOpen] = useState<DiscoverCard | null>(null);

  return (
    <section className="bg-ede-sand py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-ede-blue">{discover.title}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ede-ink md:text-4xl">{discover.subtitle}</h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {discover.cards.map((card, i) => (
            <button
              key={card.title}
              type="button"
              onClick={() => setOpen(card)}
              className="group relative overflow-hidden rounded-3xl bg-white text-left shadow-lg shadow-ede-ink/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={card.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" unoptimized />
                <div className="absolute inset-0 bg-gradient-to-t from-ede-ink/90 via-ede-ink/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ede-mist">{card.subtitle}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{card.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ede-teal">
                    {locale === "fr" ? "En savoir plus" : "Learn more"} +
                  </span>
                </div>
              </div>
              <span
                className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${
                  i === 0 ? "bg-ede-blue" : i === 1 ? "bg-ede-teal" : "bg-ede-red"
                }`}
              >
                {i + 1}
              </span>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ede-ink/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal
          onClick={() => setOpen(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full">
              <Image src={open.image} alt="" fill className="object-cover" unoptimized />
            </div>
            <div className="p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-ede-teal">{open.subtitle}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ede-ink">{open.title}</h3>
              <p className="mt-4 text-ede-ink/75">{open.body}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {open.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-ede-ink/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ede-blue" />
                    {b}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="mt-8 rounded-full bg-ede-ink px-6 py-2.5 text-sm font-semibold text-white"
              >
                {locale === "fr" ? "Fermer" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
