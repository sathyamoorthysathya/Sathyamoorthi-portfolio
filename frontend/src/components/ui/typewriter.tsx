"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type TypewriterProps = {
  phrases: readonly string[];
  className?: string;
  typingSpeed?: number;
  pauseMs?: number;
};

export function Typewriter({
  phrases,
  className,
  typingSpeed = 55,
  pauseMs = 1600,
}: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index % phrases.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1);
          setText(next);
          if (next === current) {
            setTimeout(() => setDeleting(true), pauseMs);
          }
        } else {
          const next = current.slice(0, text.length - 1);
          setText(next);
          if (next.length === 0) {
            setDeleting(false);
            setIndex((i) => (i + 1) % phrases.length);
          }
        }
      },
      deleting ? typingSpeed / 1.8 : typingSpeed
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, index, phrases, typingSpeed, pauseMs]);

  return (
    <span className={cn("inline-flex items-center", className)}>
      <span className="gradient-text font-display font-semibold">{text}</span>
      <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-primary md:h-8" />
    </span>
  );
}
