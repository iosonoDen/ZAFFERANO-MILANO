"use client";

import Image from "next/image";
import { useState } from "react";
import { LinkButton } from "@/components/Buttons";
import { useLanguage } from "@/components/Language";

const linkClass = "font-sans text-sm text-body transition-colors duration-200 hover:text-ivory";

export function Navbar() {
  const { t, toggle } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/92 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-[1280px] items-center gap-8 px-6 md:px-10">
        <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="Zafferano Milano">
          <Image src="/images/logo.png" alt="" width={652} height={436} priority className="h-10 w-auto" />
          <span className="font-display text-[19px] whitespace-nowrap sm:text-[22px]">Zafferano Milano</span>
        </a>
        <nav aria-label={t.navLabel} className="hidden flex-1 justify-center gap-7 lg:flex">
          {t.nav.map((link) => (
            <a key={link.href} href={link.href} className={`${linkClass} py-2`}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <button
            type="button"
            onClick={toggle}
            aria-label={t.langSwitchLabel}
            className={`${linkClass} min-h-11 min-w-11`}
          >
            {t.langSwitch}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="min-h-11 px-2 font-sans text-sm text-ivory lg:hidden"
          >
            {t.navLabel}
          </button>
          <div className="hidden sm:block">
            <LinkButton href="#book">{t.book}</LinkButton>
          </div>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label={t.navLabel} className="border-t border-line bg-ink px-6 pb-4 lg:hidden">
          {[...t.nav, { href: "#book", label: t.book }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 font-sans text-base text-ivory"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
