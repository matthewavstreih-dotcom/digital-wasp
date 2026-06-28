const benefits = [
  "30-minute AI Automation Audit",
  "Personalised recommendations",
  "Clear automation roadmap",
  "No obligation",
];

export function FooterSection() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div
          id="discovery-call"
          className="rounded-[2.5rem] border border-[#D7FF00]/20 bg-[linear-gradient(135deg,rgba(215,255,0,0.12),rgba(255,255,255,0.03))] p-8 sm:p-10 lg:p-16"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
            Let’s find your biggest opportunity
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Free AI Automation Audit
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            In just 30 minutes, we'll identify operational bottlenecks, uncover automation opportunities and give you a clear roadmap for improving efficiency, customer experience and growth.
          </p>

          <ul className="mt-8 space-y-3 text-sm leading-7 text-zinc-200 sm:text-base">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D7FF00]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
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

        <div id="contact" className="mt-12 flex flex-col gap-10 border-t border-white/10 pt-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
              Contact
            </p>
            <p className="mt-4 text-sm leading-8 text-zinc-400 sm:text-base">
              Reach out to discuss your automation goals, current bottlenecks and the right next step for your business.
            </p>
          </div>

          <div className="space-y-4 text-sm text-zinc-300">
            <p>
              <a href="mailto:hello@digitalwasp.co" className="transition hover:text-[#D7FF00]">
                hello@digitalwasp.co
              </a>
            </p>
            <p>
              <a href="https://www.linkedin.com" className="transition hover:text-[#D7FF00]">
                LinkedIn
              </a>
            </p>
            <p>
              <a href="https://www.instagram.com" className="transition hover:text-[#D7FF00]">
                Instagram
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
