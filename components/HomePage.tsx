import Image from "next/image";
import Link from "next/link";
import { AfricaMap } from "@/components/AfricaMap";
import { DiscoverSection } from "@/components/DiscoverSection";
import { HeroCarousel } from "@/components/HeroCarousel";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { getContent, pillarAccentClass, siteImages } from "@/lib/content";
import { getNewsArticles } from "@/lib/news";

export function HomePage({ locale }: { locale: Locale }) {
  const { home, sigle } = getContent(locale);
  const featuredNews = getNewsArticles(locale).slice(0, 3);

  return (
    <>
      <HeroCarousel
        locale={locale}
        slides={home.heroSlides}
        sigle={sigle}
        subsidiaries={home.subsidiaries}
        ctaPrimary={home.hero.ctaPrimary}
        ctaSecondary={home.hero.ctaSecondary}
      />

      <section className="relative z-10 -mt-8 mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {home.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-ede-blue/10 bg-white p-4 shadow-xl md:p-5"
            >
              <p
                className={`font-display text-2xl font-bold md:text-3xl ${
                  i % 3 === 0 ? "text-ede-blue" : i % 3 === 1 ? "text-ede-teal" : "text-ede-red"
                }`}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase leading-snug tracking-wide text-ede-ink/55">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-ede-ink/50">
          {locale === "fr"
            ? "+ 80 prestataires · + 150 partenaires · Certifications ISO 9001 & 14001"
            : "+ 80 service providers · + 150 partners · ISO 9001 & 14001 certified"}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold text-ede-ink md:text-4xl">{home.about.title}</h2>
            <div className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-ede-red via-ede-blue to-ede-teal" />
            <div className="mt-8 space-y-4 text-ede-ink/75">
              {home.about.body.map((p) => (
                <p key={p.slice(0, 24)} className="text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-4 ring-ede-teal/20">
            <Image
              src={siteImages.waterCommunity}
              alt={locale === "fr" ? "Accès à l'eau en Afrique" : "Water access in Africa"}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="border-y border-ede-blue/10 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <h2 className="text-center font-display text-3xl font-semibold text-ede-ink md:text-4xl">
            {locale === "fr" ? "Nos domaines d'expertise" : "Our areas of expertise"}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-ede-ink/65">
            {locale === "fr" ? "Eau · Assainissement · Environnement · Socio-économie" : "Water · Sanitation · Environment · Socio-economics"}
          </p>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {home.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="group relative min-h-[220px] overflow-hidden rounded-3xl md:min-h-[260px]"
              >
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  unoptimized
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${pillarAccentClass[pillar.accent]} opacity-85`}
                />
                <div className="relative p-8 text-white md:p-10">
                  <h3 className="font-display text-2xl font-semibold">{pillar.title}</h3>
                  <p className="mt-3 max-w-sm text-sm text-white/90">{pillar.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DiscoverSection locale={locale} />
      <AfricaMap locale={locale} />

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-3xl font-semibold text-ede-ink">{home.news.title}</h2>
          <Link href={localePath(locale, "/actualites")} className="text-sm font-semibold text-ede-blue hover:text-ede-teal">
            {locale === "fr" ? "Toutes les actualités" : "All news"} →
          </Link>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {featuredNews.map((item) => (
            <Link
              key={item.slug}
              href={localePath(locale, `/actualites/${item.slug}`)}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={item.image} alt={item.title} fill className="object-cover transition duration-500 group-hover:scale-105" unoptimized />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-ede-ink group-hover:text-ede-blue">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm text-ede-ink/65">{item.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12 md:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-ede-blue to-ede-teal px-8 py-16 text-white md:px-16">
          <h2 className="max-w-xl font-display text-3xl font-semibold">{home.ctaBand.title}</h2>
          <p className="mt-4 max-w-lg text-white/90">{home.ctaBand.text}</p>
          <Link
            href={localePath(locale, "/contact")}
            className="mt-8 inline-flex rounded-full bg-ede-red px-8 py-3.5 text-sm font-bold text-white transition hover:bg-red-600"
          >
            {home.ctaBand.button}
          </Link>
        </div>
      </section>
    </>
  );
}
