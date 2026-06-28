import { SectionHeading } from "./SectionHeading";

const studies = [
  {
    title: "Lead Response Automation",
    client: "Response time reduction",
    description:
      "A structured front-office automation layer that accelerates first response, routes enquiries intelligently and creates a more consistent conversion experience.",
    results: [
      "Reduced response times from hours to seconds",
      "Automated lead qualification",
      "Increased appointment booking consistency",
    ],
  },
  {
    title: "StudioFlow Automation",
    client: "Studio operations and retention",
    description:
      "A retention and communications workflow that automates confirmations, reminders and rebooking journeys without introducing unnecessary friction.",
    results: [
      "Automated booking confirmations",
      "Session reminders and follow-up",
      "Review request and rebooking workflows",
    ],
  },
  {
    title: "AI Customer Assistant",
    client: "Customer engagement",
    description:
      "A context-aware AI assistant that handles routine enquiries, provides useful responses and hands conversations to a human when it is the right move.",
    results: [
      "24/7 customer engagement",
      "Context-aware conversations",
      "Seamless human handover when required",
    ],
  },
];

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Recent automation outcomes"
          title="Systems designed for real business outcomes"
          description="We build focused automations that reduce friction, improve service quality and create measurable operational improvement."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {studies.map((study) => (
            <article key={study.title} className="overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/80">
              <div className="h-40 border-b border-white/10 bg-[linear-gradient(135deg,_rgba(215,255,0,0.2),_rgba(255,255,255,0.03))]" />
              <div className="p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
                  {study.client}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{study.title}</h3>
                <p className="mt-4 text-base leading-8 text-zinc-400">{study.description}</p>
                <ul className="mt-6 space-y-3">
                  {study.results.map((result) => (
                    <li key={result} className="flex items-center gap-3 text-sm text-zinc-300">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#D7FF00]" />
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
