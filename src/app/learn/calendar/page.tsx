import { CalendarDays, ChevronDown, ChevronRight, Video } from "lucide-react";
import { LearnShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { CALENDAR_EVENTS, CALENDAR_UNITS } from "@/lib/data";

/** Monday → Sunday, matching a European week. */
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** April 2023 starts on a Saturday, so the first row has five empty cells. */
const LEADING_BLANKS = 5;

/** The live sessions that fall inside April 2023. */
const EVENT_DAYS = new Set([26, 28]);

function CalendarGrid() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="-ml-px overflow-hidden border-b border-line">
      <div className="grid grid-cols-7">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="border-l border-line py-3 text-center text-[11.5px] font-semibold tracking-wide text-muted uppercase"
          >
            {d}
          </div>
        ))}

        {Array.from({ length: LEADING_BLANKS }).map((_, i) => (
          <div key={`blank-${i}`} className="border-t border-l border-line" />
        ))}

        {days.map((d) => {
          const hasEvent = EVENT_DAYS.has(d);
          return (
            <div
              key={d}
              className="flex h-[74px] flex-col items-center justify-center gap-1.5 border-t border-l border-line"
            >
              <span
                className={`text-[13.5px] ${
                  hasEvent ? "font-semibold text-brand" : "text-body"
                }`}
              >
                {d}
              </span>
              {hasEvent ? (
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              ) : (
                <span className="h-1.5 w-1.5" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function CalendarPage() {
  return (
    <>
      <LearnShell active="calendar" title="Calendar">
        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)_300px]">
          {/* Course units */}
          <aside className="h-fit rounded-card border border-line bg-white p-5 shadow-card-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <CalendarDays size={16} strokeWidth={1.9} />
              </span>
              <h3 className="text-[14px] leading-5 font-semibold text-body">
                {CALENDAR_UNITS[0]}
              </h3>
            </div>

            <ul className="mt-4 space-y-0.5">
              {CALENDAR_UNITS.slice(1).map((unit) => (
                <li key={unit}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] text-muted transition hover:bg-line hover:text-body"
                  >
                    <ChevronRight
                      size={14}
                      strokeWidth={2}
                      className="shrink-0 text-faint"
                    />
                    <span className="truncate">{unit}</span>
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#dfe3e8] px-3 py-1.5 text-[12.5px] font-semibold text-brand transition hover:border-brand hover:bg-brand-soft"
            >
              <ChevronDown size={14} strokeWidth={2} />
              Expand All
            </button>
          </aside>

          {/* Month grid */}
          <section className="rounded-card border border-line bg-white p-6 shadow-card-sm">
            <div className="flex items-center justify-center gap-10">
              <span className="text-[13px] font-medium text-faint">
                March 2023
              </span>
              <span className="text-[20px] font-semibold text-body">
                April 2023
              </span>
              <span className="text-[13px] font-medium text-faint">May 2023</span>
            </div>

            <div className="mt-5">
              <CalendarGrid />
            </div>
          </section>

          {/* Events schedule */}
          <aside className="h-fit rounded-card border border-line bg-white p-5 shadow-card-sm">
            <h3 className="text-[15px] font-semibold text-body">
              Events Schedule
            </h3>

            <ul className="mt-4 space-y-4">
              {CALENDAR_EVENTS.map((e) => (
                <li
                  key={`${e.date}-${e.person}`}
                  className="rounded-xl border border-line p-4 transition hover:shadow-card-sm"
                >
                  <div className="text-[11.5px] font-semibold tracking-wide text-brand uppercase">
                    {e.date}
                  </div>
                  <div className="mt-2 text-[14px] font-semibold text-body">
                    {e.title}
                  </div>
                  <div className="mt-1 text-[13px] text-muted">{e.person}</div>
                  <div className="mt-2.5 flex items-center gap-2 text-[12.5px] text-faint">
                    <Video size={14} strokeWidth={1.8} />
                    {e.venue}
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </LearnShell>

      <FlowBar />
    </>
  );
}
