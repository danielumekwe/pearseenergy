"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/data";

const CONTACT_EMAIL = "info@pearseenergy.com";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const company = form.get("company");
    const email = form.get("email");
    const service = form.get("service");
    const message = form.get("message");

    const body = [
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      `Service of interest: ${service}`,
      "",
      String(message ?? ""),
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Business Inquiry from ${name ?? ""}`,
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink-950">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1.5 w-full rounded-lg border border-ink-900/15 px-4 py-2.5 text-sm text-ink-950 outline-none focus:border-brand-500"
          />
        </div>
        <div>
          <label htmlFor="company" className="text-sm font-medium text-ink-950">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="mt-1.5 w-full rounded-lg border border-ink-900/15 px-4 py-2.5 text-sm text-ink-950 outline-none focus:border-brand-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="text-sm font-medium text-ink-950">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-lg border border-ink-900/15 px-4 py-2.5 text-sm text-ink-950 outline-none focus:border-brand-500"
          />
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-medium text-ink-950">
            Service of Interest
          </label>
          <select
            id="service"
            name="service"
            className="mt-1.5 w-full rounded-lg border border-ink-900/15 bg-white px-4 py-2.5 text-sm text-ink-950 outline-none focus:border-brand-500"
          >
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink-950">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="mt-1.5 w-full rounded-lg border border-ink-900/15 px-4 py-2.5 text-sm text-ink-950 outline-none focus:border-brand-500"
        />
      </div>

      <button
        type="submit"
        className="rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
      >
        Send Inquiry
      </button>

      {submitted && (
        <p className="text-sm text-ink-950/60">
          Your email client should now be open with your message ready to
          send. If it didn&apos;t open, email us directly at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-brand-600">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  );
}
