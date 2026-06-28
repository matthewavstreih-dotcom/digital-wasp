import { SectionHeading } from "./SectionHeading";

const benefits = [
  "Identify bottlenecks",
  "Spot quick wins",
  "Estimate potential time savings",
  "Recommend the right AI tools",
  "No obligation",
];

export function FreeAuditSection() {
  return (
    <section className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-zinc-950/80 p-8 sm:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Free automation audit"
              title="Not sure where to start?"
              description="We’ll review your current business processes and identify the biggest opportunities for automation and AI implementation."
            />

            <div className="mt-8">
              <a
                href="https://api.leadconnectorhq.com/widget/booking/2ey082Q8VDOdkdpjyXik"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#D7FF00] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#e6ff4d]"
              >
                Book Your Free AI Automation Audit
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-black/70 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
              Benefits
            </p>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-zinc-300">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D7FF00]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
