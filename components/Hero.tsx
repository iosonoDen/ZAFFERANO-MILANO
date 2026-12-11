"use client";

import Image from "next/image";
import { LinkButton } from "@/components/Buttons";
import { useLanguage } from "@/components/Language";
import { site } from "@/lib/site";

export function Hero() {
  const { t } = useLanguage();

  return (
    <>
      <section id="top" className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-12 px-5 pt-12 pb-16 md:gap-14 md:px-10 md:pt-16">
        <div className="min-w-0 flex-[1_1_420px]">
          <p className="font-sans text-[13px] tracking-[0.08em] text-gold uppercase">{t.hero.eyebrow}</p>
          <h1 className="mt-5 text-[44px] leading-[1.04] font-medium md:text-[68px]">{t.hero.title}</h1>
          <p className="mt-7 max-w-[34ch] text-xl leading-normal text-body md:text-[22px]">{t.hero.lead}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <LinkButton href="#prenota">{t.book}</LinkButton>
            <LinkButton href={site.phoneHref} variant="outline">
              {t.call} {site.phoneDisplay}
            </LinkButton>
          </div>
        </div>
        <figure className="min-w-0 flex-[1_1_480px]">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/dish.jpg"
              alt={t.hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 font-sans text-xs text-muted">{t.hero.caption}</figcaption>
        </figure>
      </section>

      <section aria-label={t.contacts.hoursTitle} className="border-y border-line">
        <dl className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-5 py-7 font-sans text-sm leading-normal md:grid-cols-4 md:px-10">
          {t.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-muted">{fact.label}</dt>
              <dd className="text-ivory">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
