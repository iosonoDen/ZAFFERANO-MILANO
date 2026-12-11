"use client";

import { useLanguage } from "@/components/Language";

export function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#contenuto"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:bg-gold focus:px-4 focus:py-2 focus:font-sans focus:text-ink"
    >
      {t.skipLink}
    </a>
  );
}
