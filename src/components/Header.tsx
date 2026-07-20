"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, offices, services } from "@/lib/data";

const headOffice = offices[0];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path
        d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V19.5c0 .6-.4 1-1 1C10.9 20.5 3.5 13.1 3.5 4.4c0-.6.4-1 1-1H8c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-1.9 1.9z"
        fill="currentColor"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4 shrink-0 text-ink-800/25 transition-colors group-hover:text-brand-500"
      aria-hidden="true"
    >
      <path
        d="M7.5 4.5L13 10l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceIcon({ slug }: { slug: string }) {
  const cls = "h-5 w-5";
  switch (slug) {
    case "engineering-designs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M21 7.5l-3-3-2.1 2.1a4.5 4.5 0 0 0-5.9 5.9L4 18.5 5.5 20l6-6a4.5 4.5 0 0 0 5.9-5.9L21 7.5z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "procurement-services":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M4 6h2l1.2 9.4A2 2 0 0 0 9.2 17h7.6a2 2 0 0 0 2-1.6L20 9H6.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="20" r="1.2" fill="currentColor" />
          <circle cx="17" cy="20" r="1.2" fill="currentColor" />
        </svg>
      );
    case "inspection-maintenance-repair":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <rect x="5" y="4" width="14" height="17" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M9 3.5h6a1 1 0 0 1 1 1V6H8V4.5a1 1 0 0 1 1-1z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 13l2 2 4-4.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wellhead-maintenance-services":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 3v3.4M12 17.6V21M21 12h-3.4M6.4 12H3M18.4 5.6l-2.4 2.4M8 13.6l-2.4 2.4M18.4 18.4l-2.4-2.4M8 10.4 5.6 8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "offshore-services":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="5" r="1.8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 7v9M7 12H5a7 7 0 0 0 7 8 7 7 0 0 0 7-8h-2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9 9.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-800/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="Pearse Energy"
            width={168}
            height={33}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) =>
            link.href === "/services" ? (
              <div key={link.href} ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-expanded={servicesOpen}
                  className={`flex items-center gap-1.5 text-sm font-medium tracking-wide uppercase transition-colors ${
                    isActive(link.href)
                      ? "text-brand-600"
                      : "text-ink-700 hover:text-brand-600"
                  }`}
                >
                  {link.label}
                  <ChevronIcon open={servicesOpen} />
                </button>

                {servicesOpen && (
                  <div className="absolute left-1/2 top-full z-20 mt-3 w-[26rem] -translate-x-1/2 overflow-hidden rounded-xl border border-ink-800/10 bg-white shadow-2xl">
                    <div className="flex items-center justify-between bg-ink-950 px-5 py-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-white">
                        Our Services
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-semibold uppercase tracking-widest text-brand-400 hover:text-brand-300"
                      >
                        View All
                      </Link>
                    </div>

                    <div className="divide-y divide-ink-800/10">
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className="group flex items-start gap-4 px-5 py-4 transition-colors hover:bg-brand-500/5"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600">
                            <ServiceIcon slug={service.slug} />
                          </span>
                          <span className="flex-1">
                            <span className="block text-sm font-semibold text-ink-950 group-hover:text-brand-600">
                              {service.name}
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-ink-950/55">
                              {service.short}
                            </span>
                          </span>
                          <ArrowRightIcon />
                        </Link>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center justify-between bg-slate-50 px-5 py-3 transition-colors hover:bg-slate-100"
                    >
                      <span className="text-xs text-ink-950/60">
                        Need a tailored solution?
                      </span>
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
                        Talk to Us
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                  isActive(link.href)
                    ? "text-brand-600"
                    : "text-ink-700 hover:text-brand-600"
                }`}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 border-l border-ink-800/10 pl-6 lg:flex">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500 text-white">
            <PhoneIcon />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ink-950">
              More Information
            </p>
            <a
              href={`tel:${headOffice.phoneHref}`}
              className="text-sm font-semibold text-ink-700 transition-colors hover:text-brand-600"
            >
              {headOffice.phone}
            </a>
          </div>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-ink-900 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink-800/10 px-6 py-4 md:hidden">
          {navLinks.map((link) =>
            link.href === "/services" ? (
              <div key={link.href}>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  aria-expanded={mobileServicesOpen}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium uppercase tracking-wide ${
                    isActive(link.href)
                      ? "bg-brand-500/10 text-brand-600"
                      : "text-ink-700 hover:bg-ink-800/5 hover:text-brand-600"
                  }`}
                >
                  {link.label}
                  <ChevronIcon open={mobileServicesOpen} />
                </button>
                {mobileServicesOpen && (
                  <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-ink-800/10 pl-3">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-ink-700 hover:bg-ink-800/5 hover:text-brand-600"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-500/10 text-brand-600">
                          <ServiceIcon slug={service.slug} />
                        </span>
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium uppercase tracking-wide ${
                  isActive(link.href)
                    ? "bg-brand-500/10 text-brand-600"
                    : "text-ink-700 hover:bg-ink-800/5 hover:text-brand-600"
                }`}
              >
                {link.label}
              </Link>
            ),
          )}

          <div className="mt-3 flex items-center gap-3 rounded-lg bg-slate-50 px-4 py-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-500 text-white">
              <PhoneIcon />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ink-950">
                More Information
              </p>
              <a
                href={`tel:${headOffice.phoneHref}`}
                className="text-sm font-semibold text-ink-700"
              >
                {headOffice.phone}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
