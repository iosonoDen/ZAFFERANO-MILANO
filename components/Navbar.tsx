"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/Language";
import { cn } from "@/lib/cn";

const sectionIds = ["sala", "cucina", "menu", "cantina", "privata", "prenota", "contatti"];

export function Navbar() {
  const { t, toggle } = useLanguage();
  const [fixed, setFixed] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduce) return;

    let timer = 0;
    let markScroll: (() => void) | null = null;

    const begin = () => {
      let userScrolled = false;
      markScroll = () => {
        if (window.scrollY > 12) userScrolled = true;
      };
      window.addEventListener("scroll", markScroll, { passive: true });
      timer = window.setTimeout(() => {
        if (userScrolled) return;
        const intro = document.getElementById("intro");
        if (!intro) return;
        window.scrollTo({ top: intro.offsetTop - 80, behavior: "smooth" });
      }, 7000);
    };

    window.addEventListener("constellation-entered", begin);
    return () => {
      window.removeEventListener("constellation-entered", begin);
      window.clearTimeout(timer);
      if (markScroll) window.removeEventListener("scroll", markScroll);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setFixed(window.scrollY > 40);

      const mark = window.scrollY + 150;
      let next = "";
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;
        const top = section.offsetTop;
        if (mark >= top && mark < top + section.offsetHeight) next = id;
      }
      setCurrent(next);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToSection(id: string) {
    const section = document.getElementById(id);
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: section.offsetTop - 100,
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 z-50 border-b border-transparent bg-ink transition-[top,bottom,border-color] duration-700 ease-out",
        fixed ? "top-0 bottom-auto border-gold" : "top-auto bottom-0",
      )}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center gap-1 px-4 py-5 md:px-8" aria-label="Sezioni">
        <div className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto md:justify-center">
          {t.nav.map((link) => {
            const id = link.href.replace("#", "");
            const active = fixed && current === id;
            const dimmed = fixed && current !== id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(id);
                }}
                className={cn(
                  "shrink-0 py-2 text-[11px] tracking-[0.22em] uppercase transition-colors duration-500",
                  dimmed ? "text-gold/50 hover:text-gold" : "text-gold",
                )}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        <button
          type="button"
          onClick={toggle}
          className="shrink-0 px-2 py-2 text-[11px] tracking-[0.22em] text-gold uppercase transition-colors duration-500 hover:text-gold-soft"
          aria-label={t.langSwitch === "Eng" ? "Switch to English" : "Passa all'italiano"}
        >
          {t.langSwitch}
        </button>
      </nav>
    </header>
  );
}
