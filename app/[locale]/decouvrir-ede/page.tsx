import { DiscoverSection } from "@/components/DiscoverSection";
import { PageShell } from "@/components/PageShell";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function DiscoverPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const title = locale === "fr" ? "Découvrir EDE" : "Discover EDE";
  const intro =
    locale === "fr"
      ? "Notre cœur de métier, nos partenaires financiers et nos clients institutionnels."
      : "Our core business, financing partners and institutional clients.";

  return (
    <>
      <PageShell locale={locale} title={title} intro={intro} />
      <DiscoverSection locale={locale} />
    </>
  );
}
