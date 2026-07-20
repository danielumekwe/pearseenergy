import Image from "next/image";
import Link from "next/link";
import { navLinks, offices, services } from "@/lib/data";

const headOffice = offices[0];

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <path d="M13.5 9H15V6.5h-2c-1.7 0-3 1.3-3 3V11H8v2.5h2V19h2.5v-5.5H15L15.5 11H12.5v-1.3c0-.4.3-.7.7-.7z" />
    ),
  },
  {
    name: "X",
    href: "#",
    icon: (
      <path d="M6 6l5 6.2L6.3 18H8l3.9-4.6L15 18h3l-5.3-6.6L17.4 6H16l-3.6 4.2L9.3 6H6z" />
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <>
        <rect x="5.5" y="5.5" width="13" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16.2" cy="7.8" r="0.9" />
      </>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <>
        <rect x="4" y="7" width="16" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10.5 9.8v4.4l4-2.2z" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <>
        <rect x="5" y="9.5" width="2.6" height="8.5" />
        <circle cx="6.3" cy="6.3" r="1.4" />
        <path d="M10.2 9.5h2.5v1.3c.5-.8 1.4-1.5 2.8-1.5 2 0 3 1.3 3 3.8v4.9h-2.6v-4.4c0-1.1-.4-1.8-1.4-1.8-.8 0-1.3.5-1.5 1-.1.2-.1.5-.1.8v4.4h-2.6z" />
      </>
    ),
  },
  {
    name: "TikTok",
    href: "#",
    icon: (
      <path d="M14.5 4.5c.4 1.7 1.5 2.8 3.2 3v2.3c-1.2 0-2.3-.4-3.2-1v5.3c0 2.7-2.2 4.9-4.9 4.9S4.7 16.8 4.7 14.1s2.2-4.9 4.9-4.9c.3 0 .6 0 .9.1v2.4a2.5 2.5 0 1 0 1.8 2.4V4.5z" />
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-white pt-12">
      <div className="flex justify-center gap-3">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            aria-label={social.name}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-ink-800/15 text-brand-600 transition-colors hover:border-brand-500 hover:bg-brand-500/5"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              {social.icon}
            </svg>
          </a>
        ))}
      </div>

      <div className="relative mx-auto mt-6 max-w-7xl px-6">
        <a
          href="#"
          aria-label="Back to top"
          className="absolute left-1/2 top-0 z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-brand-500 text-white transition-colors hover:bg-brand-400"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
            <path
              d="M10 15V5M10 5L5 10M10 5l5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <div className="rounded-2xl bg-brand-600 px-8 py-16 text-white sm:px-12">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Image
                src="/images/logo-white.png"
                alt="Pearse Energy"
                width={168}
                height={33}
                className="h-8 w-auto"
              />

              <h3 className="mt-8 text-sm font-bold uppercase tracking-widest">
                Office
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/80">
                {headOffice.address}
              </p>

              <h3 className="mt-6 text-sm font-bold uppercase tracking-widest">
                Email
              </h3>
              <a
                href="mailto:info@pearseenergy.com"
                className="mt-3 block text-sm text-white/80 transition-colors hover:text-white"
              >
                info@pearseenergy.com
              </a>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest">
                Our Services
              </h3>
              <div className="mt-2 h-0.5 w-8 bg-white/40" />
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-colors hover:text-white"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest">
                Quick Links
              </h3>
              <div className="mt-2 h-0.5 w-8 bg-white/40" />
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {navLinks
                  .filter((link) => link.href !== "/services")
                  .map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest">
                Get in Touch
              </h3>
              <div className="mt-2 h-0.5 w-8 bg-white/40" />
              <p className="mt-5 text-sm leading-6 text-white/80">
                Need engineering, procurement, or maintenance support? Reach
                out and our team will get back to you promptly.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-400 text-white">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V19.5c0 .6-.4 1-1 1C10.9 20.5 3.5 13.1 3.5 4.4c0-.6.4-1 1-1H8c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-1.9 1.9z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white">
                    More Information
                  </p>
                  <a
                    href={`tel:${headOffice.phoneHref}`}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {headOffice.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-white/15 pt-6 text-center text-xs text-white/70">
            &copy; {new Date().getFullYear()} Pearse Energy, Inc. All Rights Reserved.
          </div>
        </div>
      </div>

      <div className="h-12" />
    </footer>
  );
}
