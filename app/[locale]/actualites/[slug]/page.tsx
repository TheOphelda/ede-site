import Image from "next/image";
import Link from "next/link";
import { ShareButtons } from "@/components/ShareButtons";
import { getNewsArticle, getNewsSlugs } from "@/lib/news";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const locales: Locale[] = ["fr", "en"];
  return locales.flatMap((locale) =>
    getNewsSlugs(locale).map((slug) => ({ locale, slug })),
  );
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const article = getNewsArticle(locale, slug);
  if (!article) notFound();

  const path = localePath(locale, `/actualites/${slug}`);
  const backLabel = locale === "fr" ? "← Toutes les actualités" : "← All news";

  return (
    <article className="mx-auto max-w-4xl px-6 pb-24 pt-28 md:px-8 md:pt-32">
      <Link href={localePath(locale, "/actualites")} className="text-sm font-semibold text-ede-blue hover:text-ede-teal">
        {backLabel}
      </Link>

      <ShareButtons locale={locale} path={path} title={article.title} />

      <header className="mt-8">
        {article.date && (
          <p className="text-xs font-bold uppercase tracking-widest text-ede-teal">{article.date}</p>
        )}
        <h1 className="mt-2 font-display text-3xl font-semibold text-ede-ink md:text-4xl">{article.title}</h1>
        <p className="mt-4 text-lg text-ede-ink/70">{article.excerpt}</p>
      </header>

      <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl shadow-xl">
        <Image src={article.image} alt={article.title} fill className="object-cover" unoptimized />
      </div>

      <div className="mt-10 space-y-4 text-lg leading-relaxed text-ede-ink/80">
        {article.body.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </div>

      <div className="mt-10">
        <ShareButtons locale={locale} path={path} title={article.title} />
      </div>
    </article>
  );
}
