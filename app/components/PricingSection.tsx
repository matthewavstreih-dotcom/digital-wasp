import { SectionHeading } from "./SectionHeading";

const pricingPoints = [
  "Discovery workshop",
  "Custom automation design",
  "Implementation and deployment",
  "Ongoing optimisation",
];

export function PricingSection() {
  return (
    <section id="pricing" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Fixed project pricing with fast deployment"
          description="A premium, predictable engagement for founders and operators who want clarity and momentum."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-[#D7FF00]/30 bg-[#D7FF00]/10 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
              Starting from
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
                Projects from
              </span>
              <span className="text-5xl font-semibold text-white">£1,450+</span>
            </div>
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              We design and implement bespoke AI automation systems tailored to your business. Most projects are deployed within 3–5 days and begin delivering value immediately.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-zinc-950/80 p-8">
            <h3 className="text-2xl font-semibold text-white">What’s included</h3>
            <ul className="mt-6 space-y-4">
              {pricingPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 text-zinc-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D7FF00]" />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href="https://api.leadconnectorhq.com/widget/booking/2ey082Q8VDOdkdpjyXik"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-[#D7FF00] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#e6ff4d]"
            >
              Schedule a Discovery Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
