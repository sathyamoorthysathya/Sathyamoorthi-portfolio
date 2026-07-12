"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]">
      <div className="text-center">
        <motion.div
          className="mx-auto h-14 w-14 rounded-full border-2 border-primary/20 border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
        />
        <p className="mt-4 font-mono text-xs tracking-[0.25em] text-primary">
          LOADING SYSTEMS
        </p>
      </div>
    </div>
  );
}
