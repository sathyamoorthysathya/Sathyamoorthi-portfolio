"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="container-narrow">
        <Reveal>
          <p className="section-eyebrow">Projects</p>
          <h2 className="section-title">
            Systems that prove <span className="gradient-text">AI in production</span>
          </h2>
          <p className="section-lead">
            Enterprise AI case studies spanning tax & compliance platforms and
            document intelligence with Vector-less RAG.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="overflow-hidden rounded-2xl border border-border bg-surface shadow-glass backdrop-blur-xl"
              >
                <div className="grid lg:grid-cols-[1fr_1.15fr]">
                  <div className="relative min-h-[220px] overflow-hidden lg:min-h-full">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-500 hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/70 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-primary/30 bg-primary/15 px-3 py-1 text-xs text-primary backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 md:p-8">
                    <h3 className="font-display text-2xl font-bold">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {project.solution}
                    </p>

                    <div className="mt-5">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.githubUrl && (
                        <Button asChild variant="secondary" size="sm">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <GithubIcon className="h-4 w-4" />
                            GitHub
                          </a>
                        </Button>
                      )}
                      {project.demoUrl && (
                        <Button asChild variant="ghost" size="sm">
                          <a href={project.demoUrl}>
                            <ExternalLink className="h-4 w-4" />
                            Live Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
