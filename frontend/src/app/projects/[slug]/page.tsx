import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PROJECTS, SITE } from "@/data/site";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { GithubIcon } from "@/components/ui/brand-icons";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="section-pad pt-28">
      <div className="container-narrow">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>

        <div className="mt-8 overflow-hidden rounded-3xl border border-border">
          <div className="relative h-64 md:h-96">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="rounded-full border border-primary/30 bg-primary/15 px-3 py-1 text-xs text-primary">
                {project.category}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">
                {project.title}
              </h1>
              <p className="mt-2 max-w-3xl text-muted">{project.tagline}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.demoUrl && (
            <Button asChild>
              <a href={project.demoUrl}>
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="secondary">
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
            </Button>
          )}
          <Button asChild variant="ghost">
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(project.title)}`}>
              Discuss this project
            </a>
          </Button>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <GlassCard>
            <h2 className="font-display text-xl font-semibold">Business problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.problem}
            </p>
          </GlassCard>
          <GlassCard>
            <h2 className="font-display text-xl font-semibold">Solution</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.solution}
            </p>
          </GlassCard>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <GlassCard className="lg:col-span-1">
            <h2 className="font-display text-xl font-semibold">Tech stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-border bg-white/5 px-2.5 py-1 text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="lg:col-span-2">
            <h2 className="font-display text-xl font-semibold">Business impact</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {project.impact.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <GlassCard>
            <h2 className="font-display text-xl font-semibold">Features</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {project.features.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
          <GlassCard>
            <h2 className="font-display text-xl font-semibold">Architecture</h2>
            <ol className="mt-4 space-y-3 text-sm text-muted">
              {project.architecture.map((item, idx) => (
                <li key={item} className="flex gap-3">
                  <span className="font-mono text-xs text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </GlassCard>
        </div>

        <GlassCard className="mt-5">
          <h2 className="font-display text-xl font-semibold">
            Challenges & solutions
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {project.challenges.map((c) => (
              <div
                key={c.challenge}
                className="rounded-xl border border-border bg-white/5 p-4"
              >
                <p className="text-sm font-semibold text-foreground">
                  {c.challenge}
                </p>
                <p className="mt-2 text-sm text-muted">{c.solution}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="mt-5">
          <h2 className="font-display text-xl font-semibold">Workflow</h2>
          <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {[
              "Ingest",
              "Index / Retrieve",
              "Reason with LLM",
              "Ground + Evaluate",
              "Review / Act",
            ].map((step, idx) => (
              <div key={step} className="flex flex-1 items-center gap-3">
                <div className="w-full rounded-xl border border-primary/20 bg-primary/10 px-4 py-3 text-center text-sm font-medium text-primary">
                  {step}
                </div>
                {idx < 4 && (
                  <span className="hidden text-muted md:inline">→</span>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </article>
  );
}
