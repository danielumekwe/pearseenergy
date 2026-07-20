import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-ink-900/10 bg-ink-950 py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg text-white/70">{description}</p>
        )}
        <nav className="mt-6 flex items-center gap-2 text-sm text-white/50">
          <Link href="/" className="hover:text-brand-400">
            Home
          </Link>
          <span>/</span>
          <span className="text-white/80">{eyebrow}</span>
        </nav>
      </div>
    </section>
  );
}
