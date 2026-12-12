import Link from "next/link";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { NetbookLogo } from "@/components/brand";
import { FlowBar } from "@/components/flow-bar";
import { Badge } from "@/components/ui";
import { COURSE_DESCRIPTION, CURRICULUM } from "@/lib/data";

const COURSE_HREF = "/learn/course/video-production-101";

/** The section whose lessons are open for watching. */
const OPEN_SECTION = "Section 2 : Camera 101";

/** The lesson being played. */
const ACTIVE_SUBSECTION = "3. Types of Shots You Need to Know";

function Curriculum() {
  return (
    <aside className="min-w-0 flex-1">
      <div className="rounded-card border border-line bg-white shadow-card-sm">
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
          <h2 className="text-[15px] font-semibold text-body">
            Course curriculum
          </h2>
          <span className="text-[12.5px] text-muted">6 sections</span>
        </div>

        <div className="divide-y divide-line">
          {CURRICULUM.map((section) => {
            const open = section.title === OPEN_SECTION;
            return (
              <div key={section.title} className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="text-[13.5px] font-semibold text-body">
                    {section.title}
                  </span>
                  {section.points ? (
                    <Badge tone="neutral">{section.points}</Badge>
                  ) : null}
                </div>

                <ul className="mt-3 space-y-1">
                  {section.subsections.map((sub) => {
                    const active = sub.title === ACTIVE_SUBSECTION;
                    const row = (
                      <>
                        <Play
                          size={13}
                          strokeWidth={2}
                          className={
                            active
                              ? "shrink-0 fill-brand text-brand"
                              : "shrink-0 text-faint"
                          }
                        />
                        <span className="min-w-0 flex-1 truncate">{sub.title}</span>
                        <span className="shrink-0 text-[12px] text-faint">
                          {sub.duration}
                        </span>
                      </>
                    );

                    const rowClass = `flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] transition ${
                      active
                        ? "bg-brand-soft font-semibold text-brand"
                        : open
                          ? "text-body hover:bg-line"
                          : "text-muted"
                    }`;

                    return (
                      <li key={sub.title}>
                        {open ? (
                          <Link href={COURSE_HREF} className={rowClass}>
                            {row}
                          </Link>
                        ) : (
                          <div className={rowClass}>{row}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

export default function LessonPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        <header className="flex h-[64px] items-center justify-between border-b border-line px-8">
          <Link href={COURSE_HREF} aria-label="netbook home">
            <NetbookLogo size={26} />
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/learn/my-courses"
              className="text-[13.5px] font-semibold text-body transition hover:text-brand"
            >
              My Courses
            </Link>
            <span className="text-[13px] text-muted">3% completed</span>
            <span className="text-[13px] text-muted">0/6 Sections Completed</span>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-[1400px] gap-8 px-8 py-8">
          <div className="min-w-0 flex-[1.85]">
            <h1 className="text-[20px] font-semibold text-body">
              {ACTIVE_SUBSECTION}
            </h1>

            <div className="mt-5 overflow-hidden rounded-card border border-line bg-ink shadow-card">
              <div className="relative aspect-video w-full bg-ink">
                <span className="absolute inset-0 grid place-items-center">
                  <span className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white/95 shadow-pop">
                    <Play size={28} className="ml-1 fill-ink text-ink" strokeWidth={0} />
                  </span>
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#151515] px-5 py-3.5">
                <Link
                  href={COURSE_HREF}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3.5 py-2 text-[13px] font-semibold text-white/85 transition hover:border-white/40 hover:bg-white/5"
                >
                  <ArrowLeft size={15} strokeWidth={2} />
                  Previous
                </Link>

                <Link
                  href={COURSE_HREF}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-brand-dark"
                >
                  Next
                  <ArrowRight size={15} strokeWidth={2} />
                </Link>
              </div>
            </div>

            <h3 className="mt-7 text-[15px] font-semibold text-body">
              Description
            </h3>
            <p className="mt-2 max-w-[760px] text-[14px] leading-7 text-muted">
              {COURSE_DESCRIPTION}
            </p>
          </div>

          <Curriculum />
        </div>
      </div>

      <FlowBar />
    </>
  );
}
