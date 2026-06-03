"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const explorers = [
    {
        title: "Derivative Explorer",
        description: "Inspect a function, move the tangent point, and compare the original curve with its derivative in real time.",
        href: "/explorers/derivative",
        previewPath: "M14 40 C30 20, 70 20, 86 40",
    },
    {
        title: "Integral Explorer",
        description: "Visualize area under a curve and how accumulation relates to the original function.",
        href: "/playground",
        previewPath: "M14 56 C30 36, 70 48, 86 26",
    },
    {
        title: "Gradient Descent Explorer",
        description: "Follow loss trajectories and parameter updates on a simplified optimization surface.",
        href: "/playground",
        previewPath: "M14 52 C30 38, 50 30, 70 26 S90 18, 106 14",
    },
    {
        title: "Neural Network Explorer",
        description: "Connect architecture, activations, and decision boundaries through layered model visualizations.",
        href: "/playground",
        previewPath: "M14 52 C34 18, 66 18, 86 52",
    },
    {
        title: "Attention Explorer",
        description: "Study attention patterns and token relationships with a focused, hands-on interface.",
        href: "/playground",
        previewPath: "M14 32 C34 40, 66 20, 86 28",
    },
];

export function FeaturedExplorers() {
    return (
        <section id="explorers" className="px-5 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SectionHeader
                    eyebrow="Featured explorers"
                    title="The core interactive modules"
                    description="Explore a curated set of visualization laboratories that make mathematical ideas tangible and experimentable."
                />

                <div className="mt-14 grid gap-6 xl:grid-cols-2">
                    {explorers.map((explorer) => (
                        <motion.article
                            key={explorer.title}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.45 }}
                            className="rounded-3xl border border-white/10 bg-white/[0.02] p-6"
                        >
                            <div>
                                <p className="text-sm uppercase tracking-[0.22em] text-white/40">Explorer</p>
                                <h3 className="mt-3 text-2xl font-semibold text-white">{explorer.title}</h3>
                            </div>

                            <p className="mt-5 text-sm leading-7 text-white/60">{explorer.description}</p>

                            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-[#050611] p-4">
                                <svg viewBox="0 0 120 64" className="h-24 w-full" aria-hidden="true">
                                    <path
                                        d={explorer.previewPath}
                                        fill="none"
                                        stroke="rgba(103,232,249,0.72)"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                    <circle cx="40" cy="36" r="3.5" fill="rgba(255,255,255,0.95)" />
                                </svg>
                            </div>

                            <a
                                href={explorer.href}
                                className="mt-6 inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/[0.08]"
                            >
                                Open explorer
                            </a>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
