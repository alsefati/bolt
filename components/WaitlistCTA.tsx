import WaitlistForm from "./WaitlistForm";

export default function WaitlistCTA() {
  return (
    <section id="waitlist" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="hero-gradient relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-book sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-gold-400/15 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
              Lead the shift. Don&apos;t chase it.
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Join the waitlist and be first to get The AI-Native CMO at launch —
              plus early excerpts and updates along the way.
            </p>

            <div className="mx-auto mt-8 max-w-lg">
              <WaitlistForm variant="dark" id="cta-waitlist" />
              <p className="mt-3 text-sm text-white/50">
                Be first to get it at launch. No spam — unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
