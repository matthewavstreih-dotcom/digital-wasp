import { SectionHeading } from "./SectionHeading";

const benefits = [
  {
    title: "Process Review",
    text: "Analyse existing workflows and identify inefficiencies.",
  },
  {
    title: "Automation Opportunities",
    text: "Discover where automation can save time and reduce costs.",
  },
  {
    title: "AI Integration",
    text: "Identify practical ways AI can improve customer experience and operations.",
  },
];

export function AutomationAuditSection() {
  return (
    <section id="automation-audit" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-zinc-950/80 p-8 sm:p-10 lg:p-12">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Automation audit"
            title="Free Automation Opportunity Assessment"
            description="We identify bottlenecks, repetitive tasks and missed opportunities within your business, then show you where automation and AI can deliver the greatest impact."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-[1.5rem] border border-white/10 bg-black/60 p-6"
              >
                <h3 className="text-xl font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{benefit.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <a
              href="https://api.leadconnectorhq.com/widget/booking/2ey082Q8VDOdkdpjyXik"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#D7FF00] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#e6ff4d]"
            >
              Book Your Free Assessment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
