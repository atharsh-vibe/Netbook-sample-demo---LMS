"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { FLOW, PHASES } from "@/lib/flow";
import { NetbookLogo } from "@/components/brand";
import { ScreenPreview } from "@/components/screen-preview";

/**
 * A print-optimised deck: every screen, one per page, ready for
 * "Save as PDF". The interactive version lives at `/`.
 */
export default function SlidesPage() {
  return (
    <div className="bg-white">
      <div className="no-print sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-line bg-white/95 px-5 backdrop-blur">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-muted transition hover:text-brand"
        >
          <ArrowLeft size={15} strokeWidth={2} />
          Interactive deck
        </Link>
        <NetbookLogo size={24} />
        <span className="text-[13px] text-muted">— printable slides</span>
        <button
          type="button"
          onClick={() => window.print()}
          className="ml-auto inline-flex h-9 items-center gap-2 rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-white transition hover:bg-brand-dark"
        >
          <Printer size={15} strokeWidth={2} />
          Save as PDF
        </button>
      </div>

      <div className="mx-auto max-w-[1180px] px-6 py-8">
        {/* Cover */}
        <section className="slide-page flex min-h-[560px] flex-col items-center justify-center text-center">
          <NetbookLogo size={40} />
          <h1 className="mt-6 text-[40px] leading-tight font-extrabold tracking-tight text-body">
            The whole product,
            <br />
            in one walkthrough.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-6 text-muted">
            Every screen of the netbook LMS — the learner app and the full admin
            course-management flow — as one continuous journey.
          </p>
          <div className="mt-8 flex gap-6 text-[12.5px] text-faint">
            {PHASES.map((p) => (
              <span key={p.id}>{p.label}</span>
            ))}
          </div>
        </section>

        {/* Flow map */}
        <section className="slide-page pt-10">
          <h2 className="text-[28px] font-bold tracking-tight text-body">
            One journey, three phases
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {PHASES.map((phase) => (
              <div
                key={phase.id}
                className="rounded-2xl border border-line bg-white p-5"
              >
                <div className="text-[11px] font-bold tracking-wide text-brand uppercase">
                  {phase.label}
                </div>
                <p className="mt-2 text-[12.5px] leading-5 text-muted">
                  {phase.caption}
                </p>
                <ol className="mt-3 space-y-1">
                  {FLOW.filter((s) => s.phase === phase.id).map((s) => {
                    const n = FLOW.indexOf(s) + 1;
                    return (
                      <li
                        key={s.id}
                        className="flex items-center gap-2.5 text-[12.5px] text-body"
                      >
                        <span className="w-5 text-right font-mono text-[11px] text-faint">
                          {n}
                        </span>
                        {s.title}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* One slide per screen */}
        {FLOW.map((step, i) => (
          <section key={step.id} className="slide-page pt-8">
            <div className="slide-inner">
              <div className="mb-3 flex items-baseline gap-3">
                <span className="font-mono text-[12px] text-faint">
                  {String(i + 1).padStart(2, "0")} / {FLOW.length}
                </span>
                <h3 className="text-[22px] font-bold tracking-tight text-body">
                  {step.title}
                </h3>
                <span className="text-[12px] text-faint">
                  {PHASES.find((p) => p.id === step.phase)?.label}
                </span>
              </div>
              <p className="mb-4 max-w-3xl text-[13px] leading-5 text-muted">
                {step.summary}
              </p>
              <ScreenPreview step={step} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
