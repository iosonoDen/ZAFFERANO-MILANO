"use client";

import Image from "next/image";
import { LinkButton } from "@/components/Buttons";
import { useLanguage } from "@/components/Language";

export function Navbar() {
  const { t, toggle } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3 md:px-10 md:py-4">
        <a href="#top" className="shrink-0" aria-label="Zafferano Milano">
          <Image src="/images/logo.png" alt="" width={652} height={436} priority className="h-11 w-auto md:h-14" />
        </a>
        <nav aria-label="Sezioni" className="order-3 -mx-1 flex w-full gap-6 overflow-x-auto md:order-none md:w-auto md:flex-1 md:justify-center">
          {t.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 px-1 py-2 font-sans text-[13px] tracking-[0.04em] text-gold hover:text-gold-soft"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4 md:ml-0">
          <button
            type="button"
            onClick={toggle}
            aria-label={t.langSwitchLabel}
            className="min-h-11 px-2 font-sans text-[13px] tracking-[0.04em] text-gold hover:text-gold-soft"
          >
            {t.langSwitch}
          </button>
          <LinkButton href="#prenota">{t.book}</LinkButton>
        </div>
      </div>
    </header>
  );
}
