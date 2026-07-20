import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Stats from "@/components/Stats";
import WhyChooseUs from "@/components/WhyChooseUs";
import CtaBanner from "@/components/CtaBanner";
import {
  certifications,
  oemPartners,
  regulatoryRegistrations,
  services,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Pearse Energy is a major service provider in the Oil & Gas, Petrochemical and Chemical Industry, specializing in Engineering, Procurement, Inspection, and Maintenance.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="We provide full and specific solutions for every one of our customers."
        description="Our top priority is to provide extraordinary experiences to our clients and create innovative ways of becoming more efficient while reducing costs."
      />

      <section className="py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Who We Are
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-950">
              A major service provider across the energy value chain
            </h2>
            <p className="mt-4 leading-7 text-ink-950/60">
              Pearse Energy is an indigenous oil and gas servicing company
              founded in 2013, with over 15 years of experience in offshore
              services. We are a major service provider in the Oil &amp;
              Gas, Petrochemical and Chemical Industry, specializing in
              Engineering, Procurement, Inspection, and Maintenance &mdash;
              with operations spanning West Africa, North America, and South
              America.
            </p>
            <p className="mt-4 leading-7 text-ink-950/60">
              Our strategic goal is to provide innovative solutions that help
              reduce overall costs and increase efficiency, while excelling
              at client service.
            </p>
            <p className="mt-4 leading-7 text-ink-950/60">
              We are registered with Nigeria&apos;s Department of Petroleum
              Resources (DPR), NAPIMS, NIPEX, and NCDMB to carry out
              operations and services in the Nigerian Oil &amp; Gas industry,
              and are ISO 9001:2015 and API certified.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="rounded-full border border-ink-900/15 px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:border-brand-500 hover:text-brand-600"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="relative h-80 overflow-hidden rounded-2xl sm:h-96">
            <Image
              src="/images/workers.jpeg"
              alt="Pearse Energy field team"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-16 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <Stats />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                Certifications &amp; Registrations
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-950">
                Certified and compliant, every step of the way
              </h2>
              <div className="mt-6 space-y-5">
                {certifications.map((cert) => (
                  <div key={cert.name}>
                    <p className="text-sm font-semibold text-ink-950">
                      {cert.name}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-ink-950/60">
                      {cert.detail}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {regulatoryRegistrations.map((reg) => (
                  <span
                    key={reg.abbr}
                    title={reg.name}
                    className="rounded-full border border-ink-900/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink-700"
                  >
                    {reg.abbr}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                Global OEM Partnerships
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink-950">
                Trusted representation for leading manufacturers
              </h2>
              <div className="mt-6 space-y-5">
                {oemPartners.map((partner) => (
                  <div key={partner.name}>
                    <p className="text-sm font-semibold text-ink-950">
                      {partner.name}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-ink-950/60">
                      {partner.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
              Built on technology, compliance, and reliability
            </h2>
          </div>
          <div className="mt-12">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Us"
        title="Partner With Pearse Energy"
        description="From engineering design through procurement and maintenance, let's discuss how our team can support your next project."
        buttonLabel="Contact Us"
        buttonHref="/contact"
        image="/images/hero-3.jpeg"
      />
    </>
  );
}
