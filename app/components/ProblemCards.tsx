import { SectionHeading } from "./SectionHeading";

const problems = [
  {
    title: "Missed Leads",
    description:
      "Capture every enquiry instantly with AI-assisted follow-up and response logic.",
    metric: "Response in under 5 mins",
  },
  {
    title: "Manual Admin",
    description:
      "Remove repetitive workflows from your team so they can focus on revenue-generating work.",
    metric: "Hours saved weekly",
  },
  {
    title: "Documentation",
    description:
      "Turn messy notes, calls and forms into structured records automatically.",
    metric: "Audit-ready outputs",
  },
  {
    title: "Compliance",
    description:
      "Standardise evidence, approvals and record keeping for secure operations.",
    metric: "Built-in traceability",
  },
  {
    title: "Scheduling",
    description:
      "Coordinate appointments with intelligent booking and reminders that reduce no-shows.",
    metric: "Less back-and-forth",
  },
];

export function ProblemCards() {
  return (
    <section id="problems" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Problems we solve"
          title="Automation that removes friction from growth"
          description="From first contact to final handoff, we design systems that keep your business moving while your team stays focused."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {problems.map((problem) => (
            <article
              key={problem.title}
              className="rounded-3xl border border-white/10 bg-zinc-950/80 p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
            >
              <div className="mb-6 h-11 w-11 rounded-2xl bg-[#D7FF00]/10 text-center text-xl leading-10 text-[#D7FF00]">
                •
              </div>
              <h3 className="text-xl font-semibold text-white">{problem.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">
                {problem.description}
              </p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-[#D7FF00]">
                {problem.metric}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
