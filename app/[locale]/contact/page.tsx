import { PageShell } from "@/components/PageShell";
import { getContent } from "@/lib/content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { footer } = getContent(locale);
  const title = locale === "fr" ? "Contact" : "Contact";

  return (
    <PageShell
      locale={locale}
      title={title}
      intro={
        locale === "fr"
          ? "Écrivez-nous ou appelez nos équipes à Dakar."
          : "Reach out to our teams in Dakar and across our subsidiaries."
      }
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl bg-ede-ink p-10 text-white">
          <h2 className="font-display text-xl font-semibold">{footer.contact}</h2>
          <ul className="mt-6 space-y-4 text-ede-mist">
            {footer.address.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              <a href="tel:+221338208706" className="font-semibold text-white hover:underline">
                +221 33 820 87 06
              </a>
            </li>
            <li>{footer.hours}</li>
          </ul>
        </div>
        <form className="rounded-3xl border border-ede-ink/10 bg-white p-8 shadow-xl">
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-ede-ink/70">
                {locale === "fr" ? "Nom" : "Name"}
              </span>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-ede-ink/15 px-4 py-3 outline-none focus:border-ede-blue focus:ring-2 focus:ring-ede-blue/20"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-ede-ink/70">Email</span>
              <input
                type="email"
                className="mt-1 w-full rounded-xl border border-ede-ink/15 px-4 py-3 outline-none focus:border-ede-blue focus:ring-2 focus:ring-ede-blue/20"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-ede-ink/70">
                {locale === "fr" ? "Message" : "Message"}
              </span>
              <textarea
                rows={5}
                className="mt-1 w-full resize-none rounded-xl border border-ede-ink/15 px-4 py-3 outline-none focus:border-ede-blue focus:ring-2 focus:ring-ede-blue/20"
              />
            </label>
            <button
              type="button"
              className="w-full rounded-full bg-ede-blue py-3.5 text-sm font-bold text-white transition hover:bg-ede-blue-dark"
            >
              {locale === "fr" ? "Envoyer" : "Send"}
            </button>
          </div>
        </form>
      </div>
    </PageShell>
  );
}
