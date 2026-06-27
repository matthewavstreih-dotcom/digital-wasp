import { SectionHeading } from "./SectionHeading";

const studies = [
  {
    title: "Emma AI Assistant",
    client: "Lead conversion workflows",
    description:
      "A WhatsApp-first assistant that nurtures inbound enquiries, follows up on quotes, books surveys and escalates conversations to a human when momentum is strongest.",
    results: ["Faster lead follow-up", "More completed quote conversations", "Less dropped enquiry volume"],
  },
  {
    title: "StudioFlow",
    client: "Recording studio operations",
    description:
      "A retention and operations system for studios that sends reminders, requests reviews and powers rebooking campaigns without relying on manual outreach.",
    results: ["Improved session attendance", "More repeat bookings", "Lower admin overhead"],
  },
  {
    title: "Aspire Productions",
    client: "Events and community teams",
    description:
      "A structured automation layer for registrations, volunteer coordination and community engagement that keeps operations calm during busy periods.",
    results: ["Streamlined sign-ups", "Better volunteer organisation", "More consistent engagement"],
  },
];

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Case studies"
          title="Systems designed for real business outcomes"
          description="We build focused automations that reduce friction, improve service quality and create a visible ROI quickly."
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
