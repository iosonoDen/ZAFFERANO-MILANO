"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SplitTitle } from "@/components/SplitTitle";
import { useLanguage } from "@/components/Language";
import { cn } from "@/lib/cn";
import { menu } from "@/lib/menu";

export function Menu() {
  const { t, lang } = useLanguage();
  const [activeId, setActiveId] = useState(menu.courses[0]?.id ?? "antipasti");
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const active = menu.courses.find((course) => course.id === activeId) ?? menu.courses[0];

  async function downloadMenu() {
    setDownloading(true);
    setError("");

    try {
      const response = await fetch("/api/menu");
      if (!response.ok) throw new Error("pdf");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Menu_Zafferano_Milano.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setError(t.downloadError);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <section id="menu" className="scroll-mt-28 px-6 py-24 md:py-32">
      <SplitTitle text={t.menuTitle} className="text-center font-display text-5xl font-normal text-gold md:text-6xl" />
      <Reveal>
        <p className="mx-auto mt-10 max-w-xl text-center font-serif text-[17px] leading-8 text-gold">{t.menuLead}</p>
      </Reveal>

      <div className="mx-auto mt-14 flex max-w-xl justify-center gap-2" role="tablist" aria-label={t.menuTitle}>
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
                "px-2 py-3 text-[11px] tracking-[0.18em] uppercase transition-colors duration-200",
                selected ? "text-gold underline decoration-1 underline-offset-8" : "text-gold/55 hover:text-gold",
              )}
              onClick={() => setActiveId(course.id)}
            >
              {course.label}
            </button>
          );
        })}
      </div>

      <Reveal
        className="mx-auto mt-8 min-h-64 max-w-xl"
      >
      <div
        role="tabpanel"
        id={`panel-${active?.id}`}
        aria-labelledby={`tab-${active?.id}`}
      >
        <ul>
          {active?.dishes.map((dish) => (
            <li key={dish.name} className="border-b border-gold/20 py-6">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-serif text-xl text-gold">
                  {dish.name}
                  {dish.signature && (
                    <span className="ml-3 text-[10px] tracking-[0.22em] uppercase">{lang === "it" ? "Firma" : "Signature"}</span>
                  )}
                </h3>
                <span className="shrink-0 font-serif text-lg tabular-nums">{dish.price}</span>
              </div>
              <p className="mt-2 font-serif text-base leading-7 text-gold/80">{dish.description}</p>
            </li>
          ))}
        </ul>
      </div>
      </Reveal>

      <div className="mt-14 text-center">
        <button
          type="button"
          onClick={downloadMenu}
          disabled={downloading}
          className="px-4 py-3 text-[12px] tracking-[0.2em] text-gold uppercase underline decoration-gold/60 underline-offset-8 transition-colors duration-200 hover:text-gold-soft disabled:cursor-wait disabled:opacity-60"
        >
          {downloading ? t.downloading : t.download}
        </button>
        <p className="mt-4 min-h-5 text-sm text-gold-soft" role="status">
          {error}
        </p>
      </div>
    </section>
  );
}
