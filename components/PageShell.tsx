import type { Locale } from "@/lib/i18n";

export function PageShell({
  locale,
  title,
  intro,
  children,
}: {
  locale: Locale;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 pt-28 md:px-8 md:pt-32">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-ede-teal">
        {locale === "fr" ? "Cabinet EDE" : "EDE International"}
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-ede-ink md:text-5xl">{title}</h1>
      {intro && <p className="mt-6 max-w-2xl text-lg text-ede-ink/70">{intro}</p>}
      {children && <div className="mt-12">{children}</div>}
    </section>
  );
}
