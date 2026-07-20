import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { services } from "@/lib/data";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.short,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero eyebrow="Services" title={service.name} description={service.short} />

      <section className="py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-96">
              <Image
                src={service.image}
                alt={service.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="mt-8 space-y-4 text-ink-950/70">
              {service.description.map((paragraph, i) => (
                <p key={i} className="leading-7">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-ink-900/10 bg-slate-50 p-8">
              <h2 className="text-lg font-semibold text-ink-950">
                Service Highlights
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-ink-950/70">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-2xl bg-ink-950 p-8 text-white">
              <h3 className="text-lg font-semibold">Need this service?</h3>
              <p className="mt-2 text-sm text-white/70">
                Tell us about your project and our team will get back to you
                with a tailored proposal.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
              >
                Request a Quote
              </Link>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-950">
                Other Services
              </h3>
              <ul className="mt-4 space-y-3">
                {otherServices.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/services/${other.slug}`}
                      className="block rounded-xl border border-ink-900/10 px-4 py-3 text-sm font-medium text-ink-950 transition-colors hover:border-brand-500 hover:text-brand-600"
                    >
                      {other.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner
        eyebrow="Get Started"
        title={`Ready to Discuss Your ${service.name} Needs?`}
        description="Tell us about your project and our team will get back to you with a tailored proposal."
        buttonLabel="Request a Quote"
        buttonHref="/contact"
        image={service.image}
      />
    </>
  );
}
