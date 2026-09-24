"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SplitTitle } from "@/components/SplitTitle";
import { useLanguage } from "@/components/Language";
import { openMail } from "@/lib/mail";
import { site } from "@/lib/site";

export function Reservation() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = [
      `${t.fields.name}: ${data.get("nome")}`,
      `${t.fields.email}: ${data.get("email")}`,
      `${t.fields.date}: ${data.get("data")}`,
      `${t.fields.time}: ${data.get("ora")}`,
      `${t.fields.guests}: ${data.get("ospiti")}`,
      `${t.fields.notes}: ${data.get("note") || "—"}`,
    ].join("\n");

    openMail(t.mailSubject, body);
    setSent(true);
    form.reset();
  }

  return (
    <section id="prenota" className="scroll-mt-28 px-6 py-24 md:py-32">
      <SplitTitle text={t.reserveTitle} className="text-center font-display text-5xl font-normal text-gold md:text-6xl" />
      <Reveal>
        <p className="mx-auto mt-10 max-w-xl text-center font-serif text-[17px] leading-8">{t.reserveLead}</p>
      </Reveal>
      <Reveal>
      <form onSubmit={onSubmit} className="mx-auto mt-14 max-w-xl">
        <div className="grid gap-x-10 sm:grid-cols-2">
          <label className="block text-sm">
            {t.fields.name}
            <input className="field font-serif" name="nome" autoComplete="name" required />
          </label>
          <label className="block text-sm">
            {t.fields.email}
            <input className="field font-serif" type="email" name="email" autoComplete="email" required />
          </label>
          <label className="block text-sm">
            {t.fields.date}
            <input className="field font-serif" type="date" name="data" required />
          </label>
          <label className="block text-sm">
            {t.fields.time}
            <select className="field font-serif" name="ora" defaultValue="20:00" required>
              <optgroup label={t.fields.dinner}>
                <option>19:30</option>
                <option>20:00</option>
                <option>20:30</option>
                <option>21:00</option>
                <option>21:30</option>
              </optgroup>
              <optgroup label={t.fields.lunch}>
                <option>12:30</option>
                <option>13:00</option>
                <option>13:30</option>
              </optgroup>
            </select>
          </label>
        </div>
        <label className="mt-2 block text-sm">
          {t.fields.guests}
          <select className="field font-serif" name="ospiti" defaultValue="2" required>
            {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </label>
        <label className="mt-2 block text-sm">
          {t.fields.notes}
          <textarea className="field resize-none font-serif" name="note" rows={3} placeholder={t.fields.notesPlaceholder} />
        </label>
        <button
          type="submit"
          className="mt-10 px-2 py-3 text-[12px] tracking-[0.2em] uppercase underline decoration-gold/60 underline-offset-8 transition-colors duration-200 hover:text-gold-soft"
        >
          {t.fields.submit}
        </button>
        <p className="mt-4 min-h-5 text-sm text-gold-soft" role="status">
          {sent ? t.fields.sent : ""}
        </p>
        <p className="mt-8 font-serif text-base">
          <a href={`mailto:${site.email}`} className="underline decoration-gold/40 underline-offset-4 hover:text-gold-soft">
            {site.email}
          </a>
        </p>
      </form>
      </Reveal>
    </section>
  );
}
