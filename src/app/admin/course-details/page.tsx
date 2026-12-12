import {
  Check,
  ChevronDown,
  FileText,
  Film,
  Layers,
  Play,
  Trophy,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { CurriculumPanel } from "@/components/course-builder";
import { Badge, Card, StatCard } from "@/components/ui";
import {
  CURRICULUM,
  COURSE_DESCRIPTION,
  COURSE_LEARN,
  COURSE_REQUIREMENTS,
} from "@/lib/data";

const COURSE_STATS = [
  {
    id: "videos",
    value: "04",
    label: (
      <>
        No. Of
        <br />
        Videos
      </>
    ),
    icon: <Film size={20} strokeWidth={1.9} />,
    tone: "orange" as const,
  },
  {
    id: "users",
    value: "20",
    label: (
      <>
        No. Of
        <br />
        Users
      </>
    ),
    icon: <Users size={20} strokeWidth={1.9} />,
    tone: "blue" as const,
  },
  {
    id: "sections",
    value: "10",
    label: (
      <>
        No. of
        <br />
        Sections
      </>
    ),
    icon: <Layers size={20} strokeWidth={1.9} />,
    tone: "green" as const,
  },
  {
    id: "points",
    value: "100",
    label: (
      <>
        Points for
        <br />
        Completions
      </>
    ),
    icon: <Trophy size={20} strokeWidth={1.9} />,
    tone: "red" as const,
  },
  {
    id: "documents",
    value: "05",
    label: (
      <>
        No. Of
        <br />
        Documents
      </>
    ),
    icon: <FileText size={20} strokeWidth={1.9} />,
    tone: "blue" as const,
  },
];

function CourseImage() {
  return (
    <div
      aria-hidden
      className="relative h-[122px] w-[184px] shrink-0 overflow-hidden rounded-xl"
      style={{ background: "linear-gradient(135deg, #4aa3ff 0%, #1b5fbf 100%)" }}
    >
      <span className="absolute inset-0 grid place-items-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 shadow-pop">
          <Play size={19} className="ml-0.5 fill-ink text-ink" strokeWidth={0} />
        </span>
      </span>
      <span className="absolute right-3 bottom-2.5 text-[11px] font-semibold text-white/90">
        Video Production 101
      </span>
    </div>
  );
}

export default function CourseDetailsPage() {
  return (
    <>
      <AdminShell active="all-courses">
        <h1 className="text-[18px] font-semibold text-muted">Course Details</h1>

        <div className="mt-5 flex flex-wrap gap-4">
          {COURSE_STATS.map((s) => (
            <StatCard
              key={s.id}
              value={s.value}
              label={s.label}
              icon={s.icon}
              tone={s.tone}
            />
          ))}
        </div>

        <div className="mt-6 grid gap-6 items-start lg:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)]">
          <div className="min-w-0 space-y-5">
            <Card className="p-6">
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h2 className="text-[21px] leading-8 font-semibold text-body">
                    Video Production 101: Create Corporate &amp; Interview
                    Videos
                  </h2>
                  <p className="mt-2 text-[13px] text-muted">
                    By Hudson Alvarez · Published on 12 Aug 2023 · English
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Badge tone="brand">Video Production</Badge>
                    <Badge>Beginner</Badge>
                    <Badge tone="green">Published</Badge>
                  </div>
                </div>
                <CourseImage />
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-[15px] font-semibold text-body">
                About this course
              </h3>
              <p className="mt-3 text-[13.5px] leading-6 text-muted">
                {COURSE_DESCRIPTION}
              </p>
              <p className="mt-3 text-[13.5px] leading-6 text-muted">
                Working through six hands-on sections you will move from the
                very first frame of a take to a finished, polished video — with
                downloadable notes, shot checklists and practical assignments
                along the way.
              </p>

              <div className="mt-6 border-t border-line pt-5">
                <h3 className="text-[15px] font-semibold text-body">
                  What You’ll Learn
                </h3>
                <ul className="mt-3.5 space-y-3">
                  {COURSE_LEARN.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="text-[13.5px] leading-6 text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <h3 className="text-[15px] font-semibold text-body">
                  Requirements
                </h3>
                <ul className="mt-3.5 space-y-3">
                  {COURSE_REQUIREMENTS.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c6ced5]" />
                      <span className="text-[13.5px] leading-6 text-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand transition hover:underline"
              >
                Show More
                <ChevronDown size={15} strokeWidth={2.2} />
              </button>
            </Card>
          </div>

          <div className="min-w-0">
            <CurriculumPanel sections={CURRICULUM} />
          </div>
        </div>
      </AdminShell>

      <FlowBar />
    </>
  );
}
