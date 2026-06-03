import { SectionHeader } from "./SectionHeader";

const notes = [
    {
        title: "How derivatives reveal slope and change",
        description: "A concise guide to understanding instantaneous rate of change with geometric intuition and animated practice.",
    },
    {
        title: "Optimization from calculus to gradient descent",
        description: "Explore the connection between classical optimization and descending loss surfaces in machine learning.",
    },
    {
        title: "What makes a visualization educational",
        description: "Design principles for interactive diagrams that help learners develop deep, not superficial, understanding.",
    },
];

export function ResearchNotes() {
    return (
        <section id="notes" className="px-5 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <SectionHeader
                    eyebrow="Research notes"
                    title="Short articles for technical understanding"
                    description="Readable explanations bridge the gap between mathematical notation and the behavior you see in the visualization lab."
                />

                <div className="mt-14 grid gap-6 md:grid-cols-3">
                    {notes.map((note) => (
                        <article key={note.title} className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
                            <h3 className="text-xl font-semibold text-white">{note.title}</h3>
                            <p className="mt-4 text-sm leading-7 text-white/60">{note.description}</p>
                            <a
                                href="#"
                                className="mt-6 inline-flex text-sm font-medium text-cyan-100 transition hover:text-cyan-50"
                            >
                                Read note
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
