"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Grid3x3,
  Monitor,
  Play,
  Printer,
  X,
} from "lucide-react";
import { FLOW, PHASES, type FlowStep } from "@/lib/flow";
import { NetbookLogo } from "@/components/brand";
import { ScreenPreview } from "@/components/screen-preview";

/* ------------------------------------------------------------------ */
/* Flow map                                                           */
/* ------------------------------------------------------------------ */

function FlowMap({ onPick }: { onPick: (index: number) => void }) {
  let running = 0;

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {PHASES.map((phase) => {
        const steps = FLOW.filter((s) => s.phase === phase.id);
        return (
          <section
            key={phase.id}
            className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card-sm"
          >
            <div className="flex items-baseline gap-2">
              <span className="rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-bold tracking-wide text-brand uppercase">
                {steps.length} screens
              </span>
              <h3 className="text-[17px] font-semibold text-body">{phase.label}</h3>
            </div>
            <p className="mt-2 text-[13px] leading-5 text-muted">{phase.caption}</p>

            <ol className="mt-4 space-y-1.5">
              {steps.map((s) => {
                const n = running++;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => onPick(n + 1)}
                      className="group flex w-full items-center gap-3 rounded-lg border border-transparent px-2.5 py-2 text-left transition hover:border-brand-active hover:bg-brand-soft"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-line text-[11px] font-bold text-muted transition group-hover:bg-white group-hover:text-brand">
                        {n + 1}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-body">
                        {s.title}
                      </span>
                      <ArrowRight
                        size={14}
                        className="shrink-0 text-faint opacity-0 transition group-hover:opacity-100"
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Slide bodies                                                       */
/* ------------------------------------------------------------------ */

function CoverSlide({ onStart }: { onStart: () => void }) {
  return (
    <div className="grid min-h-[560px] place-items-center px-6 py-14">
      <div className="max-w-3xl text-center">
        <div className="flex justify-center">
          <NetbookLogo size={40} />
        </div>
        <h1 className="mt-7 text-[42px] leading-[1.1] font-extrabold tracking-tight text-body sm:text-[54px]">
          The whole product,
          <br />
          in one walkthrough.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[16px] leading-7 text-muted">
          Every screen of the netbook LMS — the learner app and the full admin
          course-management flow — stitched into a single continuous journey.
          No Figma access needed.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-6 text-[15px] font-semibold text-white transition hover:bg-brand-dark"
          >
            <Play size={17} strokeWidth={2.2} />
            Start the walkthrough
          </button>
          <a
            href="#screens"
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#dfe3e8] bg-white px-6 text-[15px] font-semibold text-muted transition hover:border-brand hover:text-brand"
          >
            <Grid3x3 size={16} strokeWidth={2} />
            See all {FLOW.length} screens
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13px] text-faint">
          {PHASES.map((p) => (
            <span key={p.id} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {p.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScreenSlide({
  step,
  index,
  onJump,
}: {
  step: FlowStep;
  index: number;
  onJump: (flowIndex: number) => void;
}) {
  const phase = PHASES.find((p) => p.id === step.phase);
  const next = FLOW[index + 1];
  const prev = FLOW[index - 1];

  return (
    <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div>
        <ScreenPreview step={step} />
        <div className="mt-3 flex items-center justify-between text-[12.5px] text-faint">
          <span>
            Live preview · {step.width} × {step.height}
          </span>
          <span className="hidden sm:inline">
            The preview is the real screen — scroll it, or open it full size.
          </span>
        </div>
      </div>

      <aside className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-bold tracking-wide text-brand uppercase">
            {phase?.label}
          </span>
          <span className="text-[12px] text-faint">
            Step {index + 1} / {FLOW.length}
          </span>
        </div>

        <h2 className="mt-3 text-[26px] leading-tight font-bold tracking-tight text-body">
          {step.title}
        </h2>
        <p className="mt-3 text-[14px] leading-6 text-muted">{step.summary}</p>

        <div className="mt-5 rounded-xl border border-line bg-white p-4">
          <div className="text-[11px] font-bold tracking-wide text-faint uppercase">
            What the client does here
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-[14px] font-semibold text-body">
            <ArrowRight size={15} className="text-brand" strokeWidth={2.2} />
            {step.action}
          </div>
        </div>

        <div className="mt-3 text-[12px] text-faint">
          Figma source: <span className="font-mono">{step.figma}</span>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-6">
          <Link
            href={step.route}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand text-[14px] font-semibold text-white transition hover:bg-brand-dark"
          >
            Open full screen
            <ExternalLink size={15} strokeWidth={2} />
          </Link>

          <div className="flex gap-2">
            {prev ? (
              <button
                type="button"
                onClick={() => onJump(index - 1)}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#dfe3e8] bg-white text-[13px] font-semibold text-muted transition hover:border-brand hover:text-brand"
              >
                <ArrowLeft size={14} strokeWidth={2} />
                {prev.short}
              </button>
            ) : null}
            {next ? (
              <button
                type="button"
                onClick={() => onJump(index + 1)}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#dfe3e8] bg-white text-[13px] font-semibold text-muted transition hover:border-brand hover:text-brand"
              >
                {next.short}
                <ArrowRight size={14} strokeWidth={2} />
              </button>
            ) : null}
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Deck                                                               */
/* ------------------------------------------------------------------ */

export function Deck() {
  const [slide, setSlide] = React.useState(0);
  const [showIndex, setShowIndex] = React.useState(false);

  const total = FLOW.length + 2; // cover + flow map + one per screen
  const screenIndex = slide - 2;

  const go = React.useCallback(
    (n: number) => {
      const clamped = Math.max(0, Math.min(total - 1, n));
      setSlide(clamped);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${clamped}`);
      }
    },
    [total],
  );

  React.useEffect(() => {
    // Read the initial slide from the URL hash on the client only. The update
    // is deferred to a microtask so it lands after hydration rather than
    // cascading a render during the effect.
    const initial = Number(window.location.hash.slice(1));
    if (!Number.isNaN(initial) && initial >= 0 && initial < total) {
      queueMicrotask(() => setSlide(initial));
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        go(slide + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        go(slide - 1);
      } else if (e.key === "g" || e.key === "G") {
        setShowIndex((v) => !v);
      } else if (e.key === "Escape") {
        setShowIndex(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slide, total, go]);

  React.useEffect(() => {
    const onHash = () => {
      const n = Number(window.location.hash.slice(1));
      if (!Number.isNaN(n)) setSlide(Math.max(0, Math.min(total - 1, n)));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [total]);

  const current = FLOW[screenIndex];

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f7f8]">
      {/* ---- top bar ---- */}
      <header className="no-print sticky top-0 z-40 flex h-14 shrink-0 items-center gap-4 border-b border-line bg-white px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <NetbookLogo size={26} />
        </Link>
        <span className="hidden h-5 w-px bg-line sm:block" />
        <span className="hidden text-[13px] font-medium text-muted sm:block">
          Product walkthrough
        </span>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/slides"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#dfe3e8] bg-white px-3 text-[13px] font-semibold text-muted transition hover:border-brand hover:text-brand"
          >
            <Printer size={15} strokeWidth={2} />
            <span className="hidden sm:inline">Save as PDF</span>
          </Link>
          <button
            type="button"
            onClick={() => setShowIndex(true)}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#dfe3e8] bg-white px-3 text-[13px] font-semibold text-muted transition hover:border-brand hover:text-brand"
          >
            <Grid3x3 size={15} strokeWidth={2} />
            <span className="hidden sm:inline">All screens</span>
            <span className="font-mono text-[12px] text-faint">{FLOW.length}</span>
          </button>
          <button
            type="button"
            onClick={() => go(slide + 1)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-white transition hover:bg-brand-dark"
          >
            Next
            <ArrowRight size={15} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* ---- progress ---- */}
      <div className="h-[3px] shrink-0 bg-white">
        <div
          className="h-full bg-brand transition-all duration-300"
          style={{ width: `${((slide + 1) / total) * 100}%` }}
        />
      </div>

      {/* ---- stage ---- */}
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-5 py-7">
        {slide === 0 ? (
          <CoverSlide onStart={() => go(1)} />
        ) : slide === 1 ? (
          <div>
            <h2 className="text-[30px] leading-tight font-bold tracking-tight text-body">
              One journey, three phases
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-6 text-muted">
              The design file shipped three disconnected prototype flows. Here
              they are one continuous path: the client signs in as a learner,
              works through the app, then switches to the admin panel and
              manages the courses — with nothing to sign in to between.
            </p>
            <div className="mt-7">
              <FlowMap onPick={(n) => go(n + 1)} />
            </div>
          </div>
        ) : current ? (
          <ScreenSlide
            step={current}
            index={screenIndex}
            onJump={(flowIndex) => go(flowIndex + 2)}
          />
        ) : null}
      </main>

      {/* ---- footer nav ---- */}
      <footer className="no-print sticky bottom-0 z-40 flex h-14 shrink-0 items-center gap-4 border-t border-line bg-white px-5">
        <button
          type="button"
          onClick={() => go(slide - 1)}
          disabled={slide === 0}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#dfe3e8] bg-white px-3 text-[13px] font-semibold text-muted transition hover:border-brand hover:text-brand disabled:opacity-40 disabled:hover:border-[#dfe3e8] disabled:hover:text-muted"
        >
          <ArrowLeft size={15} strokeWidth={2} />
          Back
        </button>

        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-body">
            {slide === 0
              ? "Cover"
              : slide === 1
                ? "The unified flow"
                : current?.title}
          </div>
          <div className="text-[12px] text-faint">
            Slide {slide + 1} of {total}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {PHASES.map((p) => {
            const first = FLOW.findIndex((s) => s.phase === p.id);
            const count = FLOW.filter((s) => s.phase === p.id).length;
            const target = first === -1 ? 1 : first + 2;
            const on = slide >= target && slide < target + count;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => go(target)}
                title={p.label}
                className={`h-2 rounded-full transition-all ${
                  on ? "w-6 bg-brand" : "w-2 bg-line hover:bg-faint"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => go(slide + 1)}
          disabled={slide === total - 1}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-white transition hover:bg-brand-dark disabled:opacity-40"
        >
          Next
          <ArrowRight size={15} strokeWidth={2} />
        </button>
      </footer>

      {/* ---- index overlay ---- */}
      {showIndex ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-6 backdrop-blur-sm"
          onClick={() => setShowIndex(false)}
        >
          <div
            className="my-8 w-full max-w-5xl rounded-2xl bg-white p-6 shadow-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-[19px] font-semibold text-body">
                All {FLOW.length} screens
              </h3>
              <button
                type="button"
                onClick={() => setShowIndex(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-faint transition hover:bg-line hover:text-muted"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {PHASES.map((p) => (
                <div key={p.id}>
                  <div className="mb-2 text-[11px] font-bold tracking-wide text-brand uppercase">
                    {p.label}
                  </div>
                  <div className="space-y-1">
                    {FLOW.filter((s) => s.phase === p.id).map((s) => {
                      const idx = FLOW.indexOf(s);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setShowIndex(false);
                            go(idx + 2);
                          }}
                          className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition hover:bg-brand-soft"
                        >
                          <span className="w-5 shrink-0 text-right font-mono text-[11px] text-faint">
                            {idx + 1}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-body">
                            {s.title}
                          </span>
                          <Monitor size={13} className="shrink-0 text-faint" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <span className="sr-only" aria-live="polite">
        {`Slide ${slide + 1} of ${total}`}
      </span>
    </div>
  );
}
