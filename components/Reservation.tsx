"use client";

import { type FormEvent, useState } from "react";
import { buttonStyles, LinkButton } from "@/components/Buttons";
import { useLanguage } from "@/components/Language";
import { openMail } from "@/lib/mail";
import { site } from "@/lib/site";

const dinnerTimes = ["19:30", "20:00", "20:30", "21:00", "21:30"];
const lunchTimes = ["12:30", "13:00", "13:30"];
const maxGuests = 8;

export function Reservation() {
  const { t } = useLanguage();
  const f = t.reserve.fields;
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = [
      `${f.name}: ${data.get("name")}`,
      `${f.email}: ${data.get("email")}`,
      `${f.date}: ${data.get("date")}`,
      `${f.time}: ${data.get("time")}`,
      `${f.guests}: ${data.get("guests")}`,
      `${f.notes}: ${data.get("notes") || "—"}`,
    ].join("\n");

    openMail(t.reserve.mailSubject, body);
    setSent(true);
    form.reset();
  }

  return (
    <section id="book" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1280px] gap-14 px-6 py-26 md:px-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div className="min-w-0">
          <h2 className="rule font-display text-[40px] leading-[1.1] md:text-[52px]">{t.reserve.title}</h2>
          <p className="mt-6 max-w-[36ch] text-xl leading-relaxed text-body">{t.reserve.lead}</p>
          <LinkButton href={site.phoneHref} variant="outline" className="mt-8">
            {t.call} {site.phoneDisplay}
          </LinkButton>
        </div>

        <form onSubmit={handleSubmit} className="min-w-0 font-sans">
          <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            <label className="block text-sm text-muted">
              {f.name}
              <input className="field font-serif" name="name" autoComplete="name" required />
            </label>
            <label className="block text-sm text-muted">
              {f.email}
              <input className="field font-serif" type="email" name="email" autoComplete="email" required />
            </label>
            <label className="block text-sm text-muted">
              {f.date}
              <input className="field font-serif" type="date" name="date" required />
            </label>
            <label className="block text-sm text-muted">
              {f.time}
              <select className="field font-serif" name="time" defaultValue="20:00" required>
                <optgroup label={f.dinner}>
                  {dinnerTimes.map((time) => (
                    <option key={time}>{time}</option>
                  ))}
                </optgroup>
                <optgroup label={f.lunch}>
                  {lunchTimes.map((time) => (
                    <option key={time}>{time}</option>
                  ))}
                </optgroup>
              </select>
            </label>
            <label className="block text-sm text-muted">
              {f.guests}
              <select className="field font-serif" name="guests" defaultValue="2" required>
                {Array.from({ length: maxGuests }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-muted sm:col-span-2">
              {f.notes}
              <textarea className="field resize-none font-serif" name="notes" rows={3} placeholder={f.notesPlaceholder} />
            </label>
          </div>
          <button type="submit" className={`${buttonStyles.solid} mt-10`}>
            {f.submit}
          </button>
          <p className="mt-4 min-h-5 text-sm text-brass-text" role="status">
            {sent ? t.reserve.sent : ""}
          </p>
        </form>
      </div>
    </section>
  );
}
