import { GraphCanvas } from "@/visualizations/GraphCanvas";

export const metadata = {
  title: "TensorVista Playground | Graph Visualization Engine",
  description: "Explore mathematical functions on TensorVista's reusable graph visualization engine.",
};

export default function PlaygroundPage() {
  return (
    <main className="min-h-screen bg-[#090b10] text-white">
      <section className="relative mx-auto flex min-h-screen max-w-[1560px] flex-col px-4 py-8 sm:px-5 lg:px-6">
        <div className="mb-6 flex flex-col justify-between gap-3 rounded-3xl border border-white/10 bg-white/[0.02] px-5 py-4 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/"
              className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-sm font-semibold text-white/80 transition hover:border-white/20 hover:text-white"
            >
              TensorVista
            </a>
            <h1 className="text-lg font-semibold tracking-normal text-white sm:text-xl">
              Graph Visualization Engine
            </h1>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-white/60">
            Type a supported function, pan the plane, and zoom into the shape.
          </p>
        </div>
        <GraphCanvas />
      </section>
    </main>
  );
}
