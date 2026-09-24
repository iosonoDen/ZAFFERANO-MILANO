"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/Language";
import { cn } from "@/lib/cn";

const slides = [
  { src: "/images/background.jpg", alt: "Sala di Zafferano Milano" },
  { src: "/images/dish.jpg", alt: "Tagliolino al tartufo nero" },
];

export function Hero() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [opened, setOpened] = useState(false);
  const timer = useRef<number | null>(null);
  const startTimer = useRef<number | null>(null);
  const activeRef = useRef(0);

  function go(step: 1 | -1) {
    const current = activeRef.current;
    const next = (current + step + slides.length) % slides.length;
    setDirection(step === 1 ? "next" : "prev");
    setLeaving(current);
    activeRef.current = next;
    setActive(next);
    window.setTimeout(() => setLeaving((value) => (value === current ? null : value)), 1400);
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpened(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    startTimer.current = window.setTimeout(() => {
      timer.current = window.setInterval(() => go(1), 5000);
    }, 3000);

    return () => {
      if (startTimer.current) window.clearTimeout(startTimer.current);
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  function stopAutoplay() {
    if (startTimer.current) window.clearTimeout(startTimer.current);
    if (timer.current) window.clearInterval(timer.current);
  }

  const nextLabel = lang === "it" ? "Immagine successiva" : "Next image";
  const prevLabel = lang === "it" ? "Immagine precedente" : "Previous image";

  return (
    <section id="top" className="flex min-h-[100svh] flex-col bg-ink">
      <h1 className="sr-only">Zafferano Milano</h1>
      <Reveal className="flex justify-center px-6 pt-8">
        <Image
          src="/images/logo.png"
          alt="Zafferano Milano, ristorante"
          width={900}
          height={520}
          priority
          className="h-auto w-48 md:w-60"
        />
      </Reveal>
      <div className="relative mx-3 mt-6 min-h-[68svh] flex-1 md:mx-8">
        <div className="hero-stage" aria-hidden={false}>
          {slides.map((slide, index) => {
            const isActive = opened && index === active;
            const isLeaving = leaving === index;
            return (
              <div
                key={slide.src}
                className={cn(
                  "masked-slide",
                  isActive && "attivo",
                  isActive && direction === "prev" && "attivoprev",
                  isLeaving && "remove",
                  isLeaving && direction === "prev" && "removeprev",
                )}
              >
                <div className="img-pan">
                  <Image src={slide.src} alt={slide.alt} fill priority={index === 0} sizes="100vw" className="object-cover" />
                </div>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          aria-label={prevLabel}
          className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-w-resize"
          onClick={() => {
            stopAutoplay();
            go(-1);
          }}
        />
        <button
          type="button"
          aria-label={nextLabel}
          className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-e-resize"
          onClick={() => {
            stopAutoplay();
            go(1);
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-black via-black/70 to-transparent" />
        <p className="pointer-events-none absolute inset-x-0 bottom-20 z-10 text-center font-serif text-sm tracking-[0.18em] text-gold md:text-base">
          {t.address}
        </p>
      </div>
    </section>
  );
}
