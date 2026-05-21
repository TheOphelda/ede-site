import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { getContent } from "@/lib/content";

const socials = [
  { href: "https://www.linkedin.com/company/cabinet-ede-international", label: "LinkedIn" },
  { href: "https://www.facebook.com/cabinetedeinternationalsa", label: "Facebook" },
  { href: "https://www.instagram.com/cabinetedeinternational/", label: "Instagram" },
  { href: "https://twitter.com/CabinetEDE", label: "X" },
];

export function SiteFooter({ locale }: { locale: Locale }) {
  const { nav, footer, home } = getContent(locale);

  return (
    <footer className="relative mt-24 overflow-hidden bg-ede-ink text-white">
      <div className="absolute inset-0 gradient-ede opacity-40" />
      <div className="noise absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold">Cabinet EDE International</p>
            <p className="mt-3 max-w-sm text-sm text-ede-mist">{footer.tagline}</p>
            <p className="mt-6 text-xs font-medium uppercase tracking-widest text-ede-teal">
              {home.subsidiaries}
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-widest text-ede-mist">{footer.quickLinks}</p>
            <ul className="mt-4 space-y-2">
              {nav.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="text-sm text-white/80 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-ede-mist">{footer.follow}</p>
            <ul className="mt-4 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/80 transition hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest text-ede-mist">{footer.contact}</p>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {footer.address.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                <a href="tel:+221338208706" className="hover:text-white">
                  +221 33 820 87 06
                </a>
              </li>
              <li>{footer.hours}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-ede-mist md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Cabinet EDE International</span>
          <span>#CabinetEDE · #WASH · #DéveloppementDurable</span>
        </div>
      </div>
    </footer>
  );
}
