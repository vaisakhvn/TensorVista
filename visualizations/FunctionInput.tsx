"use client";

import { memo, useCallback } from "react";
import type { ChangeEvent } from "react";

type FunctionInputProps = {
  error: string | null;
  examples: string[];
  expression: string;
  onExpressionChange: (expression: string) => void;
};

function FunctionInputComponent({ error, examples, expression, onExpressionChange }: FunctionInputProps) {
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onExpressionChange(event.target.value);
    },
    [onExpressionChange],
  );

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-100/48">Function</p>
          <h2 className="mt-1.5 text-lg font-semibold text-white">Plot expression</h2>
        </div>
        <span className="rounded-full border border-cyan-100/15 bg-cyan-100/[0.06] px-2.5 py-1 text-xs text-cyan-50/64">
          live
        </span>
      </div>

      <label htmlFor="function-expression" className="mt-5 block text-sm text-white/56">
        y =
      </label>
      <input
        id="function-expression"
        value={expression}
        onChange={handleChange}
        spellCheck={false}
        className="mt-2 w-full rounded-xl border border-white/12 bg-black/30 px-3.5 py-3 font-mono text-base text-white outline-none transition placeholder:text-white/28 focus:border-cyan-100/38 focus:ring-4 focus:ring-cyan-200/10"
        placeholder="sin(x)"
      />
      {error ? <p className="mt-3 text-sm leading-6 text-red-200/78">{error}</p> : null}

      <div className="mt-5">
        <p className="text-sm text-white/48">Supported functions</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => onExpressionChange(example)}
              className="rounded-lg border border-white/10 bg-white/[0.045] px-2.5 py-1.5 font-mono text-xs text-white/62 transition hover:border-cyan-100/28 hover:bg-cyan-100/[0.08] hover:text-cyan-50"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/18 p-3">
        <p className="text-sm font-medium text-white/72">Reusable engine</p>
        <p className="mt-2 text-sm leading-6 text-white/44">
          Shared viewport, scales, grid, axes, and plotting layers for future visualization modules.
        </p>
      </div>
    </div>
  );
}

export const FunctionInput = memo(FunctionInputComponent);
