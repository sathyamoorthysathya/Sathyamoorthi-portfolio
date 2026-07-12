"use client";

import { useState } from "react";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { CommandPalette } from "@/components/layout/command-palette";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { AIChatbot } from "@/components/ai/chatbot";
import { MusicToggle } from "@/components/shared/music-toggle";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState<boolean | undefined>(undefined);

  return (
    <ThemeProvider>
      <SmoothScroll>
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CommandPalette
          open={commandOpen}
          onOpenChange={setCommandOpen}
          onAskAI={() => setChatOpen(true)}
        />
        <AIChatbot
          forceOpen={chatOpen}
          onOpenChange={(open) => {
            if (!open) setChatOpen(false);
          }}
        />
        <MusicToggle />
        <Toaster theme="dark" position="top-center" richColors />
      </SmoothScroll>
    </ThemeProvider>
  );
}
