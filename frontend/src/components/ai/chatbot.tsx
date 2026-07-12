"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  Bot,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { answerPortfolioQuestion, type ChatMessage } from "@/lib/ai-assistant";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "Who is Sathyamoorthi?",
  "Tell me about the tax & compliance AI platform",
  "What skills do you have?",
  "How can I contact you?",
  "Recommend interview questions",
];

type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
};

declare global {
  interface Window {
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    SpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

type AIChatbotProps = {
  forceOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function AIChatbot({ forceOpen, onOpenChange }: AIChatbotProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi — I'm the portfolio AI assistant. Ask about projects, skills, experience, resume, or hiring fit.",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (typeof forceOpen === "boolean") setOpen(forceOpen);
  }, [forceOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const setOpenSafe = (value: boolean) => {
    setOpen(value);
    onOpenChange?.(value);
  };

  const speak = (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const send = (raw: string) => {
    const content = raw.trim();
    if (!content) return;
    const userMsg: ChatMessage = { role: "user", content };
    const reply = answerPortfolioQuestion(content);
    setMessages((prev) => [
      ...prev,
      userMsg,
      { role: "assistant", content: reply },
    ]);
    setInput("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const toggleVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      send("Speech recognition is not supported in this browser.");
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      if (transcript) send(transcript);
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  return (
    <>
      <button
        onClick={() => setOpenSafe(true)}
        className={cn(
          "group relative fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground shadow-glow transition hover:scale-105",
          open && "hidden"
        )}
        aria-label="Open AI Portfolio Assistant"
      >
        <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-primary/40" />
        <span className="pointer-events-none absolute -inset-1 animate-pulse rounded-full bg-primary/20" />
        <Sparkles className="relative z-10 h-6 w-6" />
        <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-border bg-[#070d1f] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-glass transition group-hover:opacity-100 group-focus-visible:opacity-100">
          AI Portfolio Assistant
        </span>
      </button>

      {open && (
        <div
          data-lenis-prevent
          className="fixed bottom-6 right-6 z-50 flex h-[min(640px,78vh)] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-[#070d1f]/95 shadow-glow backdrop-blur-xl"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary/15 p-2 text-primary">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">AI Portfolio Assistant</p>
                <p className="text-[11px] text-muted">Ask about projects & skills</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close assistant"
              onClick={() => setOpenSafe(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
          >
            {messages.map((m, i) => (
              <div
                key={`${m.role}-${i}`}
                className={cn(
                  "max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed",
                  m.role === "assistant"
                    ? "bg-white/5 text-foreground"
                    : "ml-auto bg-primary/20 text-foreground"
                )}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>
                {m.role === "assistant" && (
                  <button
                    className="mt-2 inline-flex items-center gap-1 text-[11px] text-muted hover:text-primary"
                    onClick={() => speak(m.content)}
                  >
                    <Volume2 className="h-3 w-3" />
                    Listen
                  </button>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="flex shrink-0 flex-wrap gap-2 border-t border-border px-3 py-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border border-border bg-white/5 px-2.5 py-1 text-[11px] text-muted hover:border-primary/40 hover:text-foreground"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={onSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-border p-3"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={listening ? "Stop listening" : "Voice input"}
              onClick={toggleVoice}
            >
              {listening ? (
                <MicOff className="h-4 w-4 text-accent" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </Button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about me..."
              className="h-10 flex-1 rounded-xl border border-border bg-white/5 px-3 text-sm outline-none ring-primary focus:ring-1"
            />
            <Button
              type="submit"
              size="icon"
              aria-label="Send message"
              className="relative overflow-visible"
            >
              <span className="pointer-events-none absolute inset-0 animate-ping rounded-xl bg-primary/50" />
              <Send className="relative z-10 h-4 w-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
