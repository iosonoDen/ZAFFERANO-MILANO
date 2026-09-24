"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const notes = [
  { label: "Materia", value: "Pistilli di zafferano" },
  { label: "Riso", value: "Carnaroli, tostatura lenta" },
  { label: "Sala", value: "Servizio raccolto" },
];

export function Cucina() {
  return (
    <section id="cucina" className="scroll-mt-28 px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="text-[11px] tracking-[0.36em] text-gold uppercase">La Nostra Cucina</p>
          <h2 className="mt-6 font-serif text-5xl leading-[1.02] font-light md:text-6xl">
            Pochi ingredienti.
            <span className="mt-2 block italic text-gold-soft">Uno zafferano vero.</span>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed font-light text-mist md:text-[1.05rem]">
            <p>
              La cucina di Zafferano Milano nasce da una strada precisa, Via Monte Napoleone, e da un
              ingrediente che non ammette approssimazioni. Lo zafferano entra nel risotto, nella maionese,
              nel dolce: sempre in pistilli.
            </p>
            <p>
              Non cerchiamo la sorpresa a ogni portata. Cerchiamo il punto in cui il risotto diventa lucido,
              il vitello resta croccante, il tartufo non copre il burro.
            </p>
          </div>
        </Reveal>

        <Reveal className="relative lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/dish.jpg"
              alt="Tagliolino al tartufo nero con foglia d'oro"
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-[50%_45%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10" />
            <p className="absolute top-5 left-5 text-[10px] tracking-[0.36em] text-ivory/80 uppercase">
              01 — Il piatto
            </p>
          </div>
          <div className="glass absolute right-4 bottom-4 left-4 rounded-2xl px-5 py-4 md:right-6 md:bottom-6 md:left-auto md:w-64">
            <p className="text-[10px] tracking-[0.3em] text-gold uppercase">In sala</p>
            <p className="mt-2 font-serif text-2xl leading-tight font-light">Tagliolino, tartufo nero, oro</p>
          </div>
        </Reveal>
      </div>

      <dl className="mx-auto mt-16 grid max-w-6xl border-t border-white/10 sm:mt-24 sm:grid-cols-3">
        {notes.map((note, index) => (
          <div
            key={note.label}
            className={`py-8 sm:px-8 ${index === 0 ? "sm:pl-0" : "border-t border-white/10 sm:border-t-0 sm:border-l"}`}
          >
            <dt className="text-[11px] tracking-[0.28em] text-gold uppercase">{note.label}</dt>
            <dd className="mt-3 font-serif text-3xl font-light">{note.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
