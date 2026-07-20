import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { news } from "@/lib/data";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Latest news and project announcements from Pearse Energy, an Oil and Gas service company.",
};

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Media"
        title="Our Latest Projects"
        description="News and announcements from across our engineering, procurement, and maintenance projects."
      />

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="space-y-8">
            {news.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col gap-6 rounded-2xl border border-ink-900/10 bg-white p-8 shadow-sm sm:flex-row"
              >
                <div className="relative h-56 w-full shrink-0 overflow-hidden rounded-xl sm:h-40 sm:w-56">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <time className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                    {new Date(item.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <h2 className="mt-3 text-xl font-semibold text-ink-950">
                    {item.title}
                  </h2>
                  <p className="mt-3 leading-7 text-ink-950/60">
                    {item.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Stay Connected"
        title="Have a Story to Share With Us?"
        description="If you're a partner or client with a project update, we'd love to hear from you and feature it in our newsroom."
        buttonLabel="Get in Touch"
        buttonHref="/contact"
        image="/images/workers.jpeg"
      />
    </>
  );
}
