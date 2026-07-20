import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import Stats from "@/components/Stats";
import WhyChooseUsBanner from "@/components/WhyChooseUsBanner";
import WhatWeDo from "@/components/WhatWeDo";
import PartnersMarquee from "@/components/PartnersMarquee";
import NewsSection from "@/components/NewsSection";
import CtaBanner from "@/components/CtaBanner";

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-ink-600">
              About Us
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
              Our <span className="text-brand-500">Vision</span>: to provide
              full and specific solutions for every client we serve
            </h2>
            <p className="mt-4 leading-7 text-ink-950/60">
              Pearse Energy is a major service provider in the Oil &amp; Gas,
              Petrochemical and Chemical Industry. We specialize in
              Engineering, Procurement, Inspection, and Maintenance &mdash;
              with operations spanning West Africa, North America, and South
              America.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block bg-brand-500 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-brand-600"
            >
              Learn More
            </Link>
          </div>
          <div className="relative h-80 overflow-hidden rounded-2xl shadow-lg sm:h-[26rem]">
            <Image
              src="/images/service-wellhead.jpg"
              alt="Pearse Energy field technician servicing a wellhead"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <WhatWeDo />

      <WhyChooseUsBanner />

      <PartnersMarquee />

      <section className="bg-ink-900 py-14 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <Stats />
        </div>
      </section>

      <NewsSection />

      <CtaBanner
        eyebrow="Get Started"
        title="Ready to Start Your Next Project?"
        description="Tell us about your engineering, procurement, or maintenance needs and our team will get back to you with a tailored proposal."
        buttonLabel="Talk to Our Team"
        buttonHref="/contact"
        image="/images/offshore.jpg"
      />
    </>
  );
}
