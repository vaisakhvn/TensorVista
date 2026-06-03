"use client";

import { ticks } from "d3";
import { memo, useMemo } from "react";
import type { GraphDimensions, GraphScales } from "./GraphCanvas";

type GraphAxesProps = {
  dimensions: GraphDimensions;
  scales: GraphScales;
};

function GraphAxesComponent({ dimensions, scales }: GraphAxesProps) {
  const axisData = useMemo(() => {
    const xTicks = ticks(scales.xDomain[0], scales.xDomain[1], Math.max(6, Math.floor(dimensions.width / 120)));
    const yTicks = ticks(scales.yDomain[0], scales.yDomain[1], Math.max(6, Math.floor(dimensions.height / 100)));
    return { xTicks, yTicks };
  }, [dimensions, scales]);

  const xAxisY = scales.yScale(0);
  const yAxisX = scales.xScale(0);
  const clampedXAxisY = Math.min(dimensions.height - 22, Math.max(22, xAxisY));
  const clampedYAxisX = Math.min(dimensions.width - 32, Math.max(32, yAxisX));

  return (
    <g>
      <line
        x1={0}
        x2={dimensions.width}
        y1={xAxisY}
        y2={xAxisY}
        stroke="rgba(255,255,255,0.55)"
        strokeWidth={1.4}
      />
      <line
        x1={yAxisX}
        x2={yAxisX}
        y1={0}
        y2={dimensions.height}
        stroke="rgba(255,255,255,0.55)"
        strokeWidth={1.4}
      />
      {axisData.xTicks.map((tick) => (
        <g key={`x-label-${tick}`}>
          <line
            x1={scales.xScale(tick)}
            x2={scales.xScale(tick)}
            y1={xAxisY - 4}
            y2={xAxisY + 4}
            stroke="rgba(255,255,255,0.38)"
          />
          {tick !== 0 ? (
            <text
              x={scales.xScale(tick)}
              y={clampedXAxisY + 18}
              fill="rgba(255,255,255,0.45)"
              fontSize="11"
              textAnchor="middle"
            >
              {Number.isInteger(tick) ? tick : tick.toFixed(1)}
            </text>
          ) : null}
        </g>
      ))}
      {axisData.yTicks.map((tick) => (
        <g key={`y-label-${tick}`}>
          <line
            x1={yAxisX - 4}
            x2={yAxisX + 4}
            y1={scales.yScale(tick)}
            y2={scales.yScale(tick)}
            stroke="rgba(255,255,255,0.38)"
          />
          {tick !== 0 ? (
            <text
              x={clampedYAxisX - 10}
              y={scales.yScale(tick) + 4}
              fill="rgba(255,255,255,0.45)"
              fontSize="11"
              textAnchor="end"
            >
              {Number.isInteger(tick) ? tick : tick.toFixed(1)}
            </text>
          ) : null}
        </g>
      ))}
      <text x={dimensions.width - 18} y={clampedXAxisY - 10} fill="rgba(103,232,249,0.62)" fontSize="12">
        x
      </text>
      <text x={clampedYAxisX + 10} y={18} fill="rgba(103,232,249,0.62)" fontSize="12">
        y
      </text>
    </g>
  );
}

export const GraphAxes = memo(GraphAxesComponent);
