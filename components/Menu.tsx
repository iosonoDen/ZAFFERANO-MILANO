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
    <section id="menu" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-26 md:px-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
      <div className="min-w-0">
        <h2 className="rule font-display text-[40px] leading-[1.1] md:text-[52px]">{t.menu.title}</h2>
        <p className="mt-6 max-w-[32ch] text-xl leading-relaxed text-body">{t.menu.lead}</p>
        <p className="mt-4 font-sans text-sm text-muted">{t.menu.note}</p>
        <a
          href="/api/menu"
          download
          className="mt-5 inline-block py-2 font-sans text-[15px] text-brass-text underline decoration-brass/50 underline-offset-[5px] transition-colors duration-200 hover:text-ivory"
        >
          {t.menu.download}
        </a>
      </div>

      <Reveal className="min-w-0 border border-line bg-panel px-6 pt-6 pb-2 md:px-12 md:pt-8 md:pb-4">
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
                  "-mb-px min-h-11 border-b-2 py-2 font-sans text-[15px] transition-colors duration-200",
                  selected ? "border-brass text-ivory" : "border-transparent text-muted hover:text-ivory",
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
          className="divide-y divide-line"
        >
          {active?.dishes.map((dish) => (
            <li key={dish.name} className="py-5">
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-[22px] font-normal">{dish.name}</h3>
                <span className="dish-leader" aria-hidden="true" />
                <span className="shrink-0 text-[22px] tabular-nums">{dish.price}</span>
              </div>
              <p className="mt-1 text-lg leading-snug text-muted">
                {lang === "it" ? dish.description : dish.descriptionEn}
              </p>
              {dish.signature && (
                <p className="mt-2 font-sans text-[13px] text-brass-text">{t.menu.signature}</p>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
      </div>
    </section>
  );
}
