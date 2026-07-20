import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Reference Projects",
  description:
    "A selection of engineering, procurement, inspection, and maintenance projects Pearse Energy has delivered for operators including Brittania-U, BW Offshore, TotalEnergies, Chevron, Addax Petroleum, NNPC, and NPDC.",
};

function groupByClient(items: typeof projects) {
  const groups = new Map<string, typeof projects>();
  for (const item of items) {
    const existing = groups.get(item.client);
    if (existing) {
      existing.push(item);
    } else {
      groups.set(item.client, [item]);
    }
  }
  return Array.from(groups.entries());
}

export default function ProjectsPage() {
  const grouped = groupByClient(projects);

  return (
    <>
      <PageHero
        eyebrow="Reference Projects"
        title="A track record built across major operators"
        description="A selection of engineering, procurement, inspection, and maintenance projects delivered for operators across Nigeria's Oil & Gas industry."
      />

      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="space-y-14">
            {grouped.map(([client, clientProjects]) => (
              <div key={client}>
                <h2 className="text-xl font-bold text-ink-950">{client}</h2>
                <div className="mt-2 h-0.5 w-16 bg-brand-500" />
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {clientProjects.map((item) => (
                    <div
                      key={`${item.client}-${item.project}`}
                      className="rounded-xl border border-ink-900/10 bg-slate-50 p-5"
                    >
                      <p className="text-sm font-semibold leading-6 text-ink-950">
                        {item.project}
                      </p>
                      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-brand-600">
                        {item.facility}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Get Started"
        title="Let's Add Your Project to the List"
        description="From engineering design through procurement and offshore maintenance, tell us about your project and our team will get back to you with a tailored proposal."
        buttonLabel="Request a Quote"
        buttonHref="/contact"
        image="/images/hero-1.jpg"
      />
    </>
  );
}
