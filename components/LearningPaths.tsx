import { SectionHeader } from "./SectionHeader";

const tracks = [
    {
        label: "Mathematics",
        items: ["Functions", "Derivatives", "Integrals", "Optimization"],
    },
    {
        label: "Machine Learning",
        items: ["Linear Regression", "Gradient Descent", "Neural Networks", "Transformers"],
    },
];

export function LearningPaths() {
    return (
        <section id="learning" className="px-5 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SectionHeader
                    eyebrow="Learning paths"
                    title="Track a path from concept to intuition"
                    description="Structured explorations help you move from basic mathematics to applied machine learning with clarity and hands-on interaction."
                />

                <div className="mt-14 grid gap-6 md:grid-cols-2">
                    {tracks.map((track) => (
                        <article key={track.label} className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
                            <p className="text-sm uppercase tracking-[0.22em] text-white/40">{track.label}</p>
                            <h3 className="mt-3 text-2xl font-semibold text-white">{track.label}</h3>
                            <ul className="mt-6 space-y-3 text-sm leading-7 text-white/60">
                                {track.items.map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-200/80" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
