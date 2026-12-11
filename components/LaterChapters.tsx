"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/Language";
import { site } from "@/lib/site";

export function LaterChapters() {
  const { t } = useLanguage();
  const privateMail = `mailto:${site.email}?subject=${encodeURIComponent(t.privata.mailSubject)}`;

  return (
    <Reveal className="mx-auto grid max-w-[1280px] px-5 pb-24 md:grid-cols-2 md:px-10">
      <div className="relative min-h-80 md:min-h-full">
        <Image
          src="/images/background.jpg"
          alt={t.cantina.imageAlt}
          fill
          sizes="(min-width: 768px) 640px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-12 bg-panel p-8 md:p-12">
        <section id="wine" className="scroll-mt-28">
          <h2 className="text-4xl font-medium">{t.cantina.title}</h2>
          <div className="mt-4 space-y-3 text-xl leading-relaxed text-body">
            {t.cantina.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
        <section id="private-room" className="scroll-mt-28">
          <h2 className="text-4xl font-medium">{t.privata.title}</h2>
          <div className="mt-4 space-y-3 text-xl leading-relaxed text-body">
            {t.privata.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <a
            href={privateMail}
            className="mt-6 inline-block py-2 font-sans text-sm text-gold underline decoration-gold/50 underline-offset-4 hover:text-gold-soft"
          >
            {t.privata.cta}
          </a>
        </section>
      </div>
    </Reveal>
  );
}
