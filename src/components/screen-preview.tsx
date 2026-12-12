"use client";

import * as React from "react";
import type { FlowStep } from "@/lib/flow";

/**
 * Renders a live preview of one of the app's own routes inside a scaled
 * iframe, so the deck shows the real screen rather than a screenshot.
 *
 * The scale is measured with a ResizeObserver: a CSS-only `scale(calc(100cqw / 1440))`
 * is invalid because that calc() yields a length, not a number.
 */
export function ScreenPreview({
  step,
  className = "",
  maxHeight = 940,
}: {
  step: FlowStep;
  className?: string;
  maxHeight?: number;
}) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(0.25);
  const previewH = Math.min(step.height, maxHeight);

  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / 1440);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative w-full overflow-hidden rounded-xl border border-line bg-white shadow-card-sm ${className}`}
      style={{ aspectRatio: `1440 / ${previewH}` }}
    >
      <iframe
        title={`${step.title} preview`}
        src={step.route}
        loading="lazy"
        tabIndex={-1}
        className="deck-frame absolute top-0 left-0"
        style={{
          width: 1440,
          height: previewH,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      />
    </div>
  );
}
