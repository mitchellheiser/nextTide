"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

type Enquiry = "project" | "role" | "other";
type Status = { state: "idle" } | { state: "sending" } | { state: "sent" } | { state: "error"; message: string };

const enquiryLabels: Record<Enquiry, string> = {
  project: "I need a website",
  role: "I'm hiring",
  other: "Something else",
};

export default function Contact() {
  const [enquiry, setEnquiry] = useState<Enquiry>("project");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  // Pre-select the enquiry type from links like /?enquiry=role#contact
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("enquiry");
    if (value === "project" || value === "role" || value === "other") setEnquiry(value);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, enquiry }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Your message didn't send.");
      form.reset();
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({
        state: "error",
        message: `${err instanceof Error ? err.message : "Your message didn't send."} Try again, or email ${site.email}.`,
      });
    }
  }

  const field =
    "mt-2 w-full rounded-md border border-ink/20 bg-paper px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-ink focus:outline-none focus-visible:outline-2";

  return (
    <section aria-labelledby="contact" className="border-t border-ink/10 bg-water">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 id="contact" className="font-display text-4xl font-semibold tracking-[-0.015em] sm:text-5xl">
            Get in touch
          </h2>
          <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-ink-soft">
            Tell me a little about what you need. I reply within two business days.
          </p>
          <ul className="mt-8 space-y-2">
            <li>
              <a className="underline decoration-magenta decoration-2 underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="underline decoration-magenta decoration-2 underline-offset-4" href={site.linkedin}>
                LinkedIn
              </a>
            </li>
            <li>
              <a className="underline decoration-magenta decoration-2 underline-offset-4" href={site.github}>
                GitHub
              </a>
            </li>
          </ul>
        </div>

        {status.state === "sent" ? (
          <div role="status" className="self-start rounded-lg border border-ink/15 bg-paper p-8">
            <p className="font-display text-2xl font-semibold">Message sent</p>
            <p className="mt-2 text-ink-soft">Thanks. I'll get back to you within two business days.</p>
            <button
              type="button"
              onClick={() => setStatus({ state: "idle" })}
              className="mt-6 font-bold underline decoration-magenta decoration-2 underline-offset-4"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <fieldset>
              <legend className="font-bold">What's this about?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {(Object.keys(enquiryLabels) as Enquiry[]).map((key) => (
                  <label
                    key={key}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-magenta ${
                      enquiry === key ? "border-ink bg-ink text-paper" : "border-ink/25 bg-paper hover:border-ink"
                    }`}
                  >
                    <input
                      type="radio"
                      name="enquiryChoice"
                      value={key}
                      checked={enquiry === key}
                      onChange={() => setEnquiry(key)}
                      className="sr-only"
                    />
                    {enquiryLabels[key]}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="font-bold">Name</span>
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="font-bold">Email</span>
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
            </div>

            <label className="block">
              <span className="font-bold">{enquiry === "role" ? "Company" : "Business name"}</span>
              <span className="ml-2 text-sm text-ink-soft">Optional</span>
              <input name="company" autoComplete="organization" className={field} />
            </label>

            <label className="block">
              <span className="font-bold">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder={
                  enquiry === "role"
                    ? "The role, the team, and where it's based"
                    : "What your business does and what you'd like the site to do"
                }
                className={field}
              />
            </label>

            {/* Honeypot: hidden from people, filled in by bots */}
            <div aria-hidden="true" className="hidden">
              <label>
                Leave this empty
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {status.state === "error" && (
              <p role="alert" className="rounded-md border border-magenta/40 bg-paper px-4 py-3 text-magenta">
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={status.state === "sending"}
              className="rounded-full bg-ink px-7 py-3 font-bold text-paper hover:bg-magenta disabled:opacity-60"
            >
              {status.state === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
