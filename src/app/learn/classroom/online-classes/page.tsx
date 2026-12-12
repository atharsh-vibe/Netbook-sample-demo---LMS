import { Clock, User, Video } from "lucide-react";
import { LearnShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { Badge } from "@/components/ui";
import { ONLINE_CLASSES } from "@/lib/data";

export default function OnlineClassesPage() {
  return (
    <>
      <LearnShell active="online-classes" title="Online Classes">
        <div className="grid gap-6 xl:grid-cols-2">
          {ONLINE_CLASSES.map((c) => (
            <article
              key={`${c.unit}-${c.tutor}`}
              className="rounded-card border border-line bg-white p-6 shadow-card-sm transition hover:shadow-card"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-[16px] leading-6 font-semibold text-body">
                    {c.unit}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-muted">
                    <span className="inline-flex items-center gap-2">
                      <User size={15} strokeWidth={1.8} className="text-faint" />
                      {c.tutor}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Clock size={15} strokeWidth={1.8} className="text-faint" />
                      {c.when}
                    </span>
                  </div>
                </div>

                {c.live ? (
                  <Badge tone="green">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1f9d6b]" />
                    Live
                  </Badge>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-line px-3 py-1 text-[11.5px] font-semibold tracking-wide text-muted uppercase">
                    <Clock size={13} strokeWidth={2} />
                    {c.note}
                  </span>
                )}
              </div>

              <div className="mt-5 rounded-xl border border-line bg-[#fafbfc] p-4">
                <div className="flex items-center gap-2 text-[12px] font-semibold tracking-wide text-muted uppercase">
                  <Video size={15} strokeWidth={1.9} className="text-brand" />
                  Google Meet joining info
                </div>
                <div className="mt-2.5 font-mono text-[13px] leading-6 break-all text-body">
                  Video call link:{" "}
                  <span className="text-brand">{c.link}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </LearnShell>

      <FlowBar />
    </>
  );
}
