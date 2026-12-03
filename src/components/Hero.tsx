import Link from "next/link";
import ChartContours from "./ChartContours";
import { hero, site } from "@/content/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink/10 bg-black">
      <ChartContours />

      <div className="relative px-5 py-16 sm:px-8 sm:py-24 lg:px-16 xl:px-24">
        {/* Solid panel lifts the copy off the busy contour linework */}
        <div className="max-w-2xl rounded-3xl bg-white/75 p-7 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] ring-1 ring-black/10 sm:p-10">
          <h1 className="max-w-[17ch] font-display text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.25rem]">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-[52ch] text-base leading-relaxed sm:text-lg text-ink-soft">
            {hero.body}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/?enquiry=project#contact"
              className="rounded-full bg-ink px-6 py-3 font-bold text-paper hover:bg-magenta"
            >
              Start a project
            </Link>
            <Link
              href="/#work"
              className="rounded-full border border-ink/25 bg-paper/70 px-6 py-3 font-bold text-ink hover:border-ink"
            >
              See my work
            </Link>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-ink-soft">
            <span
              className="inline-block h-2 w-2 rounded-full bg-magenta"
              aria-hidden="true"
            />
            {site.availability}
          </p>
        </div>
      </div>
    </section>
  );
}
