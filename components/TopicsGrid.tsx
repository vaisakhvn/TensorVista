"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const topics = ["Calculus", "Linear Algebra", "Probability", "Optimization", "Neural Networks", "Transformers"];

export function TopicsGrid() {
  return (
    <section id="topics" className="px-5 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Learning map"
          title="Topics built for active exploration"
          description="Move from equations to mental models with guided visual modules across the foundations of modern AI."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, index) => (
            <motion.article
              key={topic}
              className="gradient-border group relative overflow-hidden rounded-3xl bg-white/[0.035] p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.01 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.12),transparent_34%),radial-gradient(circle_at_90%_80%,rgba(96,165,250,0.12),transparent_36%)] opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="relative">
                <p className="font-mono text-sm text-cyan-100/50">0{index + 1}</p>
                <h3 className="mt-8 text-xl font-semibold text-white">{topic}</h3>
                <p className="mt-3 text-sm leading-6 text-white/50">
                  Interactive lessons, live controls, and visual proofs for durable understanding.
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
