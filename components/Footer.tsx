"use client";

import { Reveal } from "@/components/Reveal";
import { SplitTitle } from "@/components/SplitTitle";
import { useLanguage } from "@/components/Language";
import { site } from "@/lib/site";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="contatti" className="scroll-mt-28 px-6 pt-24 pb-16 md:px-8">
      <SplitTitle text={t.contacts} className="text-center font-display text-5xl font-normal md:text-6xl" />
      <Reveal>
      <div className="mx-auto mt-12 max-w-xl text-center font-serif text-[17px] leading-8">
        <a href={site.mapsUrl} className="underline decoration-gold/40 underline-offset-4 hover:text-gold-soft">
          {site.addressLines[0]}
          <br />
          {site.addressLines[1]}
        </a>
        <p className="mt-4">
          <a href={`mailto:${site.email}`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold-soft">
            {site.email}
          </a>
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-xl">
        <p className="text-center text-[12px] tracking-[0.22em] uppercase">{t.hoursTitle}</p>
        <dl className="mt-6 space-y-3 font-serif text-base">
          {t.hours.map((slot) => (
            <div key={slot.label} className="flex items-baseline justify-between gap-6">
              <dt>{slot.label}</dt>
              <dd>{slot.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto mt-20 flex max-w-xl flex-col items-center gap-3 border-t border-gold/20 pt-8 text-center text-sm">
        <p>© {new Date().getFullYear()} Zafferano Milano</p>
        <p>{t.address}</p>
      </div>
      </Reveal>
    </footer>
  );
}
