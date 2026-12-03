import { site } from "@/content/site";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="text-ink">
          <Logo />
        </div>
        <p>
          {site.name}, {site.location}. ABN TODO
        </p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
