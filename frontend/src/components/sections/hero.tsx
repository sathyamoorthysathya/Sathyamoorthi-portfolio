"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Mail, Sparkles } from "lucide-react";
import { HERO_ROLES, SITE } from "@/data/site";
import { Typewriter } from "@/components/ui/typewriter";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-radial" />
      <div className="pointer-events-none absolute inset-0 bg-grid-fade bg-[size:48px_48px] opacity-40" />

      <div className="container-narrow relative z-10 grid items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-eyebrow"
          >
            Production AI Systems · Full Stack
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="whitespace-nowrap font-display text-[clamp(1.75rem,5.5vw,4.5rem)] font-bold tracking-tight text-foreground"
          >
            {SITE.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 min-h-[2.5rem] text-xl md:text-3xl"
          >
            <Typewriter phrases={HERO_ROLES} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-6 max-w-xl text-base text-muted md:text-lg"
          >
            {SITE.tagline} {SITE.yearsExperience} years shipping grounded LLM
            systems, not just demos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild size="lg">
              <a
                href={SITE.resumeUrl}
                download="Sathyamoorthi_V_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#contact">
                <Sparkles className="h-4 w-4" />
                Hire Me
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a href={SITE.githubUrl} target="_blank" rel="noreferrer">
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a href={SITE.linkedinUrl} target="_blank" rel="noreferrer">
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a href={`mailto:${SITE.email}`}>
                <Mail className="h-4 w-4" />
                Contact
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-6 text-sm text-muted"
          >
            <div>
              <p className="font-display text-2xl font-bold text-foreground">
                {SITE.yearsExperience}
              </p>
              <p>Years experience</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-foreground">
                {SITE.projectsShipped}+
              </p>
              <p>Projects shipped</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-foreground">
                AI + FS
              </p>
              <p>Production focus</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-surface p-3 shadow-glass backdrop-blur-xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
              <Image
                src={SITE.profileImage}
                alt={`${SITE.name} profile photo`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-display text-lg font-semibold">{SITE.name}</p>
                <p className="text-sm text-primary">{SITE.title}</p>
                <p className="mt-1 text-xs text-muted">{SITE.location}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
