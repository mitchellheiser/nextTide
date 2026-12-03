import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
        <h1 className="font-display text-5xl font-semibold">Off the chart</h1>
        <p className="mt-4 text-lg text-ink-soft">This page doesn't exist. It may have moved.</p>
        <Link href="/" className="mt-8 inline-block font-bold underline decoration-magenta decoration-2 underline-offset-4">
          Back to the homepage
        </Link>
      </main>
    </>
  );
}
