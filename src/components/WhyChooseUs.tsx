import { whyChooseUs } from "@/lib/data";

export default function WhyChooseUs() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {whyChooseUs.map((item, index) => (
        <div key={item.title} className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-sm">
          <span className="text-sm font-semibold text-brand-500">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg font-semibold text-ink-950">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-ink-950/60">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
