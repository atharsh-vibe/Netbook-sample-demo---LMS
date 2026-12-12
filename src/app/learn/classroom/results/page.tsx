import { Award, Download, FileText, RefreshCw } from "lucide-react";
import { LearnShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { Badge, Button, StatCard } from "@/components/ui";
import { RESULTS } from "@/lib/data";

const RESULT_STATS = [
  {
    value: "08",
    label: "Results uploaded",
    tone: "orange" as const,
    icon: <FileText size={20} strokeWidth={1.9} />,
  },
  {
    value: "01",
    label: "Re-examinations",
    tone: "blue" as const,
    icon: <RefreshCw size={20} strokeWidth={1.9} />,
  },
  {
    value: "03",
    label: "Passed Courses",
    tone: "green" as const,
    icon: <Award size={20} strokeWidth={1.9} />,
  },
];

export default function ResultsPage() {
  return (
    <>
      <LearnShell active="results" title="Results">
        <h1 className="text-[19px] font-semibold text-body">All Results</h1>

        <div className="mt-5 flex flex-wrap gap-4">
          {RESULT_STATS.map((s) => (
            <StatCard
              key={s.label}
              value={s.value}
              label={s.label}
              tone={s.tone}
              icon={s.icon}
            />
          ))}
        </div>

        <div className="mt-7 overflow-hidden rounded-card border border-line bg-white shadow-card-sm">
          <ul className="divide-y divide-line">
            {RESULTS.map((r) => (
              <li
                key={r.unit}
                className="flex flex-wrap items-center gap-5 px-6 py-4 transition hover:bg-[#fcfdfe]"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[14.5px] font-semibold text-body">
                    {r.unit}
                  </div>
                  <div className="mt-2">
                    <Badge tone={r.tone}>{r.note}</Badge>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[12px] font-semibold tracking-wide text-muted uppercase">
                    Grade
                  </div>
                  <div className="mt-0.5 text-[19px] font-semibold text-body">
                    {r.grade}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-6 rounded-card border border-line bg-white p-7 shadow-card-sm">
          <div>
            <h3 className="text-[15px] font-semibold text-body">
              Overall Grade Achieved
            </h3>
            <div className="mt-2 text-[44px] leading-none font-bold text-body">
              80.63%
            </div>
          </div>

          <div className="ml-auto flex flex-col items-end gap-2">
            <Button size="lg">
              <Download size={16} strokeWidth={2} />
              Download
            </Button>
            <span className="text-[11.5px] text-faint">
              NOTE: Download PDF format
            </span>
          </div>
        </div>
      </LearnShell>

      <FlowBar />
    </>
  );
}
