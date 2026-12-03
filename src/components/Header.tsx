import Link from "next/link";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#experience", label: "Experience" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
      {/* Chart-style buoy mark */}
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <circle cx="11" cy="11" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="11" cy="11" r="4" fill="var(--color-magenta)" />
      </svg>
      nextTide
      <span className="sr-only"> Digital, home</span>
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden px-2 py-1 text-sm text-ink-soft hover:text-ink sm:inline-block"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-paper hover:bg-magenta"
          >
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
