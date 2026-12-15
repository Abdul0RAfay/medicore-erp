"use client";

import { useState } from "react";

import { testimonials } from "@/components/marketing/content";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];
  const count = testimonials.length;

  function go(next: number) {
    setIndex((next + count) % count);
  }

  return (
    <div>
      <figure aria-live="polite">
        <blockquote className="font-display text-3xl leading-snug text-balance text-paper md:text-4xl">
          “{item.quote}”
        </blockquote>
        <figcaption className="mt-6 text-sm text-paper/75">
          <span className="text-paper">{item.name}</span>
          {" · "}
          {item.role}
        </figcaption>
      </figure>
      <div className="mt-8 flex items-center gap-4">
        <button
          type="button"
          className="border border-paper/30 px-3 py-2 text-sm text-paper hover:bg-paper/10"
          onClick={() => go(index - 1)}
        >
          Previous
        </button>
        <button
          type="button"
          className="border border-paper/30 px-3 py-2 text-sm text-paper hover:bg-paper/10"
          onClick={() => go(index + 1)}
        >
          Next
        </button>
        <p className="text-xs tracking-[0.14em] text-paper/60 uppercase">
          {index + 1} / {count}
        </p>
      </div>
    </div>
  );
}
