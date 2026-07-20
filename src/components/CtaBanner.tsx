import Image from "next/image";
import Link from "next/link";

type CtaBannerProps = {
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  image: string;
};

export default function CtaBanner({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonHref,
  image,
}: CtaBannerProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <Image src={image} alt={title} fill className="object-cover grayscale" />
        <div className="absolute inset-0 bg-brand-600 mix-blend-multiply" />
        <div className="absolute inset-0 bg-ink-950/30" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 py-24 text-white sm:py-28">
        <p className="text-sm font-bold uppercase tracking-widest text-white/80">
          {eyebrow}
        </p>
        <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          {title}
        </h2>
        <p className="mt-5 max-w-lg text-white/85">{description}</p>
        <Link
          href={buttonHref}
          className="mt-8 inline-block bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-ink-950 transition-colors hover:bg-white/90"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
