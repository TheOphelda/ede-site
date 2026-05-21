import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { getProjects } from "@/lib/content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const projects = getProjects(locale);
  const title = locale === "fr" ? "Nos projets phares" : "Our flagship projects";
  const intro =
    locale === "fr"
      ? "Plus de 300 réalisations en eau, assainissement, environnement et socio-économie."
      : "Over 300 deliverables in water, sanitation, environment and socio-economics.";

  return (
    <PageShell locale={locale} title={title} intro={intro}>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group overflow-hidden rounded-3xl bg-white shadow-xl shadow-ede-ink/5"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={p.image}
                alt={p.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                unoptimized
              />
              <span className="absolute left-4 top-4 rounded-full bg-ede-blue/90 px-3 py-1 text-xs font-semibold text-white">
                {p.tag}
              </span>
            </div>
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-ede-teal">{p.region}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-ede-ink">{p.title}</h2>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
