"use client";

import { line } from "d3";
import { memo, useMemo } from "react";
import type { GraphDimensions, GraphScales, ParsedFunction } from "./GraphCanvas";

type FunctionPlotProps = {
  dimensions: GraphDimensions;
  parsedFunction: ParsedFunction;
  scales: GraphScales;
};

type PlotPoint = {
  x: number;
  y: number;
};

const maxVisibleMagnitude = 1_000_000;

function FunctionPlotComponent({ dimensions, parsedFunction, scales }: FunctionPlotProps) {
  const segments = useMemo(() => {
    const sampleCount = Math.min(1800, Math.max(420, Math.floor(dimensions.width * 1.45)));
    const [xMin, xMax] = scales.xDomain;
    const ySpan = scales.yDomain[1] - scales.yDomain[0];
    const discontinuityThreshold = ySpan * 0.72;
    const builtSegments: PlotPoint[][] = [];
    let currentSegment: PlotPoint[] = [];
    let previousY: number | null = null;

    for (let index = 0; index <= sampleCount; index += 1) {
      const x = xMin + ((xMax - xMin) * index) / sampleCount;
      const y = parsedFunction.evaluate(x);
      const isValid = Number.isFinite(y) && Math.abs(y) < maxVisibleMagnitude;
      const isDiscontinuous = previousY !== null && Math.abs(y - previousY) > discontinuityThreshold;

      if (!isValid || isDiscontinuous) {
        if (currentSegment.length > 1) {
          builtSegments.push(currentSegment);
        }
        currentSegment = [];
        previousY = isValid ? y : null;
        continue;
      }

      currentSegment.push({ x, y });
      previousY = y;
    }

    if (currentSegment.length > 1) {
      builtSegments.push(currentSegment);
    }

    return builtSegments;
  }, [dimensions.width, parsedFunction, scales.xDomain, scales.yDomain]);

  const pathGenerator = useMemo(
    () =>
      line<PlotPoint>()
        .x((point) => scales.xScale(point.x))
        .y((point) => scales.yScale(point.y)),
    [scales],
  );

  return (
    <g>
      {segments.map((segment, index) => {
        const path = pathGenerator(segment);
        return path ? (
          <g key={`${parsedFunction.expression}-${index}`}>
            <path d={path} fill="none" stroke="rgba(103,232,249,0.28)" strokeWidth={3} strokeLinecap="round" />
            <path
              d={path}
              fill="none"
              stroke="rgb(103,232,249)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
            />
          </g>
        ) : null;
      })}
    </g>
  );
}

export const FunctionPlot = memo(FunctionPlotComponent);
