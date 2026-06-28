const stats = [
  { value: "3–5 days", label: "typical deployment" },
  { value: "£1,450+", label: "starting project investment" },
  { value: "24/7", label: "response automation" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 px-6 py-24 sm:px-8 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(215,255,0,0.16),_transparent_35%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-[#D7FF00]/30 bg-[#D7FF00]/10 px-4 py-2 text-sm font-medium uppercase tracking-[0.25em] text-[#D7FF00]">
            Premium AI automation agency
          </p>
          <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            REAL AUTOMATION. <span className="text-[#D7FF00]">REAL RESULTS.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            We design premium automation systems that streamline operations, strengthen lead response and implement AI where it creates measurable business value.
          </p>
          <div className="mt-10">
            <a
              href="https://api.leadconnectorhq.com/widget/booking/2ey082Q8VDOdkdpjyXik"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#D7FF00] px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.01] hover:bg-[#e6ff4d]"
            >
              Book Your Free AI Automation Audit
            </a>
          </div>
        </div>

        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                Typical impact
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">
                Faster operations, better conversions.
              </p>
            </div>
            <div className="rounded-full border border-[#D7FF00]/40 bg-[#D7FF00]/10 p-3 text-[#D7FF00]">
              ⚡
            </div>
          </div>
          <div className="mt-8 space-y-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                <span className="text-sm text-zinc-400">{stat.label}</span>
                <span className="text-lg font-semibold text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
