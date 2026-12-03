import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { projects } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Header />
      <main id="main">
        <article>
          <header className="border-b border-ink/10 bg-water">
            <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
              <Link href="/#work" className="text-sm text-ink-soft underline underline-offset-4 hover:text-ink">
                All work
              </Link>
              <h1 className="mt-6 font-display text-5xl font-semibold tracking-[-0.02em] sm:text-6xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-[55ch] text-xl leading-relaxed text-ink-soft">{project.summary}</p>

              <dl className="mt-10 grid gap-6 border-t border-ink/15 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-sm text-ink-soft">Client</dt>
                  <dd className="mt-1 font-bold">{project.client}</dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-soft">My role</dt>
                  <dd className="mt-1 font-bold">{project.role}</dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-soft">Built with</dt>
                  <dd className="mt-1 font-bold">{project.stack.join(", ")}</dd>
                </div>
              </dl>
            </div>
          </header>

          {project.image && (
            <div className="mx-auto max-w-5xl px-5 pt-16 sm:px-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image} alt="" className="w-full rounded-lg border border-ink/10" />
            </div>
          )}

          <div className="mx-auto max-w-4xl space-y-14 px-5 py-20 sm:px-8">
            <section>
              <h2 className="font-display text-2xl font-semibold">The problem</h2>
              <p className="mt-3 max-w-[65ch] text-lg leading-relaxed">{project.problem}</p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-semibold">What I did</h2>
              <ul className="mt-4 max-w-[65ch] space-y-3">
                {project.approach.map((a) => (
                  <li key={a} className="flex gap-3 text-lg leading-relaxed">
                    <span className="mt-[0.75em] h-px w-4 shrink-0 bg-magenta" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="font-display text-2xl font-semibold">The result</h2>
              <p className="mt-3 max-w-[65ch] text-lg leading-relaxed">{project.outcome}</p>
            </section>
          </div>
        </article>

        <nav aria-label="More work" className="border-t border-ink/10">
          <Link href={`/work/${next.slug}`} className="group mx-auto block max-w-4xl px-5 py-14 sm:px-8">
            <span className="text-sm text-ink-soft">Next project</span>
            <span className="mt-1 block font-display text-3xl font-semibold group-hover:text-magenta">{next.title}</span>
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
