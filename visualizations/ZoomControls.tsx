"use client";

import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { memo } from "react";

type ZoomControlsProps = {
  onReset: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
};

function ZoomControlsComponent({ onReset, onZoomIn, onZoomOut }: ZoomControlsProps) {
  const controls = [
    { label: "Zoom in", icon: ZoomIn, onClick: onZoomIn },
    { label: "Zoom out", icon: ZoomOut, onClick: onZoomOut },
    { label: "Reset view", icon: RotateCcw, onClick: onReset },
  ];

  return (
    <div className="absolute right-4 top-4 z-10 flex overflow-hidden rounded-2xl border border-white/10 bg-black/32 p-1 backdrop-blur-xl">
      {controls.map((control) => {
        const Icon = control.icon;
        return (
          <button
            key={control.label}
            type="button"
            aria-label={control.label}
            title={control.label}
            onClick={control.onClick}
            className="grid h-9 w-9 place-items-center rounded-xl text-white/62 transition hover:bg-cyan-100/[0.1] hover:text-cyan-50"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

export const ZoomControls = memo(ZoomControlsComponent);
