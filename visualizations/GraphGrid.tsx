"use client";

import { ticks } from "d3";
import { memo, useMemo } from "react";
import type { GraphDimensions, GraphScales } from "./GraphCanvas";

type GraphGridProps = {
  dimensions: GraphDimensions;
  scales: GraphScales;
};

function GraphGridComponent({ dimensions, scales }: GraphGridProps) {
  const grid = useMemo(() => {
    const xTicks = ticks(scales.xDomain[0], scales.xDomain[1], Math.max(8, Math.floor(dimensions.width / 82)));
    const yTicks = ticks(scales.yDomain[0], scales.yDomain[1], Math.max(8, Math.floor(dimensions.height / 82)));
    const minorXTicks = ticks(scales.xDomain[0], scales.xDomain[1], Math.max(20, Math.floor(dimensions.width / 28)));
    const minorYTicks = ticks(scales.yDomain[0], scales.yDomain[1], Math.max(20, Math.floor(dimensions.height / 28)));

    return { xTicks, yTicks, minorXTicks, minorYTicks };
  }, [dimensions, scales]);

  return (
    <g aria-hidden="true">
      <rect width={dimensions.width} height={dimensions.height} fill="#060811" />
      <g opacity="0.28">
        {grid.minorXTicks.map((tick) => (
          <line
            key={`minor-x-${tick}`}
            x1={scales.xScale(tick)}
            x2={scales.xScale(tick)}
            y1={0}
            y2={dimensions.height}
            stroke="rgba(255,255,255,0.09)"
            strokeWidth={1}
          />
        ))}
        {grid.minorYTicks.map((tick) => (
          <line
            key={`minor-y-${tick}`}
            x1={0}
            x2={dimensions.width}
            y1={scales.yScale(tick)}
            y2={scales.yScale(tick)}
            stroke="rgba(255,255,255,0.09)"
            strokeWidth={1}
          />
        ))}
      </g>
      <g opacity="0.62">
        {grid.xTicks.map((tick) => (
          <line
            key={`major-x-${tick}`}
            x1={scales.xScale(tick)}
            x2={scales.xScale(tick)}
            y1={0}
            y2={dimensions.height}
            stroke="rgba(103,232,249,0.12)"
            strokeWidth={1}
          />
        ))}
        {grid.yTicks.map((tick) => (
          <line
            key={`major-y-${tick}`}
            x1={0}
            x2={dimensions.width}
            y1={scales.yScale(tick)}
            y2={scales.yScale(tick)}
            stroke="rgba(103,232,249,0.12)"
            strokeWidth={1}
          />
        ))}
      </g>
    </g>
  );
}

export const GraphGrid = memo(GraphGridComponent);
