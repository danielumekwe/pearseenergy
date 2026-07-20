import Image from "next/image";
import Link from "next/link";
import { news } from "@/lib/data";

export default function NewsSection() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Latest News
          </p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-ink-950 sm:text-5xl">
            News &amp; Articles
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 bg-brand-500" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2">
          {news.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col gap-6 sm:flex-row sm:items-start"
            >
              <div className="relative h-56 w-full shrink-0 overflow-hidden rounded-xl sm:h-44 sm:w-56">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold leading-snug text-ink-950">
                  <Link href="/media" className="hover:text-brand-600">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-950/60">
                  {item.excerpt}
                </p>
                <Link
                  href="/media"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-600 hover:text-brand-500"
                >
                  Read More
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
