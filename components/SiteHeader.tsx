"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { getContent } from "@/lib/content";

export function SiteHeader({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { nav, cta } = getContent(locale);
  const other = locale === "fr" ? "en" : "fr";
  const switchPath = pathname.replace(`/${locale}`, `/${other}`) || `/${other}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border border-ede-blue/20 bg-ede-blue/95 px-4 py-3 shadow-xl backdrop-blur-xl md:px-6">
        <Link href={localePath(locale)} className="flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5">
            <Image
              src="/themes/custom/b5custom/logo.png"
              alt="EDE"
              width={40}
              height={40}
              className="h-8 w-auto object-contain"
              priority
            />
          </span>
          <span className="hidden font-display text-sm font-semibold leading-tight text-white sm:block">
            Cabinet EDE
            <span className="block text-[10px] font-sans font-medium uppercase tracking-widest text-ede-mist/80">
              International
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => {
            const href = localePath(locale, item.href);
            const active =
              pathname === href || (item.href !== "" && pathname.startsWith(href + "/"));
            return (
              <Link
                key={item.href || "home"}
                href={href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-white/15 text-white" : "text-ede-mist hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href={switchPath}
            className="rounded-lg px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-ede-mist hover:text-white"
          >
            {other}
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className="rounded-full bg-ede-red px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            {cta.contact}
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span className="block h-0.5 w-6 bg-current" />
          <span className="mt-1.5 block h-0.5 w-6 bg-current" />
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-ede-ink p-4 lg:hidden">
          {nav.map((item) => (
            <Link
              key={`m-${item.href || "home"}`}
              href={localePath(locale, item.href)}
              className="block rounded-lg px-3 py-3 text-white hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href={switchPath} className="mt-2 block px-3 py-2 text-sm text-ede-mist">
            {locale === "fr" ? "English" : "Français"}
          </Link>
        </div>
      )}
    </header>
  );
}
