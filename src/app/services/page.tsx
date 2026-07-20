import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import CtaBanner from "@/components/CtaBanner";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Engineering Designs, Procurement Services, Inspection Maintenance & Repair, and Wellhead Maintenance Services from Pearse Energy.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Full-lifecycle Oil & Gas service solutions"
        description="From concept engineering through procurement, maintenance, and repair, Pearse Energy supports operators at every stage of the asset lifecycle."
      />

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Need a Service?"
        title="Let's Discuss Your Project"
        description="Whether it's engineering, procurement, inspection, or wellhead maintenance, our team is ready to help. Get in touch for a tailored proposal."
        buttonLabel="Request a Quote"
        buttonHref="/contact"
        image="/images/hero-5.jpg"
      />
    </>
  );
}
