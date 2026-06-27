import { SectionHeading } from "./SectionHeading";

const featuredSystems = [
  {
    title: "Emma AI Assistant",
    focus: "Lead conversion and follow-up",
    bullets: ["WhatsApp lead nurturing", "Quote follow-up", "Survey booking", "Human escalation"],
  },
  {
    title: "StudioFlow",
    focus: "Studio operations and retention",
    bullets: ["Session reminders", "Review requests", "Rebooking campaigns", "Client communication"],
  },
  {
    title: "Aspire Productions",
    focus: "Event and community operations",
    bullets: ["Event registration", "Volunteer management", "Community engagement", "Automated reminders"],
  },
];

export function FeaturedSystemsSection() {
  return (
    <section id="featured-systems" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured systems"
          title="Automation built around real operational moments"
          description="Each system is designed to improve response quality, reduce repetitive work and keep your team focused on the work that matters most."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredSystems.map((system) => (
            <article key={system.title} className="rounded-[2rem] border border-white/10 bg-zinc-950/80 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
                {system.focus}
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{system.title}</h3>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-zinc-400">
                {system.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D7FF00]" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

