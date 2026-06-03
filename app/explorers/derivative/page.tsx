import { DerivativeExplorer } from "@/visualizations/DerivativeExplorer";

export const metadata = {
    title: "Derivative Explorer | TensorVista",
    description: "Explore a function, see its tangent line, and compare the original curve with the derivative graph.",
};

export default function DerivativePage() {
    return (
        <main className="min-h-screen bg-[#090b10] text-white">
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.22em] text-white/40">Derivative Explorer</p>
                        <h1 className="mt-3 text-4xl font-semibold text-white">Tangent lines and instantaneous slope</h1>
                        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/60">
                            Move the point along the function to inspect the tangent line. The derivative graph updates as a live representation of the instantaneous slope.
                        </p>
                    </div>
                    <a
                        href="/"
                        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/[0.1]"
                    >
                        Back to home
                    </a>
                </div>
                <DerivativeExplorer />
            </section>
        </main>
    );
}
