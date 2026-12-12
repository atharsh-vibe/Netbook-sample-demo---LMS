import Link from "next/link";
import {
  Activity,
  ChevronDown,
  FileUp,
  Film,
  LogOut,
  Play,
  User,
  Users,
  Video,
} from "lucide-react";
import { LearnShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { Avatar, ProgressBar, SectionHeading, StatCard } from "@/components/ui";
import { LEARNER_STATS, MY_COURSES, RECENT_ACTIVITY } from "@/lib/data";

const STAT_ICONS = {
  orange: <Film size={20} strokeWidth={1.9} />,
  blue: <Users size={20} strokeWidth={1.9} />,
  green: <Video size={20} strokeWidth={1.9} />,
  red: <FileUp size={20} strokeWidth={1.9} />,
};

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

/** The account menu, shown open on top of the learner dashboard. */
function AccountMenu() {
  return (
    <div className="relative">
      <button
        type="button"
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition hover:bg-line"
      >
        <Avatar name="Jon Snow" size={30} />
        <span className="text-[13.5px] font-semibold text-body">Jon Snow</span>
        <ChevronDown size={15} strokeWidth={2} className="text-faint" />
      </button>

      <div className="absolute top-[calc(100%+10px)] right-0 z-30 w-[252px] overflow-hidden rounded-xl border border-line bg-white shadow-pop">
        <div className="border-b border-line px-4 py-3.5">
          <div className="text-[14px] font-semibold text-body">Jon Snow</div>
          <div className="mt-0.5 text-[12.5px] text-muted">jonsnow@gmail.com</div>
        </div>

        <div className="py-1.5">
          <Link
            href="/learn/profile/details"
            className="flex items-center gap-3 px-4 py-2.5 text-[13.5px] font-medium text-body transition hover:bg-line"
          >
            <User size={16} strokeWidth={1.8} className="text-faint" />
            My Profile
          </Link>
          <Link
            href="/learn/login"
            className="flex items-center gap-3 px-4 py-2.5 text-[13.5px] font-medium text-body transition hover:bg-line"
          >
            <LogOut size={16} strokeWidth={1.8} className="text-faint" />
            Logout
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <>
      <LearnShell active="dashboard" title="Dashboard" headerExtra={<AccountMenu />}>
        <h1 className="text-[19px] font-semibold text-body">All Courses</h1>

        <div className="mt-5 flex flex-wrap gap-4">
          {LEARNER_STATS.map((s) => (
            <StatCard
              key={s.label}
              value={s.value}
              label={s.label}
              tone={s.tone}
              icon={STAT_ICONS[s.tone]}
            />
          ))}
        </div>

        <section className="mt-7">
          <SectionHeading
            title="Recents"
            action={
              <Link
                href="/learn/classroom/results"
                className="text-[13px] font-semibold text-brand transition hover:underline"
              >
                See All
              </Link>
            }
          />

          <div className="mt-3 overflow-hidden rounded-card border border-line bg-white shadow-card-sm">
            <ul className="divide-y divide-line">
              {RECENT_ACTIVITY.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-[#fcfdfe]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Activity size={15} strokeWidth={2} />
                  </span>
                  <span className="text-[13.5px] leading-5 text-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-7">
          <SectionHeading
            title="My Courses"
            action={
              <Link
                href="/learn/my-courses"
                className="text-[13px] font-semibold text-brand transition hover:underline"
              >
                See All
              </Link>
            }
          />

          <div className="mt-3 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {MY_COURSES.map((c) => (
              <article
                key={c.title}
                className="overflow-hidden rounded-card border border-line bg-white shadow-card-sm transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <Link href="/learn/course/video-production-101">
                  <CourseArt tone={c.tone} />
                </Link>

                <div className="p-5">
                  <Link href="/learn/course/video-production-101">
                    <h3 className="line-clamp-2 text-[15px] leading-6 font-semibold text-body transition hover:text-brand">
                      {c.title}
                    </h3>
                  </Link>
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
        </section>
      </LearnShell>

      <FlowBar />
    </>
  );
}
