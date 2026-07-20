import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import CtaBanner from "@/components/CtaBanner";
import { offices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Pearse Energy's Nigeria and USA offices for engineering, procurement, and maintenance inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        description="Reach out to our Nigeria or USA office, or send us a message and our team will follow up shortly."
      />

      <section className="py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Our Offices
            </h2>
            <div className="mt-6 space-y-6">
              {offices.map((office) => (
                <div
                  key={office.country}
                  className="rounded-2xl border border-ink-900/10 bg-slate-50 p-6"
                >
                  <h3 className="text-lg font-semibold text-ink-950">
                    {office.country}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-950/60">
                    {office.address}
                  </p>
                  <a
                    href={`tel:${office.phoneHref}`}
                    className="mt-3 inline-block text-sm font-semibold text-brand-600"
                  >
                    {office.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              We Love to Hear From You
            </h2>
            <p className="mt-2 text-ink-950/60">
              Tell us about your project or inquiry and we&apos;ll be in
              touch as soon as possible.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Explore More"
        title="Discover What We Do"
        description="Take a closer look at our engineering, procurement, inspection, and wellhead maintenance capabilities."
        buttonLabel="View Services"
        buttonHref="/services"
        image="/images/hero-4.jpg"
      />
    </>
  );
}
