// NOTE: These are PLACEHOLDER testimonials. Replace the quotes and names
// with real, approved endorsements before launch.
const testimonials = [
  {
    quote:
      "The rare marketing book that treats AI as an organizational challenge, not just a tool. Every CMO should read it before their next planning cycle.",
    name: "[Name]",
    role: "CMO at [Company]",
  },
  {
    quote:
      "Finally, a clear-eyed playbook. It cut through the hype and gave my team a concrete way to reorganize around AI without losing our brand voice.",
    name: "[Name]",
    role: "VP of Marketing at [Company]",
  },
  {
    quote:
      "I handed this to my whole leadership team. The chapter on attribution alone changed how we report to the board.",
    name: "[Name]",
    role: "Head of Growth at [Company]",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            Early Praise
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            What leaders are saying
          </h2>
          <p className="mt-4 text-sm text-slate-400">
            {/* Reviewer-facing note */}
            Placeholder quotes shown below — to be replaced with real
            endorsements before launch.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-7"
            >
              <div className="font-serif text-4xl leading-none text-brand-300">
                &ldquo;
              </div>
              <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-ink-900">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-slate-200 pt-4">
                <p className="font-semibold text-ink-900">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
