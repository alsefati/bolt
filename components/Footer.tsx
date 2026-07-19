import { Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <p className="font-serif text-xl font-semibold text-white">
              The AI-Native CMO
            </p>
            <p className="mt-2 text-sm text-white/50">
              A Guide for Marketing Leaders in the Post-AI World
            </p>
            <p className="mt-4 text-sm text-white/50">by Al Sefati</p>
          </div>

          <div className="flex flex-col gap-4">
            <a
              href="#waitlist"
              className="inline-flex w-fit items-center rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Join the waitlist
            </a>
            <div className="flex items-center gap-3">
              {/* Placeholder social links — replace with real profiles */}
              <a
                href="#"
                aria-label="X (Twitter)"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:border-brand-400 hover:text-white"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white/60 transition hover:border-brand-400 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row">
          <p>© 2026 Al Sefati. All rights reserved.</p>
          <p>Built by Clarity Digital Agency.</p>
        </div>
      </div>
    </footer>
  );
}
