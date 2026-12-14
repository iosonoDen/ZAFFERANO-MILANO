"use client";

import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/Language";

type ChapterProps = {
  id: string;
  title: string;
  paragraphs: readonly string[];
};

function Chapter({ id, title, paragraphs }: ChapterProps) {
  return (
    <section id={id} className="min-w-0 scroll-mt-24">
      <h2 className="rule font-display text-[40px] leading-[1.1] md:text-[52px]">{title}</h2>
      <div className="mt-6 space-y-4 text-xl leading-relaxed text-body">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

export function Chapters() {
  const { t } = useLanguage();

  return (
    <Reveal className="mx-auto grid max-w-[1280px] gap-14 px-6 py-26 md:px-10 lg:grid-cols-2 lg:gap-24">
      <Chapter id="room" title={t.sala.title} paragraphs={t.sala.paragraphs} />
      <Chapter id="kitchen" title={t.cucina.title} paragraphs={t.cucina.paragraphs} />
    </Reveal>
  );
}
