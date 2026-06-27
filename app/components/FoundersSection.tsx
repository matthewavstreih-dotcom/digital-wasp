import { SectionHeading } from "./SectionHeading";

const founders = [
  {
    name: "Matthew Avstreih",
    role: "Co-Founder",
    bio: "Matthew brings hands-on experience building systems that connect sales, operations and customer experience into reliable automations that teams can actually use.",
  },
  {
    name: "Emmanuel Amone",
    role: "Co-Founder",
    bio: "Emmanuel combines practical delivery experience with a sharp focus on designing workflows that feel polished, responsive and built around real business outcomes.",
  },
];

export function FoundersSection() {
  return (
    <section className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Founders"
          title="Operators building AI that feels like a serious advantage"
          description="Our approach blends product thinking, automation design and execution without the overhype."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {founders.map((founder) => (
            <article key={founder.name} className="rounded-[2rem] border border-white/10 bg-zinc-950/80 p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D7FF00] text-lg font-semibold text-black">
                {founder.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-white">{founder.name}</h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
                {founder.role}
              </p>
              <p className="mt-4 text-base leading-8 text-zinc-400">{founder.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
