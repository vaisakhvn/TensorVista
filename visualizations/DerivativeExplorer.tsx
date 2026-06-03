"use client";

import { line, scaleLinear } from "d3";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FunctionInput } from "./FunctionInput";
import { FunctionPlot } from "./FunctionPlot";
import { GraphAxes } from "./GraphAxes";
import { GraphGrid } from "./GraphGrid";
import { parseFunction, supportedFunctionExamples, type ParsedFunction } from "./functionUtils";

const defaultView = {
    xDomain: [-6, 6] as [number, number],
    yDomain: [-5, 10] as [number, number],
};

function approximateDerivative(f: ParsedFunction, x: number) {
    const h = 1e-4;
    const y1 = f.evaluate(x + h);
    const y0 = f.evaluate(x - h);
    return Number.isFinite(y1) && Number.isFinite(y0) ? (y1 - y0) / (2 * h) : Number.NaN;
}

export function DerivativeExplorer() {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [dimensions, setDimensions] = useState({ width: 940, height: 540 });
    const [expression, setExpression] = useState("x^2");
    const [xPosition, setXPosition] = useState(1);

    useEffect(() => {
        const element = containerRef.current;
        if (!element) return;

        const observer = new ResizeObserver(([entry]) => {
            const { width } = entry.contentRect;
            setDimensions({ width: Math.max(420, width), height: 540 });
        });

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const parsedResult = useMemo(() => {
        try {
            return { parsedFunction: parseFunction(expression), error: null };
        } catch (error) {
            return {
                parsedFunction: null,
                error: error instanceof Error ? error.message : "Invalid function.",
            };
        }
    }, [expression]);

    const derivativeFunction = useMemo(() => {
        if (!parsedResult.parsedFunction) return null;
        return {
            expression: `d/dx ${parsedResult.parsedFunction.expression}`,
            evaluate: (x: number) => approximateDerivative(parsedResult.parsedFunction, x),
        };
    }, [parsedResult.parsedFunction]);

    const mainScales = useMemo(() => {
        return {
            xDomain: defaultView.xDomain,
            yDomain: defaultView.yDomain,
            xScale: scaleLinear().domain(defaultView.xDomain).range([0, dimensions.width]),
            yScale: scaleLinear().domain(defaultView.yDomain).range([dimensions.height * 0.52, 0]),
        };
    }, [dimensions.width]);

    const derivativeScales = useMemo(() => {
        return {
            xDomain: defaultView.xDomain,
            yDomain: [-8, 8] as [number, number],
            xScale: scaleLinear().domain(defaultView.xDomain).range([0, dimensions.width]),
            yScale: scaleLinear().domain([-8, 8]).range([dimensions.height * 0.4, 0]),
        };
    }, [dimensions.width]);

    const tangentData = useMemo(() => {
        if (!parsedResult.parsedFunction || !Number.isFinite(xPosition)) return null;
        const y0 = parsedResult.parsedFunction.evaluate(xPosition);
        const slope = approximateDerivative(parsedResult.parsedFunction, xPosition);
        if (!Number.isFinite(y0) || !Number.isFinite(slope)) return null;

        const linePoints = [
            { x: xPosition - 4, y: y0 + slope * (-4) },
            { x: xPosition + 4, y: y0 + slope * 4 },
        ];

        const pathGenerator = line<{ x: number; y: number }>()
            .x((point) => mainScales.xScale(point.x))
            .y((point) => mainScales.yScale(point.y));

        return { path: pathGenerator(linePoints), slope, y0 };
    }, [mainScales, parsedResult.parsedFunction, xPosition]);

    const pointValue = useMemo(() => {
        if (!parsedResult.parsedFunction || !Number.isFinite(xPosition)) return null;
        const y0 = parsedResult.parsedFunction.evaluate(xPosition);
        const slope = derivativeFunction?.evaluate(xPosition);
        return {
            y0: Number.isFinite(y0) ? y0 : null,
            slope: Number.isFinite(slope) ? slope : null,
        };
    }, [derivativeFunction, parsedResult.parsedFunction, xPosition]);

    return (
        <div ref={containerRef} className="grid gap-8 xl:grid-cols-[22rem_minmax(0,1fr)]">
            <aside className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 text-white/70">
                <div className="space-y-5">
                    <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-white/40">Function</p>
                        <h2 className="mt-2 text-2xl font-semibold text-white">Derivative lab</h2>
                    </div>
                    <FunctionInput
                        expression={expression}
                        examples={supportedFunctionExamples}
                        error={parsedResult.error}
                        onExpressionChange={setExpression}
                    />
                    <div className="rounded-2xl border border-white/10 bg-[#050611] p-4">
                        <p className="text-xs uppercase tracking-[0.22em] text-white/40">Point of tangency</p>
                        <div className="mt-3 flex items-center gap-3 text-sm text-white/70">
                            <label className="flex w-full flex-col gap-2">
                                <span>x₀</span>
                                <input
                                    type="range"
                                    min={-5}
                                    max={5}
                                    step={0.1}
                                    value={xPosition}
                                    onChange={(event) => setXPosition(Number(event.target.value))}
                                    className="h-3 w-full cursor-pointer appearance-none rounded-full bg-white/10"
                                />
                            </label>
                            <span className="min-w-[4rem] text-right font-mono text-white">{xPosition.toFixed(2)}</span>
                        </div>
                        <div className="mt-4 space-y-3 text-sm leading-6 text-white/60">
                            <div>
                                <p className="text-[0.72rem] uppercase tracking-[0.22em] text-white/40">f(x₀)</p>
                                <p className="mt-1 font-mono text-white">{pointValue && typeof pointValue.y0 === "number" ? pointValue.y0.toFixed(3) : "–"}</p>
                            </div>
                            <div>
                                <p className="text-[0.72rem] uppercase tracking-[0.22em] text-white/40">f&apos;(x₀)</p>
                                <p className="mt-1 font-mono text-white">{pointValue && typeof pointValue.slope === "number" ? pointValue.slope.toFixed(3) : "–"}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#050611] p-4 text-sm leading-7 text-white/60">
                        <p className="font-semibold text-white">How this works</p>
                        <p className="mt-3">
                            The tangent line is the instantaneous slope at x₀. The derivative graph shows how that slope varies across the domain.
                        </p>
                    </div>
                </div>
            </aside>

            <div className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-[#050611] p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.22em] text-white/40">Function plot</p>
                            <h2 className="mt-2 text-2xl font-semibold text-white">y = {expression}</h2>
                        </div>
                        <p className="text-sm text-white/60">Drag or scroll inside the plot to explore.</p>
                    </div>
                    <div className="mt-5 overflow-hidden rounded-3xl border border-white/10 bg-[#060811]">
                        <svg viewBox={`0 0 ${dimensions.width} ${dimensions.height * 0.52}`} className="w-full">
                            <GraphGrid dimensions={{ width: dimensions.width, height: dimensions.height * 0.52 }} scales={mainScales} />
                            <GraphAxes dimensions={{ width: dimensions.width, height: dimensions.height * 0.52 }} scales={mainScales} />
                            {parsedResult.parsedFunction ? (
                                <FunctionPlot
                                    dimensions={{ width: dimensions.width, height: dimensions.height * 0.52 }}
                                    parsedFunction={parsedResult.parsedFunction}
                                    scales={mainScales}
                                />
                            ) : null}
                            {tangentData?.path ? (
                                <g>
                                    <path
                                        d={tangentData.path}
                                        fill="none"
                                        stroke="rgba(255,255,255,0.7)"
                                        strokeWidth={2}
                                        strokeDasharray="8 6"
                                    />
                                    <circle
                                        cx={mainScales.xScale(xPosition)}
                                        cy={mainScales.yScale(tangentData.y0)}
                                        r={5}
                                        fill="#ffffff"
                                    />
                                </g>
                            ) : null}
                        </svg>
                    </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#050611] p-5">
                    <div>
                        <p className="text-sm uppercase tracking-[0.22em] text-white/40">Derivative graph</p>
                        <h2 className="mt-2 text-2xl font-semibold text-white">f&apos;(x)</h2>
                    </div>
                    <div className="mt-5 overflow-hidden rounded-3xl border border-white/10 bg-[#060811]">
                        <svg viewBox={`0 0 ${dimensions.width} ${dimensions.height * 0.4}`} className="w-full">
                            <GraphGrid dimensions={{ width: dimensions.width, height: dimensions.height * 0.4 }} scales={derivativeScales} />
                            <GraphAxes dimensions={{ width: dimensions.width, height: dimensions.height * 0.4 }} scales={derivativeScales} />
                            {derivativeFunction ? (
                                <FunctionPlot
                                    dimensions={{ width: dimensions.width, height: dimensions.height * 0.4 }}
                                    parsedFunction={derivativeFunction}
                                    scales={derivativeScales}
                                />
                            ) : null}
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
}
