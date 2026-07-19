import Link from "next/link";

const links = [
  { href: "#the-shift", label: "The Shift" },
  { href: "#learn", label: "What You'll Learn" },
  { href: "#inside", label: "Inside the Book" },
  { href: "#author", label: "Author" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-900/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="#top"
          className="flex items-center gap-2 font-serif text-lg font-semibold text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 font-sans text-sm font-bold text-white">
            A
          </span>
          <span className="hidden sm:inline">The AI-Native CMO</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#waitlist"
          className="inline-flex items-center rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
        >
          Join the waitlist
        </a>
      </nav>
    </header>
  );
}
