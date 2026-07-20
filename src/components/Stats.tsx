import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <dt className="sr-only">{stat.label}</dt>
          <dd className="text-4xl font-bold text-brand-500 sm:text-5xl">
            {stat.value}
          </dd>
          <dd className="mt-2 text-sm font-medium uppercase tracking-wide text-white/70">
            {stat.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
