import Link from "next/link";
import { Play } from "lucide-react";
import { LearnShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { ProgressBar } from "@/components/ui";
import { MY_COURSES } from "@/lib/data";

function CourseArt({ tone }: { tone: number }) {
  const palettes = [
    ["#4aa3ff", "#1b5fbf"],
    ["#e84393", "#7b2d8b"],
    ["#2fb8a6", "#1b6b73"],
    ["#f2a33c", "#b3601a"],
  ];
  const [a, b] = palettes[tone % palettes.length];
  return (
    <div
      aria-hidden
      className="relative flex h-[150px] items-center justify-center overflow-hidden rounded-t-card"
      style={{ background: `linear-gradient(135deg, ${a} 0%, ${b} 100%)` }}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-pop">
        <Play size={22} className="ml-1 fill-ink text-ink" strokeWidth={0} />
      </span>
    </div>
  );
}

export default function MyCoursesPage() {
  return (
    <>
      <LearnShell active="my-courses" title="My Courses" variant="courses">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {MY_COURSES.map((c) => (
            <article
              key={c.title}
              className="overflow-hidden rounded-card border border-line bg-white shadow-card-sm transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <Link href="/learn/course/video-production-101">
                <CourseArt tone={c.tone} />
              </Link>

              <div className="p-5">
                <h3 className="line-clamp-2 text-[15px] leading-6 font-semibold text-body">
                  {c.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[12.5px] leading-5 text-faint">
                  {c.description}
                </p>

                <div className="mt-5">
                  <ProgressBar value={c.progress} />
                  <div className="mt-2 text-[11.5px] font-bold tracking-wide text-muted uppercase">
                    {c.progress}% Completed
                  </div>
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
