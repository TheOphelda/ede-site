import Image from "next/image";
import Link from "next/link";
import { ShareButtons } from "@/components/ShareButtons";
import { PageShell } from "@/components/PageShell";
import { getNewsArticles } from "@/lib/news";
import { isLocale, localePath } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const articles = getNewsArticles(locale);
  const title = locale === "fr" ? "Actualités" : "News";
  const readMore = locale === "fr" ? "Lire la suite" : "Read more";

  return (
    <PageShell locale={locale} title={title}>
      <div className="space-y-10">
        {articles.map((item, i) => {
          const path = localePath(locale, `/actualites/${item.slug}`);
          return (
            <article
              key={item.slug}
              className={`overflow-hidden rounded-3xl bg-white shadow-lg ${
                i === 0 ? "" : ""
              }`}
            >
              <div className={`flex flex-col gap-0 md:flex-row ${i === 0 ? "md:min-h-[280px]" : ""}`}>
                <Link
                  href={path}
                  className={`relative block min-h-[200px] shrink-0 ${i === 0 ? "md:w-1/2" : "md:w-1/3"}`}
                >
                  <Image src={item.image} alt={item.title} fill className="object-cover" unoptimized />
                </Link>
                <div className="flex flex-col justify-center p-8 md:flex-1">
                  <Link href={path} className="group">
                    <h2 className="font-display text-2xl font-semibold text-ede-ink group-hover:text-ede-blue">
                      {item.title}
                    </h2>
                  </Link>
                  <p className="mt-4 text-ede-ink/70">{item.excerpt}</p>
                  <Link
                    href={path}
                    className="mt-4 inline-flex text-sm font-semibold text-ede-blue hover:text-ede-teal"
                  >
                    {readMore} →
                  </Link>
                  <div className="mt-6">
                    <ShareButtons locale={locale} path={path} title={item.title} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
