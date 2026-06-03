"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="px-5 py-24 sm:px-6 lg:px-8">
      <motion.div
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-cyan-100/14 bg-white/[0.045] px-6 py-16 text-center shadow-[0_0_120px_rgba(45,212,191,0.09)] sm:px-12"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(45,212,191,0.18),transparent_40%),radial-gradient(circle_at_12%_100%,rgba(96,165,250,0.12),transparent_34%)]" />
        <div className="relative">
          <h2 className="text-3xl font-semibold tracking-normal text-white sm:text-5xl">Start Exploring AI Visually</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/58">
            Enter a focused workspace where models, equations, and intuition update together.
          </p>
          <motion.a
            href="/playground"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-cyan-100 px-6 py-3 text-sm font-semibold text-[#041014] shadow-[0_0_38px_rgba(103,232,249,0.28)]"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Open Playground
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
