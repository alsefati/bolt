import WaitlistForm from "./WaitlistForm";
import BookCover from "./BookCover";

export default function Hero() {
  return (
    <section id="top" className="hero-gradient relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-28 lg:pt-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            New book · Now on waitlist
          </span>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Marketing changed overnight.
            <span className="block text-brand-300">
              Your leadership playbook shouldn&apos;t lag behind.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            The AI-Native CMO is the definitive guide for marketing leaders who
            want to <em className="not-italic text-white">lead</em> — not just
            survive — in a world reshaped by AI. Build the org, the engine, and
            the mandate for what comes next.
          </p>

          <div className="mt-8 max-w-lg">
            <WaitlistForm variant="dark" id="hero-waitlist" />
            <p className="mt-3 text-sm text-white/50">
              Be first to get it at launch. No spam — unsubscribe anytime.
            </p>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6">
            <div>
              <dt className="text-sm text-white/50">Format</dt>
              <dd className="font-serif text-lg text-white">Print · eBook · Audio</dd>
            </div>
            <div>
              <dt className="text-sm text-white/50">For</dt>
              <dd className="font-serif text-lg text-white">CMOs &amp; marketing leaders</dd>
            </div>
            <div>
              <dt className="text-sm text-white/50">Launch</dt>
              <dd className="font-serif text-lg text-white">Coming soon</dd>
            </div>
          </dl>
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <BookCover />
        </div>
      </div>
    </section>
  );
}
