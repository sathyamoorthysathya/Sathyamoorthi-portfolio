"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Lightweight ambience toggle — synthesizes a soft pad via Web Audio API.
 * No external audio asset required.
 */
export function MusicToggle() {
  const [on, setOn] = useState(false);
  const [ctx, setCtx] = useState<AudioContext | null>(null);
  const [nodes, setNodes] = useState<{
    osc: OscillatorNode;
    gain: GainNode;
  } | null>(null);

  useEffect(() => {
    return () => {
      nodes?.osc.stop();
      void ctx?.close();
    };
  }, [ctx, nodes]);

  const toggle = async () => {
    if (on && nodes && ctx) {
      nodes.gain.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + 0.4
      );
      setTimeout(() => {
        nodes.osc.stop();
        void ctx.close();
        setNodes(null);
        setCtx(null);
      }, 450);
      setOn(false);
      return;
    }

    const audioCtx = new AudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = 110;
    gain.gain.value = 0.0001;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.012, audioCtx.currentTime + 0.8);
    setCtx(audioCtx);
    setNodes({ osc, gain });
    setOn(true);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={on ? "Mute ambient audio" : "Play ambient audio"}
      onClick={toggle}
      className="fixed bottom-6 left-6 z-40 hidden rounded-full border border-border bg-surface shadow-glass backdrop-blur-xl sm:inline-flex"
    >
      {on ? <Volume2 className="h-4 w-4 text-accent" /> : <VolumeX className="h-4 w-4" />}
    </Button>
  );
}
