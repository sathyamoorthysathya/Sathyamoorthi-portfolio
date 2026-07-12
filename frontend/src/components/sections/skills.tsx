"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";

export function SkillsSection() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.map((cat) => ({
      ...cat,
      skills: cat.skills.filter((s) => s.toLowerCase().includes(q)),
    })).filter((cat) => cat.skills.length > 0);
  }, [query]);

  return (
    <section id="skills" className="section-pad relative bg-[#070d1c]/60">
      <div className="container-narrow">
        <Reveal>
          <p className="section-eyebrow">Skills</p>
          <h2 className="section-title">
            Stack built for <span className="gradient-text">enterprise AI</span>
          </h2>
          <p className="section-lead">
            From LLM orchestration and retrieval to FastAPI backends and React
            product surfaces — searchable, production-oriented skills.
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (RAG, FastAPI, Agents...)"
              className="h-11 w-full rounded-xl border border-border bg-surface pl-10 pr-4 text-sm outline-none ring-primary focus:ring-1"
              aria-label="Search skills"
            />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((category, i) => (
            <Reveal key={category.title} delay={i * 0.05}>
              <GlassCard className="h-full">
                <h3 className="font-display text-lg font-semibold">
                  {category.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-white/5 px-2.5 py-1 text-xs text-muted transition hover:border-primary/40 hover:text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-sm text-muted">
            No skills match “{query}”. Try RAG, Agents, or FastAPI.
          </p>
        )}
      </div>
    </section>
  );
}
