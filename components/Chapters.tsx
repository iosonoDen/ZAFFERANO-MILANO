"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SplitTitle } from "@/components/SplitTitle";
import { useLanguage } from "@/components/Language";

function Chapter({
  id,
  title,
  paragraphs,
  image,
  imageAlt,
}: {
  id: string;
  title: string;
  paragraphs: readonly string[];
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section id={id} className="scroll-mt-28 px-6 py-24 md:py-32">
      <SplitTitle text={title} className="text-center font-display text-5xl font-normal text-gold md:text-6xl" />
      <Reveal>
        <div className="mx-auto mt-12 max-w-xl space-y-6 text-center font-serif text-[17px] leading-8 text-gold">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
      {image && (
        <Reveal className="mx-auto mt-16 max-w-3xl">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image src={image} alt={imageAlt ?? ""} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
        </Reveal>
      )}
    </section>
  );
}

export function Chapters() {
  const { t } = useLanguage();

  return (
    <>
      <section id="intro" className="px-6 py-24 md:py-28">
        <Reveal>
          <p className="mx-auto max-w-xl text-center font-serif text-[17px] leading-8 text-gold">{t.intro}</p>
        </Reveal>
      </section>
      <Chapter
        id="sala"
        title={t.sala.title}
        paragraphs={t.sala.paragraphs}
        image="/images/background.jpg"
        imageAlt="Sala di Zafferano Milano"
      />
      <Reveal className="px-6 text-center">
        <a
          href="#prenota"
          className="text-[13px] tracking-[0.18em] text-gold uppercase underline decoration-gold/60 underline-offset-8 transition-colors duration-500 hover:text-gold-soft"
        >
          {t.book}
        </a>
      </Reveal>
      <Chapter
        id="cucina"
        title={t.cucina.title}
        paragraphs={t.cucina.paragraphs}
        image="/images/dish.jpg"
        imageAlt="Tagliolino al tartufo nero con foglia d'oro"
      />
    </>
  );
}

export function LaterChapters() {
  const { t } = useLanguage();

  return (
    <>
      <Chapter id="cantina" title={t.cantina.title} paragraphs={t.cantina.paragraphs} />
      <Chapter id="privata" title={t.privata.title} paragraphs={t.privata.paragraphs} />
    </>
  );
}
