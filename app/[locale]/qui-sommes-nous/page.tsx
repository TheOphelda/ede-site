import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { siteImages } from "@/lib/content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const title = locale === "fr" ? "Qui sommes-nous" : "About us";
  const intro =
    locale === "fr"
      ? "Une société panafricaine d'ingénierie conseil, ancrée à Dakar et présente à travers le continent."
      : "A pan-African consulting engineering firm headquartered in Dakar with a growing continental footprint.";

  const blocks =
    locale === "fr"
      ? [
          {
            text: "Depuis 2001, EDE conçoit et met en œuvre des stratégies et solutions techniques alignées sur les Objectifs de Développement Durable.",
            image: siteImages.teamAfrica,
          },
          {
            text: "Nos équipes pluridisciplinaires accompagnent les États, les bailleurs et les opérateurs sur l'ensemble de la chaîne de valeur WASH.",
            image: siteImages.engineering,
          },
          {
            text: "Le cabinet dispose de filiales au Burkina Faso, au Niger et en Côte d'Ivoire, renforçant son ancrage panafricain.",
            image: siteImages.africaLandscape,
          },
        ]
      : [
          {
            text: "Since 2001, EDE has designed and implemented strategies and technical solutions aligned with the Sustainable Development Goals.",
            image: siteImages.teamAfrica,
          },
          {
            text: "Our multidisciplinary teams support governments, donors and operators across the WASH value chain.",
            image: siteImages.engineering,
          },
          {
            text: "The firm has subsidiaries in Burkina Faso, Niger and Côte d'Ivoire, strengthening its pan-African presence.",
            image: siteImages.africaLandscape,
          },
        ];

  return (
    <PageShell locale={locale} title={title} intro={intro}>
      <div className="space-y-10">
        {blocks.map((block) => (
          <div
            key={block.text.slice(0, 20)}
            className="overflow-hidden rounded-3xl bg-white shadow-lg shadow-ede-ink/5 md:grid md:grid-cols-2"
          >
            <div className="relative min-h-[220px] md:min-h-full">
              <Image src={block.image} alt="" fill className="object-cover" unoptimized />
            </div>
            <div className="flex items-center p-8 md:p-10">
              <p className="text-lg leading-relaxed text-ede-ink/80">{block.text}</p>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
