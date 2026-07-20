"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides } from "@/lib/data";

const AUTOPLAY_MS = 6000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((i: number) => {
    setIndex((i + heroSlides.length) % heroSlides.length);
  }, []);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <section
      className="relative isolate overflow-hidden bg-ink-950 text-white"
      onMouseEnter={() => timerRef.current && clearInterval(timerRef.current)}
      onMouseLeave={() => {
        timerRef.current = setInterval(() => {
          setIndex((i) => (i + 1) % heroSlides.length);
        }, AUTOPLAY_MS);
      }}
    >
      <div className="absolute inset-0">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={i === 0}
              className="object-cover"
            />
          </div>
        ))}

        {/* Uniform wash so the photo colors stay visible, plus a stronger left-side
            fade so the headline stays legible over busy imagery. */}
        <div className="absolute inset-0 bg-ink-950/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/35 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.image}
            className={`transition-opacity duration-700 ${
              i === index ? "opacity-100" : "pointer-events-none absolute inset-0 opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              {slide.eyebrow}
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              {slide.description}
            </p>
          </div>
        ))}

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="bg-brand-500 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-600"
          >
            Request a Quote
          </Link>
          <Link
            href="/services"
            className="border border-white/40 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-brand-400 hover:text-brand-400"
          >
            Our Services
          </Link>
        </div>

        <div className="mt-14 flex items-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-400 hover:text-brand-400"
          >
            &#8592;
          </button>

          <div className="flex items-center gap-2">
            {heroSlides.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-8 bg-brand-500" : "w-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-400 hover:text-brand-400"
          >
            &#8594;
          </button>
        </div>
      </div>
    </section>
  );
}
