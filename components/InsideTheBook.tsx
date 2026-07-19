const chapters = [
  {
    n: "01",
    title: "The Overnight Shift",
    teaser: "Why AI broke marketing's operating model faster than any playbook could adapt.",
  },
  {
    n: "02",
    title: "The New CMO Mandate",
    teaser: "Redefining what marketing leadership is accountable for when execution becomes cheap.",
  },
  {
    n: "03",
    title: "Designing the AI-Native Org",
    teaser: "Roles, workflows, and decision rights for teams where humans and AI work side by side.",
  },
  {
    n: "04",
    title: "The Content Engine, Rebuilt",
    teaser: "From infinite volume to a defensible system of point of view and proprietary data.",
  },
  {
    n: "05",
    title: "Signals Over Dashboards",
    teaser: "Finding the metrics that still predict revenue in a zero-click, AI-answer world.",
  },
  {
    n: "06",
    title: "Attribution After the Funnel",
    teaser: "A measurement model that survives privacy changes and self-serve buyers.",
  },
  {
    n: "07",
    title: "Upskilling for Fluency",
    teaser: "Building AI capability across the team — what to train, hire, and automate.",
  },
  {
    n: "08",
    title: "Governance & Brand Safety",
    teaser: "Guardrails that let you move fast without legal, factual, or reputational blowups.",
  },
  {
    n: "09",
    title: "Selling It Upward",
    teaser: "Winning budget and trust from the CEO, CFO, and board in the AI era.",
  },
  {
    n: "10",
    title: "The First 90 Days",
    teaser: "A concrete roadmap to make your marketing organization AI-native — starting now.",
  },
];

export default function InsideTheBook() {
  return (
    <section id="inside" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            Inside the Book
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Ten chapters, one clear path forward
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Each chapter pairs a strategic shift with practical frameworks you
            can apply to your own team.
          </p>
        </div>

        <ol className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
          {chapters.map((chapter) => (
            <li
              key={chapter.n}
              className="group flex items-start gap-5 py-5 transition hover:bg-slate-50"
            >
              <span className="font-serif text-xl font-semibold text-brand-500/70 tabular-nums">
                {chapter.n}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink-900">
                  {chapter.title}
                </h3>
                <p className="mt-1 text-slate-600">{chapter.teaser}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-sm text-slate-500">
          Chapter list is subject to change as the manuscript is finalized.
        </p>
      </div>
    </section>
  );
}
