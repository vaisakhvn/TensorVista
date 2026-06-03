"use client";

import { motion } from "framer-motion";
import { Eye, MousePointer2, Sparkles } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const reasons = [
  {
    icon: Eye,
    title: "Learn Visually",
    description: "Replace static diagrams with systems that reveal structure, movement, and causality.",
  },
  {
    icon: MousePointer2,
    title: "Experiment Interactively",
    description: "Tune parameters and immediately see how mathematical decisions change model behavior.",
  },
  {
    icon: Sparkles,
    title: "Understand Deeply",
    description: "Connect formulas, geometry, and intuition until advanced concepts stop feeling opaque.",
  },
];

export function WhyTensorVista() {
  return (
    <section className="px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why TensorVista"
          title="Designed for the moment ideas become clear"
          description="TensorVista is built for learners who want rigorous understanding without losing the beauty of the underlying systems."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.article
                key={reason.title}
                className="rounded-3xl border border-white/10 bg-white/[0.035] p-7"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] text-cyan-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-7 text-xl font-semibold text-white">{reason.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/54">{reason.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
