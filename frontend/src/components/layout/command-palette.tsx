"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import {
  Briefcase,
  Download,
  Mail,
  MessageSquare,
  Search,
  Sparkles,
} from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAskAI?: () => void;
};

export function CommandPalette({
  open,
  onOpenChange,
  onAskAI,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const run = (fn: () => void) => {
    fn();
    onOpenChange(false);
    setQuery("");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm">
      <button
        className="absolute inset-0 cursor-default"
        aria-label="Close command palette"
        onClick={() => onOpenChange(false)}
      />
      <Command className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-[#0a1024] shadow-glow">
        <div className="flex items-center gap-2 border-b border-border px-4">
          <Search className="h-4 w-4 text-muted" />
          <Command.Input
            value={query}
            onValueChange={setQuery}
            placeholder="Search pages, actions, skills..."
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline">
            ESC
          </kbd>
        </div>
        <Command.List className="max-h-80 overflow-auto p-2">
          <Command.Empty className="px-3 py-8 text-center text-sm text-muted">
            No results found.
          </Command.Empty>

          <Command.Group heading="Navigate" className="px-2 py-1 text-xs text-muted">
            {NAV_LINKS.map((link) => (
              <Command.Item
                key={link.href}
                value={link.label}
                onSelect={() =>
                  run(() => {
                    window.location.hash = link.href;
                  })
                }
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground aria-selected:bg-primary/10"
              >
                <Briefcase className="h-4 w-4 text-primary" />
                {link.label}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Actions" className="mt-2 px-2 py-1 text-xs text-muted">
            <Command.Item
              value="download resume"
              onSelect={() => run(() => window.open(SITE.resumeUrl, "_blank"))}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-primary/10"
            >
              <Download className="h-4 w-4 text-accent" />
              Download Resume
            </Command.Item>
            <Command.Item
              value="ask ai assistant"
              onSelect={() => run(() => onAskAI?.())}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-primary/10"
            >
              <Sparkles className="h-4 w-4 text-secondary" />
              Ask AI Portfolio Assistant
            </Command.Item>
            <Command.Item
              value="contact email"
              onSelect={() =>
                run(() => {
                  window.location.href = `mailto:${SITE.email}`;
                })
              }
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-primary/10"
            >
              <Mail className="h-4 w-4 text-primary" />
              Email {SITE.shortName}
            </Command.Item>
            <Command.Item
              value="github"
              onSelect={() => run(() => window.open(SITE.githubUrl, "_blank"))}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-primary/10"
            >
              <GithubIcon className="h-4 w-4" />
              Open GitHub
            </Command.Item>
            <Command.Item
              value="linkedin"
              onSelect={() =>
                run(() => window.open(SITE.linkedinUrl, "_blank"))
              }
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-primary/10"
            >
              <LinkedinIcon className="h-4 w-4" />
              Open LinkedIn
            </Command.Item>
            <Command.Item
              value="hire me"
              onSelect={() =>
                run(() => {
                  window.location.hash = "#contact";
                })
              }
              className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-primary/10"
            >
              <MessageSquare className="h-4 w-4 text-accent" />
              Hire Me / Contact
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
