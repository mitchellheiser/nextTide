import Link from "next/link";
import { audiences, projects, services, process, experience, stack } from "@/content/site";

export function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 id={id} className="font-display text-4xl font-semibold tracking-[-0.015em] sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}

/** Two doors: one for clients, one for employers. */
export function Audiences() {
  return (
    <section aria-label="Who this site is for" className="border-b border-ink/10">
      <div className="mx-auto grid max-w-6xl md:grid-cols-2">
        {audiences.map((a, i) => (
          <div
            key={a.id}
            className={`px-5 py-14 sm:px-8 ${i === 0 ? "border-b border-ink/10 md:border-b-0 md:border-r" : ""}`}
          >
            <h2 className="font-display text-2xl font-semibold">{a.title}</h2>
            <ul className="mt-6 space-y-3">
              {a.points.map((p) => (
                <li key={p} className="flex gap-3 leading-relaxed text-ink-soft">
                  <span className="mt-[0.6em] h-px w-4 shrink-0 bg-magenta" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href={a.cta.href}
              className="mt-8 inline-block font-bold text-ink underline decoration-magenta decoration-2 underline-offset-[6px] hover:text-magenta"
            >
              {a.cta.label}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section aria-labelledby="work" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        id="work"
        title="Selected work"
        intro="Production work from Village Roadshow, and a couple of things I built for myself."
      />
      <ul className="border-t border-ink/15">
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-ink/15">
            <Link
              href={`/work/${p.slug}`}
              className="group grid gap-x-8 gap-y-2 py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-baseline"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold group-hover:text-magenta">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {p.client}
                  {p.kind === "Side project" && <span className="ml-2 rounded-full bg-land px-2 py-0.5 text-xs text-ink">Side project</span>}
                </p>
              </div>
              <p className="max-w-[55ch] leading-relaxed text-ink-soft">{p.summary}</p>
              <p className="text-sm text-ink-soft md:text-right">{p.stack.join(", ")}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Services() {
  return (
    <section aria-labelledby="services" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 id="services" className="font-display text-4xl font-semibold tracking-[-0.015em] sm:text-5xl">
            What I can build for you
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-paper/70">
            The same tools and standards I use on sites with millions of visitors, sized for a local business.
          </p>
        </div>

        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="border-t border-paper/20 pt-5">
              <dt className="font-display text-xl font-semibold">{s.title}</dt>
              <dd className="mt-2 max-w-[48ch] leading-relaxed text-paper/70">{s.body}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-20 font-display text-2xl font-semibold">How a project runs</h3>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, i) => (
            <li key={step.title}>
              <span className="font-display text-4xl font-semibold text-land" aria-hidden="true">
                {i + 1}
              </span>
              <p className="mt-2 font-bold">{step.title}</p>
              <p className="mt-1 leading-relaxed text-paper/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section aria-labelledby="experience" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading id="experience" title="Experience" intro="Seven years building for the web, from agency work to in-house at scale." />
      <div className="grid gap-16 lg:grid-cols-[1.6fr_1fr]">
        <ol className="relative border-l border-deep pl-8">
          {experience.map((job) => (
            <li key={job.org} className="relative pb-12 last:pb-0">
              <span
                className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-paper bg-magenta"
                aria-hidden="true"
              />
              <p className="text-sm text-ink-soft">{job.period}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{job.role}</h3>
              <p className="text-ink-soft">{job.org}</p>
              <p className="mt-3 max-w-[60ch] leading-relaxed">{job.body}</p>
            </li>
          ))}
        </ol>
        <div>
          <h3 className="font-display text-xl font-semibold">Tools I use day to day</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {stack.map((t) => (
              <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
