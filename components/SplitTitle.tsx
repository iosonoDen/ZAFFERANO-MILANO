"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function SplitTitle({
  text,
  className,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  as?: "h2" | "h3";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setOn(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [text]);

  return (
    <Tag ref={ref} aria-label={text} className={cn("split-title", className)}>
      <span aria-hidden="true">
        {Array.from(text).map((character, index) => (
          <span
            key={`${text}-${index}`}
            className={on ? "vis" : undefined}
            style={{ transitionDelay: on ? `${index * 50}ms` : undefined }}
          >
            {character === " " ? "\u00A0" : character}
          </span>
        ))}
      </span>
    </Tag>
  );
}
