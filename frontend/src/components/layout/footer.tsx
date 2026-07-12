import Link from "next/link";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
  phone: Phone,
  youtube: Mail,
  instagram: Mail,
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#040612]">
      <div className="container-narrow section-pad !py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold">
              {SITE.name}
              <span className="text-primary">.</span>
            </p>
            <p className="mt-2 max-w-md text-sm text-muted">
              Building production-ready AI systems — RAG, agents, and full-stack
              enterprise products.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((link) => {
              const Icon = icons[link.icon];
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={link.label}
                  className="rounded-xl border border-border bg-white/5 p-2.5 text-muted transition hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              );
            })}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="font-mono">AI Engineer · Full Stack · Chennai</p>
        </div>
      </div>
    </footer>
  );
}
