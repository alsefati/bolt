export default function AboutAuthor() {
  return (
    <section id="author" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Author portrait placeholder — swap for a real headshot */}
          <div className="mx-auto w-full max-w-xs">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-ink-800 to-ink-950 shadow-book ring-1 ring-black/5">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-7xl font-semibold text-white/90">
                  AS
                </span>
              </div>
              <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-brand-500/30 blur-2xl" />
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              {/* Placeholder — replace with author headshot */}
              Author photo coming soon
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              About the Author
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
              Al Sefati
            </h2>
            <p className="mt-2 text-lg font-medium text-brand-600">
              Marketing leader · Founder, Clarity Digital Agency
            </p>

            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
              <p>
                Al Sefati has spent years working at the intersection of SEO,
                analytics, and AI-driven marketing — helping leaders turn
                fast-moving technology into durable growth. As the founder of
                Clarity Digital Agency, he&apos;s guided marketing teams at
                fast-growing companies through the shift from traditional
                playbooks to modern, data-driven, AI-augmented practice.
              </p>
              <p>
                His work focuses on the questions marketing leaders actually
                lose sleep over: how to build teams that thrive alongside AI,
                how to measure what matters when the funnel keeps changing, and
                how to protect the brand while moving faster than ever.
              </p>
              <p>
                The AI-Native CMO distills that experience into a practical guide
                for the leaders defining marketing&apos;s next decade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
