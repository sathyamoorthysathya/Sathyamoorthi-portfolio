"use client";

import { EXPERIENCE } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-pad relative bg-[#070d1c]/60">
      <div className="container-narrow">
        <Reveal>
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">
            Timeline of <span className="gradient-text">shipped work</span>
          </h2>
          <p className="section-lead">
            1.5 years focused on AI platforms and full-stack delivery — with
            clear ownership of retrieval systems, APIs, and product UI.
          </p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={`${job.company}-${job.period}`} delay={i * 0.08}>
              <GlassCard>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="font-mono text-xs text-primary">{job.period}</p>
                    <h3 className="mt-1 font-display text-xl font-bold">
                      {job.role}
                    </h3>
                    <p className="text-sm text-muted">
                      {job.company} · {job.location} · {job.type}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-border bg-white/5 px-2 py-0.5 text-[11px] text-muted"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted">{job.summary}</p>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Responsibilities
                    </p>
                    <ul className="mt-2 space-y-2 text-sm text-muted">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Achievements
                    </p>
                    <ul className="mt-2 space-y-2 text-sm text-muted">
                      {job.achievements.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
