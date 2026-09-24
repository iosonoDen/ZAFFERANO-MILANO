"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Chapters, LaterChapters } from "@/components/Chapters";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { useLanguage } from "@/components/Language";
import { Menu } from "@/components/Menu";
import { Navbar } from "@/components/Navbar";
import { Reservation } from "@/components/Reservation";

const IntroConstellation = dynamic(
  () => import("@/components/3d/IntroConstellation").then((mod) => mod.IntroConstellation),
  { ssr: false },
);

export default function HomePage() {
  const { lang } = useLanguage();
  const [collapsing, setCollapsing] = useState(false);
  const [entered, setEntered] = useState(false);
  const [introMounted, setIntroMounted] = useState(true);

  const started = useRef(false);
  const enter = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setCollapsing(true);
    window.setTimeout(() => setEntered(true), 1800);
  }, []);

  useEffect(() => {
    if (entered) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      enter();
    };
    const onTouch = (event: TouchEvent) => {
      event.preventDefault();
      enter();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouch, { passive: false });
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [entered, enter]);

  useEffect(() => {
    if (!entered) return;
    window.dispatchEvent(new Event("constellation-entered"));
  }, [entered]);

  return (
    <>
      <motion.div
        className={entered ? "pointer-events-auto" : "pointer-events-none"}
        initial={false}
        animate={{ opacity: entered ? 1 : 0 }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <Navbar />
        <main id="contenuto">
          <Hero />
          <Chapters />
          <Menu />
          <LaterChapters />
          <Reservation />
        </main>
        <Footer />
      </motion.div>

      {introMounted && (
        <motion.div
          className="fixed inset-0 z-[70] bg-black"
          initial={false}
          animate={{ opacity: entered ? 0 : 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => {
            if (entered) setIntroMounted(false);
          }}
          style={{ pointerEvents: entered ? "none" : "auto" }}
        >
          <IntroConstellation collapsing={collapsing} onComplete={() => setEntered(true)} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-5 bg-gradient-to-t from-black via-black/85 to-transparent px-6 pt-28 pb-14">
            {!collapsing && (
              <>
                <button
                  type="button"
                  onClick={enter}
                  className="pointer-events-auto px-3 py-3 text-[12px] tracking-[0.28em] text-gold uppercase underline decoration-gold/60 underline-offset-8 transition-colors duration-500 hover:text-gold-soft"
                >
                  {lang === "it" ? "Entra nell'Esperienza" : "Enter the experience"}
                </button>
                <p className="text-[11px] tracking-[0.22em] text-gold/70 uppercase">
                  {lang === "it" ? "Oppure scorri" : "Or scroll"}
                </p>
              </>
            )}
          </div>
        </motion.div>
      )}
    </>
  );
}
