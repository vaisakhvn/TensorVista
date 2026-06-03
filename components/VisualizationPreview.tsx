"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const bars = [62, 48, 58, 36, 46, 28, 34, 22, 30, 18, 24, 15];
const sliders = [
  { label: "learning rate", value: 68 },
  { label: "regularization", value: 38 },
  { label: "batch size", value: 54 },
];

export function VisualizationPreview() {
  return (
    <section id="visualizations" className="px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Preview"
          title="A polished lab for live visualizations"
          description="A single workspace for equations, parameters, graphs, and training dynamics."
        />

        <motion.div
          className="glass-panel mt-14 overflow-hidden rounded-[2rem]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-300/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/70" />
            </div>
            <p className="text-xs text-white/42">TensorVista Lab / optimization.surface</p>
          </div>

          <div className="grid gap-4 p-4 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/48">Graph panel</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">Gradient descent trajectory</h3>
                </div>
                <span className="rounded-full border border-cyan-200/15 bg-cyan-200/[0.06] px-3 py-1 text-xs text-cyan-50/70">
                  live
                </span>
              </div>
              <div className="relative mt-6 h-72 overflow-hidden rounded-2xl border border-white/10 bg-[#060911]">
                <div className="absolute inset-0 grid-mesh opacity-70" />
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 620 300">
                  <path
                    d="M55 230 C140 150, 210 260, 290 150 S435 88, 560 64"
                    fill="none"
                    stroke="rgba(45,212,191,0.68)"
                    strokeWidth="3"
                  />
                  <path
                    d="M55 230 C140 150, 210 260, 290 150 S435 88, 560 64"
                    fill="none"
                    stroke="rgba(45,212,191,0.22)"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  {[55, 160, 260, 375, 482, 560].map((x, index) => (
                    <motion.circle
                      key={x}
                      cx={x}
                      cy={[230, 166, 176, 104, 82, 64][index]}
                      r="6"
                      fill="rgb(207,250,254)"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + index * 0.08 }}
                    />
                  ))}
                </svg>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
                <p className="text-sm text-white/48">Equation panel</p>
                <div className="mt-4 rounded-2xl border border-white/10 bg-black/24 p-4 font-mono text-sm leading-7 text-cyan-50/80">
                  L(θ) = 1/n Σ (ŷᵢ - yᵢ)²
                  <br />
                  θₜ₊₁ = θₜ - η∇L(θ)
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
                <div className="flex items-center gap-2 text-sm text-white/48">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  Parameters
                </div>
                <div className="mt-5 space-y-5">
                  {sliders.map((slider) => (
                    <div key={slider.label}>
                      <div className="mb-2 flex justify-between text-xs text-white/45">
                        <span>{slider.label}</span>
                        <span>{slider.value}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-cyan-200/70"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${slider.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5">
                <p className="text-sm text-white/48">Training loss</p>
                <div className="mt-5 flex h-24 items-end gap-2">
                  {bars.map((height, index) => (
                    <motion.div
                      key={`${height}-${index}`}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-blue-400/35 to-cyan-200/80"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.035, duration: 0.45 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
