"use client";

import Image from "next/image";
import { LinkButton } from "@/components/Buttons";
import { useLanguage } from "@/components/Language";
import { site } from "@/lib/site";

export function Hero() {
  const { t } = useLanguage();

  return (
    <>
      <section
        id="top"
        className="mx-auto grid max-w-[1280px] gap-10 px-6 pt-14 pb-16 md:px-10 lg:grid-cols-[5fr_6fr] lg:items-center lg:gap-18 lg:pt-18 lg:pb-22"
      >
        <div className="min-w-0">
          <p className="font-sans text-sm text-brass-text">{t.hero.eyebrow}</p>
          <h1 className="mt-6 font-display text-[46px] leading-[1.06] tracking-[-0.015em] text-balance md:text-[76px]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-[34ch] text-[21px] leading-normal text-body">{t.hero.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LinkButton href="#book">{t.book}</LinkButton>
            <LinkButton href={site.phoneHref} variant="outline">
              {t.call} {site.phoneDisplay}
            </LinkButton>
          </div>
        </div>
        <figure className="min-w-0">
          <div className="relative aspect-[4/5] overflow-hidden border border-line">
            <Image
              src="/images/hero-dish.jpg"
              alt={t.hero.imageAlt}
              fill
              priority
              quality={85}
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, calc(100vw - 48px)"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 font-sans text-[13px] text-muted">{t.hero.caption}</figcaption>
        </figure>
      </section>

      <section aria-label={t.contacts.hoursTitle} className="border-y border-line bg-panel">
        <dl className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-6 gap-y-5 px-6 py-7 text-sm leading-normal md:grid-cols-4 md:px-10">
          {t.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-sans text-muted">{fact.label}</dt>
              <dd className="mt-0.5 font-display text-xl text-ivory">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
