"use client";

import { motion } from "framer-motion";
import { BrainCircuit, ChartSpline, Grid3X3, Network } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const features = [
  {
    icon: BrainCircuit,
    title: "Neural Network Playground",
    description: "Build layered models and watch activations, weights, and decision boundaries evolve in real time.",
  },
  {
    icon: ChartSpline,
    title: "Gradient Descent Visualizer",
    description: "Trace loss landscapes, step sizes, and convergence behavior with clean interactive controls.",
  },
  {
    icon: Grid3X3,
    title: "Linear Algebra Explorer",
    description: "See vector spaces, eigenvectors, matrix transforms, and projections as living geometry.",
  },
  {
    icon: Network,
    title: "Transformer Attention Maps",
    description: "Inspect token relationships, attention heads, and sequence flow without losing the bigger picture.",
  },
];

export function Features() {
  return (
    <section id="playground" className="relative px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Core systems"
          title="A playground for mathematical intuition"
          description="Every module is designed to make a difficult concept visible, adjustable, and precise."
        />

        <motion.div
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                className="group glass-panel rounded-3xl p-6 transition duration-300 hover:border-cyan-200/28 hover:shadow-[0_24px_90px_rgba(45,212,191,0.12)]"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -6 }}
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-200/18 bg-cyan-200/[0.07] text-cyan-100 transition group-hover:bg-cyan-200/12">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/54">{feature.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
