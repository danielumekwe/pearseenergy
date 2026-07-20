import Image from "next/image";
import Link from "next/link";
import { offices, whyChooseUs } from "@/lib/data";

const commitments = [
  "Certified & Experienced Technicians",
  "Licensed, Insured & ISO 9001:2015 Compliant",
  "Committed to Ontime, Dependable Delivery",
];

const headOffice = offices[0];

export default function WhyChooseUsBanner() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/facility.jpg"
            alt="Pearse Energy facility"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink-950/70" />
        </div>

        <div className="relative mx-auto max-w-3xl px-6 pt-24 pb-40 text-center sm:pb-56">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-400">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl">
            Your Reliable Partner in Energy
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 bg-brand-500" />
          <p className="mx-auto mt-6 max-w-xl text-white/70">
            We deliver consistent service excellence, dependable project
            delivery, and responsive client support &mdash; making Pearse
            Energy your trusted partner in Oil &amp; Gas services.
          </p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-32 max-w-5xl px-6 pb-24 sm:-mt-48">
        <div className="grid overflow-hidden rounded-2xl shadow-2xl sm:grid-cols-2">
          <div className="bg-brand-600 p-10 text-white">
            <h3 className="text-xl font-bold uppercase tracking-wide">
              Committed to Your Success
            </h3>
            <p className="mt-4 text-sm leading-6 text-white/85">
              We&apos;re committed to your success through dependable
              service, technical expertise, and a customer-friendly approach
              built on integrity.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {commitments.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-0.5">&rsaquo;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-block bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-brand-600 transition-colors hover:bg-white/90"
            >
              Contact Us
            </Link>

            <div className="mt-8 space-y-2 border-t border-white/20 pt-6 text-sm text-white/85">
              <p>{headOffice.address}</p>
              <a href={`tel:${headOffice.phoneHref}`} className="block hover:text-white">
                {headOffice.phone}
              </a>
            </div>
          </div>

          <div className="bg-white p-10 text-ink-950">
            <h3 className="text-xl font-bold uppercase tracking-wide">
              Our Proven Strengths
            </h3>
            <p className="mt-4 text-sm leading-6 text-ink-950/60">
              Pearse Energy&apos;s operational excellence is driven by
              certified technicians, modern equipment, and a commitment to
              world-class industry standards.
            </p>

            <div className="mt-8 space-y-5">
              {whyChooseUs.map((item) => (
                <div key={item.title}>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-ink-950">
                    <span>{item.title}</span>
                    <span className="text-brand-600">100%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-ink-800/10">
                    <div className="h-1.5 w-full rounded-full bg-brand-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
