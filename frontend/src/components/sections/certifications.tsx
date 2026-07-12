"use client";

import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";

export function CertificationsSection() {
  return (
    <section id="certifications" className="section-pad relative">
      <div className="container-narrow">
        <Reveal>
          <p className="section-eyebrow">Certifications</p>
          <h2 className="section-title">
            Continuous <span className="gradient-text">upskilling</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.08}>
              <GlassCard className="h-full">
                <div className="mb-4 inline-flex rounded-xl bg-secondary/15 p-3 text-secondary">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{cert.issuer}</p>
                <p className="mt-4 font-mono text-xs text-primary">{cert.year}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
