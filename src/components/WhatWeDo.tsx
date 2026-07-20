import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/data";

export default function WhatWeDo() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-4xl font-bold tracking-tight text-ink-950">
          What We Do
        </h2>

        <div className="mt-16 space-y-20">
          {services.map((service, i) => {
            const imageOnRight = i % 2 === 0;

            return (
              <div
                key={service.slug}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal
                  direction={imageOnRight ? "left" : "right"}
                  className={imageOnRight ? "lg:order-1" : "lg:order-2"}
                >
                  <p className="text-sm font-bold uppercase tracking-widest text-ink-950">
                    {service.name}
                  </p>
                  <span className="mt-3 block h-0.5 w-16 bg-brand-500" />
                  <p className="mt-6 leading-7 text-ink-950/60">
                    {service.description[0]}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-8 inline-block bg-brand-500 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-600"
                  >
                    Learn More
                  </Link>
                </Reveal>

                <Reveal
                  direction={imageOnRight ? "right" : "left"}
                  className={imageOnRight ? "lg:order-2" : "lg:order-1"}
                >
                  <div className="relative h-72 overflow-hidden rounded-2xl shadow-lg sm:h-96">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
