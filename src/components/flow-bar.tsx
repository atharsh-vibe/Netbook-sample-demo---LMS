"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import { FLOW, PHASES, stepIndex } from "@/lib/flow";

/**
 * The persistent "you are here in the single unified flow" bar.
 *
 * Every screen in the app carries one of these, so a client can walk the
 * entire journey forward and back without ever losing the thread — this is
 * what turns the three separate prototype flows into one.
 */
export function FlowBar({ route }: { route?: string }) {
  const pathname = usePathname();
  const current = route ?? pathname;
  const index = stepIndex(current);

  if (index === -1) return null;

  const step = FLOW[index];
  const prev = index > 0 ? FLOW[index - 1] : undefined;
  const next = index < FLOW.length - 1 ? FLOW[index + 1] : undefined;
  const phase = PHASES.find((p) => p.id === step.phase);
  const pct = ((index + 1) / FLOW.length) * 100;

  return (
    <div className="no-print sticky bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur">
      <div className="h-[2px] w-full bg-line">
        <div
          className="h-full bg-brand transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 px-5 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 text-[13px] font-semibold text-muted transition hover:text-brand"
        >
          <LayoutGrid size={16} strokeWidth={2} />
          All screens
        </Link>

        <span className="h-5 w-px bg-line" />

        <div className="min-w-0">
          <div className="truncate text-[13.5px] font-semibold text-body">
            {step.title}
          </div>
          <div className="truncate text-[11.5px] text-faint">
            Step {index + 1} of {FLOW.length} · {phase?.label}
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {prev ? (
            <Link
              href={prev.route}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#dfe3e8] bg-white px-3 text-[13px] font-semibold text-muted transition hover:border-brand hover:text-brand"
            >
              <ArrowLeft size={15} strokeWidth={2} />
              <span className="hidden sm:inline">Back</span>
            </Link>
          ) : null}

          {next ? (
            <Link
              href={next.route}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-white transition hover:bg-brand-dark"
            >
              <span className="hidden sm:inline">Next: {next.short}</span>
              <span className="sm:hidden">Next</span>
              <ArrowRight size={15} strokeWidth={2} />
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-[13px] font-semibold text-white transition hover:bg-[#262626]"
            >
              Restart
              <ArrowRight size={15} strokeWidth={2} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
