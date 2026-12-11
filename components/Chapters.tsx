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
    <section id={id} className="min-w-0 scroll-mt-28 flex-[1_1_380px]">
      <h2 className="text-4xl font-medium md:text-5xl">{title}</h2>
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
    <Reveal className="mx-auto flex max-w-[1280px] flex-wrap gap-14 px-5 pt-24 md:gap-20 md:px-10">
      <Chapter id="room" title={t.sala.title} paragraphs={t.sala.paragraphs} />
      <Chapter id="kitchen" title={t.cucina.title} paragraphs={t.cucina.paragraphs} />
    </Reveal>
  );
}
