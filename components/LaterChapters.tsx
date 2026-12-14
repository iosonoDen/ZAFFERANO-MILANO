"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/Language";
import { site } from "@/lib/site";

export function LaterChapters() {
  const { t } = useLanguage();
  const privateMail = `mailto:${site.email}?subject=${encodeURIComponent(t.privata.mailSubject)}`;

  return (
    <Reveal className="mx-auto grid max-w-[1280px] px-6 pb-26 md:px-10 lg:grid-cols-2">
      <div className="relative aspect-[4/5] lg:aspect-auto">
        <Image
          src="/images/room.jpg"
          alt={t.cantina.imageAlt}
          fill
          quality={85}
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, calc(100vw - 48px)"
          className="object-cover"
        />
      </div>
      <div className="space-y-14 bg-panel px-8 py-10 md:p-14">
        <section id="wine" className="scroll-mt-24">
          <h2 className="rule font-display text-[40px] leading-[1.1] md:text-[44px]">{t.cantina.title}</h2>
          <div className="mt-6 space-y-3 text-xl leading-relaxed text-body">
            {t.cantina.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
        <section id="private-room" className="scroll-mt-24">
          <h2 className="rule font-display text-[40px] leading-[1.1] md:text-[44px]">{t.privata.title}</h2>
          <div className="mt-6 space-y-3 text-xl leading-relaxed text-body">
            {t.privata.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <a
            href={privateMail}
            className="mt-6 inline-block py-2 font-sans text-[15px] text-brass-text underline decoration-brass/50 underline-offset-[5px] transition-colors duration-200 hover:text-ivory"
          >
            {t.privata.cta}
          </a>
        </section>
      </div>
    </Reveal>
  );
}
