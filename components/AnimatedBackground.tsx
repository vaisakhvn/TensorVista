"use client";

import { motion } from "framer-motion";

const symbols = [
  { value: "π", top: "14%", left: "8%", delay: 0 },
  { value: "Σ", top: "24%", left: "86%", delay: 1.1 },
  { value: "λ", top: "62%", left: "12%", delay: 2 },
  { value: "∇", top: "72%", left: "80%", delay: 0.7 },
  { value: "∂", top: "42%", left: "48%", delay: 1.8 },
];

export function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="grid-mesh absolute inset-0 opacity-80" />
      <motion.div
        className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/12 blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.42, 0.7, 0.42] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-8 top-32 h-80 w-80 rounded-full bg-blue-500/12 blur-3xl"
        animate={{ x: [0, -28, 0], y: [0, 24, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 left-10 h-96 w-96 rounded-full bg-teal-300/8 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -18, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      {symbols.map((symbol) => (
        <motion.span
          key={symbol.value}
          className="absolute select-none font-mono text-3xl text-white/[0.07] sm:text-5xl"
          style={{ top: symbol.top, left: symbol.left }}
          animate={{ y: [-12, 14, -12], opacity: [0.24, 0.5, 0.24] }}
          transition={{
            duration: 10,
            delay: symbol.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {symbol.value}
        </motion.span>
      ))}
    </div>
  );
}
