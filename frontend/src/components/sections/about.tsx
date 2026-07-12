"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ABOUT, SITE, TIMELINE } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";

const NeuralScene = dynamic(
  () =>
    import("@/components/three/neural-scene").then((m) => m.NeuralScene),
  { ssr: false, loading: () => null }
);

export function AboutSection() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full max-w-xl opacity-70 md:w-1/2">
        <div className="relative h-full min-h-[420px] w-full">
          <NeuralScene />
        </div>
      </div>

      <div className="container-narrow relative z-10">
        <Reveal>
          <p className="section-eyebrow">About</p>
          <h2 className="section-title">
            Engineer who ships <span className="gradient-text">production AI</span>
          </h2>
          <p className="section-lead">{ABOUT.intro}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <GlassCard className="h-full">
              <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-2xl">
                <Image
                  src={SITE.profileImage}
                  alt={SITE.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <p>
                  <span className="text-muted">Name:</span> {SITE.name}
                </p>
                <p>
                  <span className="text-muted">Role:</span> {SITE.title}
                </p>
                <p>
                  <span className="text-muted">Experience:</span>{" "}
                  {SITE.yearsExperience} years
                </p>
                <p>
                  <span className="text-muted">Location:</span> {SITE.location}
                </p>
                <p>
                  <span className="text-muted">Education:</span>{" "}
                  {ABOUT.education.degree}, {ABOUT.education.institution}
                </p>
              </div>
            </GlassCard>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Career Objective", body: ABOUT.objective },
              { title: "Mission", body: ABOUT.mission },
              { title: "Vision", body: ABOUT.vision },
              {
                title: "Core Strengths",
                body: ABOUT.strengths.join(" · "),
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <GlassCard className="h-full">
                  <h3 className="font-display text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-14">
          <h3 className="font-display text-2xl font-semibold">Career timeline</h3>
          <div className="mt-8 relative space-y-6 border-l border-primary/30 pl-6">
            {TIMELINE.map((event) => (
              <div key={event.year} className="relative">
                <span className="absolute -left-[1.7rem] top-1 h-3 w-3 rounded-full bg-primary shadow-glow" />
                <p className="font-mono text-xs text-primary">{event.year}</p>
                <p className="mt-1 font-semibold">{event.title}</p>
                <p className="mt-1 text-sm text-muted">{event.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
