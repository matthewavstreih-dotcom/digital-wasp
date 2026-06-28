"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "./SectionHeading";

const painPoints = [
  "Missed leads",
  "Manual admin",
  "Documentation",
  "Compliance",
  "Scheduling",
];

const recommendations: Record<string, string[]> = {
  "Missed leads": [
    "Deploy a lead capture workflow that replies immediately and escalates warm enquiries.",
    "Use WhatsApp or SMS follow-up automations to shorten time to first response.",
  ],
  "Manual admin": [
    "Automate repetitive tasks such as data entry, routing and status updates.",
    "Create approval steps that remove unnecessary manual handoffs.",
  ],
  Documentation: [
    "Turn conversations and notes into structured records automatically.",
    "Generate summaries and audit-friendly outputs with one click.",
  ],
  Compliance: [
    "Introduce standardised workflows for evidence, approvals and record keeping.",
    "Create a reliable audit trail for each customer or case.",
  ],
  Scheduling: [
    "Add a booking assistant that handles availability, reminders and rescheduling.",
    "Reduce no-shows with automated follow-up and confirmation sequences.",
  ],
};

export function GrowthAnalyzer() {
  const [selected, setSelected] = useState<string[]>(["Missed leads", "Manual admin"]);

  const activeRecommendations = useMemo(() => {
    if (selected.length === 0) return ["Select a pain point to reveal the right automation strategy."];

    return selected.flatMap((item) => recommendations[item] ?? []);
  }, [selected]);

  const togglePainPoint = (point: string) => {
    setSelected((current) =>
      current.includes(point)
        ? current.filter((item) => item !== point)
        : [...current, point],
    );
  };

  return (
    <section id="analyser" className="px-6 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-zinc-950/80 p-8 sm:p-10 lg:p-12">
        <SectionHeading
          eyebrow="AI business growth analyser"
          title="Choose the friction points holding your team back"
          description="Select the areas that matter most and we’ll map the most effective automation path for your business."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-wrap gap-3">
            {painPoints.map((point) => {
              const isActive = selected.includes(point);

              return (
                <button
                  key={point}
                  type="button"
                  onClick={() => togglePainPoint(point)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "border-[#D7FF00] bg-[#D7FF00] text-black"
                      : "border-white/15 bg-white/5 text-zinc-300 hover:border-[#D7FF00]/80 hover:text-[#D7FF00]"
                  }`}
                >
                  {point}
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/70 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D7FF00]">
              Recommended next steps
            </p>
            <ul className="mt-6 space-y-4">
              {activeRecommendations.map((recommendation, index) => (
                <li key={`${recommendation}-${index}`} className="flex gap-3 text-sm leading-7 text-zinc-300">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D7FF00]" />
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://api.leadconnectorhq.com/widget/booking/2ey082Q8VDOdkdpjyXik"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-[#D7FF00] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#e6ff4d]"
            >
              Book Your Free AI Automation Audit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
