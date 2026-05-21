import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { getContent, pillarAccentClass } from "@/lib/content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function ExpertisePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { home } = getContent(locale);
  const title = locale === "fr" ? "Notre expertise" : "Our expertise";
  const intro =
    locale === "fr"
      ? "Quatre domaines complémentaires pour répondre aux enjeux WASH et environnementaux en Afrique."
      : "Four complementary areas addressing WASH and environmental challenges in Africa.";

  return (
    <PageShell locale={locale} title={title} intro={intro}>
      <div className="grid gap-8 md:grid-cols-2">
        {home.pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="group relative min-h-[280px] overflow-hidden rounded-3xl"
          >
            <Image src={pillar.image} alt={pillar.title} fill className="object-cover" unoptimized />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${pillarAccentClass[pillar.accent]} opacity-90`}
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h2 className="font-display text-3xl font-semibold">{pillar.title}</h2>
              <p className="mt-3 text-white/90">{pillar.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
