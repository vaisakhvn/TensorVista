"use client";

import { motion } from "framer-motion";
import { GraphCanvas } from "@/visualizations/GraphCanvas";

export function Hero() {
  return (
    <section className="px-5 pt-28 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-sm uppercase tracking-[0.24em] text-white/40">Interactive visualization lab</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl">
            TensorVista
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Interactive visualizations for mathematics, machine learning, and artificial intelligence.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/55">
            Explore concepts through simulation, experimentation, and visual intuition.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="/explorers/derivative"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/[0.12]"
            >
              Open Derivative Explorer
            </a>
            <a
              href="/playground"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              Open Graph Lab
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: "easeOut" }}
          className="rounded-3xl border border-white/10 bg-[#050611] p-5 shadow-sm"
        >
          <div className="rounded-3xl border border-white/10 bg-[#060811] p-4">
            <GraphCanvas />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
