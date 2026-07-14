const faqs = [
  {
    q: "When does the book launch?",
    a: "We're finalizing the manuscript now. Join the waitlist and you'll be the first to know the exact launch date — subscribers get early access before general release.",
  },
  {
    q: "What formats will be available?",
    a: "We're planning print, eBook, and audiobook editions. Final format availability and pricing will be shared closer to launch.",
  },
  {
    q: "Who is this book for?",
    a: "CMOs, VPs of Marketing, heads of growth, and senior marketing leaders who are responsible for strategy, teams, and results — and who want a practical way to lead through the AI shift. Ambitious individual contributors aiming for leadership will get a lot from it too.",
  },
  {
    q: "Is this just AI hype?",
    a: "No. It's a clear-eyed, practical guide focused on organization, measurement, and decision-making — not tool tutorials or fear-mongering. The goal is durable advantage, not the trend of the week.",
  },
  {
    q: "Will there be a companion toolkit or templates?",
    a: "We're exploring a companion toolkit with frameworks, checklists, and templates from the book. Details coming soon — waitlist members will hear about it first.",
  },
  {
    q: "Can I get bulk copies for my team?",
    a: "Bulk and team ordering options are being planned. If you're interested in copies for your organization, join the waitlist and reply to the welcome email to register your interest.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            FAQ
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Questions, answered
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-slate-200 bg-white p-6 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-ink-900">
                {faq.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition group-open:rotate-45 group-open:border-brand-500 group-open:text-brand-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
