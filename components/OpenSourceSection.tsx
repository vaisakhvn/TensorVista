import { SectionHeader } from "./SectionHeader";

export function OpenSourceSection() {
    return (
        <section id="open-source" className="px-5 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SectionHeader
                    eyebrow="Open source"
                    title="A collaborative educational project"
                    description="TensorVista is built as a learning resource rather than a product pitch. Every visualization is designed to explain models and methods clearly."
                />

                <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
                        <p className="text-sm text-white/60">
                            TensorVista is a research-style platform for experimenting with mathematical and machine learning concepts.
                            It is intended to support learners, educators, and researchers who want precise interactive visualizations without the noise of marketing messaging.
                        </p>
                        <div className="mt-6 space-y-4 text-sm leading-7 text-white/60">
                            <p>
                                The platform is open source and emphasizes transparency, reproducibility, and hands-on intuition. Every module is a lab, not a checklist.
                            </p>
                            <p>
                                Built for study and exploration, TensorVista highlights clean diagrams, explicit controls, and clear explanations so you can focus on the mathematics.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
                        <p className="text-sm uppercase tracking-[0.22em] text-white/40">Get involved</p>
                        <ul className="mt-6 space-y-3 text-sm leading-7 text-white/60">
                            <li>Source code available for study and extension.</li>
                            <li>Modules designed to be open and composable.</li>
                            <li>Contributions focus on clarity, correctness, and pedagogy.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
