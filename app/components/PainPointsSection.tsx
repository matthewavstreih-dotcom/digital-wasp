const painPoints = [
  "Leads waiting hours for a response",
  "Repetitive admin consuming staff time",
  "Enquiries falling through the cracks",
  "Multiple systems that don't communicate",
  "Follow-up tasks being missed",
  "Staff spending time on work that could be automated",
];

export function PainPointsSection() {
  return (
    <section id="pain-points" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-zinc-950/80 p-8 sm:p-10 lg:p-12">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
            Operational bottlenecks
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Does Any Of This Sound Familiar?
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {painPoints.map((point) => (
            <div
              key={point}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/60 p-5"
            >
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D7FF00]" />
              <span className="text-base leading-7 text-zinc-300">{point}</span>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-lg leading-8 text-zinc-400">
          We design and implement automation systems that eliminate these bottlenecks and create measurable operational improvements.
        </p>
      </div>
    </section>
  );
}
