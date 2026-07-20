import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/data";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-ink-950">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-ink-950/60">{service.short}</p>
        <span className="mt-4 text-sm font-semibold text-brand-600 group-hover:text-brand-500">
          Learn more &rarr;
        </span>
      </div>
    </Link>
  );
}
