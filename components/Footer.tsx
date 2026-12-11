"use client";

import { useLanguage } from "@/components/Language";
import { site } from "@/lib/site";

export function Footer() {
  const { t } = useLanguage();
  const linkClass = "text-gold underline decoration-gold/50 underline-offset-4 hover:text-gold-soft";

  return (
    <footer id="contatti" className="scroll-mt-28 border-t border-line">
      <div className="mx-auto max-w-[1280px] px-5 pt-16 pb-12 md:px-10">
        <h2 className="text-4xl font-medium">{t.contacts.title}</h2>
        <div className="mt-8 grid gap-10 font-sans text-sm leading-7 text-body md:grid-cols-3">
          <address className="not-italic">
            {site.addressLines[0]}
            <br />
            {site.addressLines[1]}
            <br />
            {t.contacts.directions}
            <br />
            <a href={site.mapsUrl} className={linkClass}>
              {t.contacts.maps}
            </a>
          </address>
          <div>
            <a href={site.phoneHref} className={linkClass}>
              {site.phoneDisplay}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
          </div>
          <dl>
            {t.contacts.hours.map((slot) => (
              <div key={slot.label} className="flex justify-between gap-6 border-b border-line py-1">
                <dt>{slot.label}</dt>
                <dd>{slot.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-14 font-sans text-xs text-muted">© {new Date().getFullYear()} Zafferano Milano</p>
      </div>
    </footer>
  );
}
