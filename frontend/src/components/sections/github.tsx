"use client";

import { useEffect, useState } from "react";
import { GitBranch, Star, Users } from "lucide-react";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { formatNumber } from "@/lib/utils";

type GithubProfile = {
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
};

type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
};

export function GithubSection() {
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const username = SITE.githubUsername;
    Promise.all([
      fetch(`https://api.github.com/users/${username}`).then((r) => r.json()),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
      ).then((r) => r.json()),
    ])
      .then(([user, repoList]) => {
        if (user.message) {
          setError("GitHub API rate limit or user not found.");
          return;
        }
        setProfile(user);
        setRepos(
          (repoList as GithubRepo[]).filter((r) => !r.fork).slice(0, 4)
        );
      })
      .catch(() => setError("Unable to load GitHub stats right now."));
  }, []);

  return (
    <section id="github" className="section-pad relative bg-[#070d1c]/60">
      <div className="container-narrow">
        <Reveal>
          <p className="section-eyebrow">GitHub</p>
          <h2 className="section-title">
            Live engineering <span className="gradient-text">signal</span>
          </h2>
          <p className="section-lead">
            Live stats, languages, and recently updated repositories from{" "}
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              @{SITE.githubUsername}
            </a>
            .
          </p>
        </Reveal>

        {error && (
          <p className="mt-6 text-sm text-muted">{error}</p>
        )}

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            {
              label: "Public repos",
              value: profile?.public_repos,
              icon: GitBranch,
            },
            {
              label: "Followers",
              value: profile?.followers,
              icon: Users,
            },
            {
              label: "Following",
              value: profile?.following,
              icon: Star,
            },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <GlassCard>
                <stat.icon className="h-5 w-5 text-primary" />
                <p className="mt-3 font-display text-3xl font-bold">
                  {stat.value != null ? formatNumber(stat.value) : "—"}
                </p>
                <p className="text-sm text-muted">{stat.label}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface p-4">
          {/* Contribution graph via public image proxy */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/00E5FF/${SITE.githubUsername}`}
            alt={`${SITE.githubUsername} contribution graph`}
            className="w-full opacity-90"
            loading="lazy"
          />
          <p className="mt-3 text-center text-xs text-muted">
            Contribution activity · Top languages appear across recent repos
            below
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {repos.map((repo, i) => (
            <Reveal key={repo.id} delay={i * 0.05}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                <GlassCard className="h-full hover:border-primary/40">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold">
                      {repo.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <Star className="h-3.5 w-3.5" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">
                    {repo.description || "No description provided."}
                  </p>
                  {repo.language && (
                    <p className="mt-4 font-mono text-xs text-primary">
                      {repo.language}
                    </p>
                  )}
                </GlassCard>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
