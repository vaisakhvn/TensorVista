"use client";

import { motion } from "framer-motion";

type Node = {
  id: string;
  x: number;
  y: number;
  layer: number;
};

const nodes: Node[] = [
  { id: "i1", x: 15, y: 24, layer: 0 },
  { id: "i2", x: 15, y: 50, layer: 0 },
  { id: "i3", x: 15, y: 76, layer: 0 },
  { id: "h1", x: 42, y: 16, layer: 1 },
  { id: "h2", x: 42, y: 38, layer: 1 },
  { id: "h3", x: 42, y: 62, layer: 1 },
  { id: "h4", x: 42, y: 84, layer: 1 },
  { id: "m1", x: 68, y: 28, layer: 2 },
  { id: "m2", x: 68, y: 50, layer: 2 },
  { id: "m3", x: 68, y: 72, layer: 2 },
  { id: "o1", x: 88, y: 40, layer: 3 },
  { id: "o2", x: 88, y: 60, layer: 3 },
];

const connections = nodes.flatMap((source) =>
  nodes
    .filter((target) => target.layer === source.layer + 1)
    .map((target) => ({ id: `${source.id}-${target.id}`, source, target })),
);

export function NeuralNetworkAnimation() {
  return (
    <motion.div
      className="glass-panel relative h-[24rem] overflow-hidden rounded-[2rem] p-5 sm:h-[31rem]"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_35%,rgba(45,212,191,0.18),transparent_36%),radial-gradient(circle_at_20%_80%,rgba(96,165,250,0.16),transparent_30%)]" />
      <div className="absolute left-5 right-5 top-5 flex items-center justify-between text-xs text-white/42">
        <span>tensor graph</span>
        <span>loss 0.024</span>
      </div>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="rgba(96,165,250,0.06)" />
            <stop offset="55%" stopColor="rgba(45,212,191,0.28)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
          </linearGradient>
        </defs>
        {connections.map((connection, index) => (
          <motion.line
            key={connection.id}
            x1={connection.source.x}
            y1={connection.source.y}
            x2={connection.target.x}
            y2={connection.target.y}
            stroke="url(#lineGradient)"
            strokeWidth="0.22"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0.22, 0.62, 0.22] }}
            transition={{
              pathLength: { duration: 1.1, delay: index * 0.025 },
              opacity: { duration: 3.6, delay: index * 0.04, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        ))}
      </svg>

      {nodes.map((node, index) => (
        <motion.div
          key={node.id}
          className="absolute grid h-4 w-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan-100/30 bg-[#071016] shadow-[0_0_26px_rgba(45,212,191,0.38)] sm:h-5 sm:w-5"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 + index * 0.05, type: "spring", stiffness: 170, damping: 15 }}
        >
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-cyan-200 sm:h-2 sm:w-2"
            animate={{ scale: [1, 1.7, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.4, delay: node.layer * 0.35 + index * 0.03, repeat: Infinity }}
          />
        </motion.div>
      ))}

      <motion.div
        className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-100/50">live activation</p>
            <p className="mt-1 text-sm text-white/78">Backpropagation pulse across layers</p>
          </div>
          <div className="h-10 w-20 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
            <motion.div
              className="h-full w-1/2 bg-cyan-300/30 blur-sm"
              animate={{ x: ["-80%", "190%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
