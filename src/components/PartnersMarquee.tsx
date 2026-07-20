import Image from "next/image";
import { partners } from "@/lib/data";

export default function PartnersMarquee() {
  return (
    <section className="border-y border-ink-800/10 bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-2xl font-bold uppercase tracking-wide text-ink-950 sm:text-3xl">
          Fueling Growth Through Strategic Partnerships
        </h2>
        <div className="mt-4 h-px w-full bg-brand-500/40" />
        <p className="mt-6 max-w-2xl leading-7 text-ink-950/60">
          At Pearse Energy, we recognize the power of collaboration in
          driving success. Through strategic partnerships, we enhance our
          capabilities and extend our reach.
        </p>
      </div>

      <div className="relative mt-14 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

        <div className="animate-marquee flex w-max items-center gap-20">
          {[...partners, ...partners].map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="relative h-16 w-40 shrink-0 grayscale transition-all duration-300 hover:grayscale-0"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
