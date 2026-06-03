"use client";

import { pointer, scaleLinear, type ScaleLinear } from "d3";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FunctionInput } from "./FunctionInput";
import { FunctionPlot } from "./FunctionPlot";
import { GraphAxes } from "./GraphAxes";
import { GraphGrid } from "./GraphGrid";
import { ZoomControls } from "./ZoomControls";
import { parseFunction, supportedFunctionExamples } from "./functionUtils";

export type GraphView = {
  centerX: number;
  centerY: number;
  unitsPerPixel: number;
};

export type GraphDimensions = {
  width: number;
  height: number;
};

export type GraphScales = {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  xDomain: [number, number];
  yDomain: [number, number];
};

export type ParsedFunction = {
  expression: string;
  evaluate: (x: number) => number;
};

const defaultView: GraphView = {
  centerX: 0,
  centerY: 0,
  unitsPerPixel: 0.055,
};

const examples = supportedFunctionExamples;

export function GraphCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [dimensions, setDimensions] = useState<GraphDimensions>({ width: 960, height: 640 });
  const [view, setView] = useState<GraphView>(defaultView);
  const [expression, setExpression] = useState("sin(x)");

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setDimensions({
        width: Math.max(320, width),
        height: Math.max(420, height),
      });
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const parsedResult = useMemo<{ parsedFunction: ParsedFunction | null; error: string | null }>(() => {
    try {
      return { parsedFunction: parseFunction(expression), error: null };
    } catch (functionError) {
      return {
        parsedFunction: null,
        error: functionError instanceof Error ? functionError.message : "Invalid function.",
      };
    }
  }, [expression]);

  const scales = useMemo<GraphScales>(() => {
    const halfWidthUnits = (dimensions.width * view.unitsPerPixel) / 2;
    const halfHeightUnits = (dimensions.height * view.unitsPerPixel) / 2;
    const xDomain: [number, number] = [view.centerX - halfWidthUnits, view.centerX + halfWidthUnits];
    const yDomain: [number, number] = [view.centerY - halfHeightUnits, view.centerY + halfHeightUnits];

    return {
      xDomain,
      yDomain,
      xScale: scaleLinear().domain(xDomain).range([0, dimensions.width]),
      yScale: scaleLinear().domain(yDomain).range([dimensions.height, 0]),
    };
  }, [dimensions, view]);

  const zoomAt = useCallback((factor: number, anchorPixel?: [number, number]) => {
    setView((current) => {
      const nextUnitsPerPixel = Math.min(0.55, Math.max(0.0035, current.unitsPerPixel * factor));
      const anchorX = anchorPixel?.[0] ?? dimensions.width / 2;
      const anchorY = anchorPixel?.[1] ?? dimensions.height / 2;
      const worldX = current.centerX + (anchorX - dimensions.width / 2) * current.unitsPerPixel;
      const worldY = current.centerY - (anchorY - dimensions.height / 2) * current.unitsPerPixel;

      return {
        centerX: worldX - (anchorX - dimensions.width / 2) * nextUnitsPerPixel,
        centerY: worldY + (anchorY - dimensions.height / 2) * nextUnitsPerPixel,
        unitsPerPixel: nextUnitsPerPixel,
      };
    });
  }, [dimensions]);

  const handleWheel = useCallback(
    (event: React.WheelEvent<SVGSVGElement>) => {
      event.preventDefault();
      const factor = event.deltaY > 0 ? 1.12 : 0.88;
      zoomAt(factor, pointer(event, svgRef.current) as [number, number]);
    },
    [zoomAt],
  );

  const dragState = useRef<{ startX: number; startY: number; view: GraphView } | null>(null);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<SVGSVGElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      dragState.current = { startX: event.clientX, startY: event.clientY, view };
    },
    [view],
  );

  const handlePointerMove = useCallback((event: React.PointerEvent<SVGSVGElement>) => {
    if (!dragState.current) {
      return;
    }

    const dx = event.clientX - dragState.current.startX;
    const dy = event.clientY - dragState.current.startY;
    const startView = dragState.current.view;

    setView({
      centerX: startView.centerX - dx * startView.unitsPerPixel,
      centerY: startView.centerY + dy * startView.unitsPerPixel,
      unitsPerPixel: startView.unitsPerPixel,
    });
  }, []);

  const handlePointerUp = useCallback((event: React.PointerEvent<SVGSVGElement>) => {
    event.currentTarget.releasePointerCapture(event.pointerId);
    dragState.current = null;
  }, []);

  const resetView = useCallback(() => {
    setView(defaultView);
  }, []);

  return (
    <div className="grid min-h-0 flex-1 gap-4 xl:grid-cols-[20rem_minmax(0,1fr)]">
      <aside className="rounded-2xl border border-white/10 bg-[#07101c] p-3">
        <FunctionInput
          expression={expression}
          examples={examples}
          error={parsedResult.error}
          onExpressionChange={setExpression}
        />
        <div className="mt-3 rounded-2xl border border-white/10 bg-[#050811] p-3">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-100/48">Viewport</p>
          <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-white/[0.035] p-2.5">
              <dt className="text-white/42">Center X</dt>
              <dd className="mt-1 font-mono text-white/78">{view.centerX.toFixed(2)}</dd>
            </div>
            <div className="rounded-xl bg-white/[0.035] p-2.5">
              <dt className="text-white/42">Center Y</dt>
              <dd className="mt-1 font-mono text-white/78">{view.centerY.toFixed(2)}</dd>
            </div>
            <div className="rounded-xl bg-white/[0.035] p-2.5">
              <dt className="text-white/42">Scale</dt>
              <dd className="mt-1 font-mono text-white/78">{(1 / view.unitsPerPixel).toFixed(1)}px/u</dd>
            </div>
            <div className="rounded-xl bg-white/[0.035] p-2.5">
              <dt className="text-white/42">Mode</dt>
              <dd className="mt-1 font-mono text-cyan-100/78">Cartesian</dd>
            </div>
          </dl>
        </div>
      </aside>

      <section
        ref={containerRef}
        className="relative min-h-[36rem] overflow-hidden rounded-2xl border border-white/10 bg-[#050811]"
        aria-label="Interactive Cartesian graph"
      >
        <div className="absolute left-4 top-4 z-10 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-white/48 backdrop-blur-xl">
          wheel to zoom · drag to pan
        </div>
        <ZoomControls onReset={resetView} onZoomIn={() => zoomAt(0.82)} onZoomOut={() => zoomAt(1.18)} />
        <svg
          ref={svgRef}
          role="img"
          aria-label={`Graph of ${expression}`}
          className="h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
          viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <GraphGrid dimensions={dimensions} scales={scales} />
          <GraphAxes dimensions={dimensions} scales={scales} />
          {parsedResult.parsedFunction ? (
            <FunctionPlot dimensions={dimensions} parsedFunction={parsedResult.parsedFunction} scales={scales} />
          ) : null}
        </svg>
      </section>
    </div>
  );
}
