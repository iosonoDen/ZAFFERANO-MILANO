"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/Language";
import { cn } from "@/lib/cn";
import { menu } from "@/lib/menu";

export function Menu() {
  const { t, lang } = useLanguage();
  const [activeId, setActiveId] = useState(menu.courses[0]?.id ?? "antipasti");
  const active = menu.courses.find((course) => course.id === activeId) ?? menu.courses[0];

  return (
    <section id="menu" className="mx-auto flex max-w-[1280px] scroll-mt-28 flex-wrap gap-14 px-5 py-24 md:gap-16 md:px-10">
      <div className="min-w-0 flex-[1_1_300px]">
        <h2 className="text-5xl font-medium">{t.menu.title}</h2>
        <p className="mt-5 max-w-[30ch] text-xl leading-relaxed text-body">{t.menu.lead}</p>
        <p className="mt-4 font-sans text-sm text-muted">{t.menu.note}</p>
        <a
          href="/api/menu"
          download
          className="mt-7 inline-block py-2 font-sans text-sm text-gold underline decoration-gold/50 underline-offset-4 hover:text-gold-soft"
        >
          {t.menu.download}
        </a>
      </div>

      <Reveal className="min-w-0 flex-[2_1_560px]">
        <div className="flex flex-wrap gap-x-6 gap-y-1 border-b border-line" role="tablist" aria-label={t.menu.title}>
          {menu.courses.map((course) => {
            const selected = course.id === active?.id;
            return (
              <button
                key={course.id}
                type="button"
                role="tab"
                id={`tab-${course.id}`}
                aria-selected={selected}
                aria-controls={`panel-${course.id}`}
                className={cn(
                  "-mb-px min-h-11 border-b-2 py-2 font-sans text-sm transition-colors duration-200",
                  selected ? "border-gold text-gold" : "border-transparent text-muted hover:text-ivory",
                )}
                onClick={() => setActiveId(course.id)}
              >
                {lang === "it" ? course.label : course.labelEn}
              </button>
            );
          })}
        </div>

        <ul
          role="tabpanel"
          id={`panel-${active?.id}`}
          aria-labelledby={`tab-${active?.id}`}
          className="grid gap-x-12 sm:grid-cols-2"
        >
          {active?.dishes.map((dish) => (
            <li key={dish.name} className="border-b border-line py-5">
              <div className="flex items-baseline justify-between gap-4 text-2xl">
                <h3 className="font-normal">{dish.name}</h3>
                <span className="shrink-0 tabular-nums">{dish.price}</span>
              </div>
              <p className="mt-1 text-lg leading-snug text-muted">
                {lang === "it" ? dish.description : dish.descriptionEn}
              </p>
              {dish.signature && (
                <p className="mt-2 font-sans text-xs tracking-[0.06em] text-gold uppercase">{t.menu.signature}</p>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
