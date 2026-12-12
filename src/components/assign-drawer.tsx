import Link from "next/link";
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronRight,
  CircleUser,
  Film,
  Filter,
  Search,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import {
  Avatar,
  Button,
  Checkbox,
  Field,
  Input,
  KebabButton,
  Pagination,
  StatCard,
  Table,
  Td,
  Th,
  Thumbnail,
} from "@/components/ui";
import {
  ADMIN_STATS,
  ASSIGNABLE_COURSES,
  COURSE_USERS,
  LEARNERS,
} from "@/lib/data";

/**
 * The four "assign a course to a learner" screens share two pieces: the
 * Courses Users page they sit on top of, and the drawer that walks an admin
 * through picking a learner and then a course. Both live here so the four
 * routes stay one-liners and can never drift apart.
 *
 *   /admin/assign-courses              -> stage "form"    (empty pickers)
 *   /admin/assign-courses/user         -> stage "users"   (learner list)
 *   /admin/assign-courses/user/course  -> stage "courses" (course list)
 *   /admin/assign-courses/confirm      -> stage "confirm" (done)
 */

/* ------------------------------------------------------------------ */
/* Shared data                                                        */
/* ------------------------------------------------------------------ */

const STAT_ICONS = {
  orange: <Film size={20} strokeWidth={1.9} />,
  blue: <Users size={20} strokeWidth={1.9} />,
  green: <CircleUser size={20} strokeWidth={1.9} />,
  red: <Users size={20} strokeWidth={1.9} />,
};

/** The learner the flow settles on. */
const CHOSEN_USER = LEARNERS[0];

/** The course the flow confirms — the Figma label, truncated as designed. */
const CHOSEN_COURSE = "Cinematography Course - Foundation of cou…";

const DRAWER_STEPS = ["User", "Course", "Confirm"] as const;

/** Two-word label shown inside the 64x44 course thumbnail. */
function shortLabel(title: string) {
  return title.split(" ").slice(0, 2).join(" ");
}

/* ------------------------------------------------------------------ */
/* The Courses Users page                                              */
/* ------------------------------------------------------------------ */

/**
 * The Courses Users screen: counters, the filter/sort toolbar and the
 * course table. It is the page itself on /admin/courses-users, and the
 * dimmed backdrop behind the assign-course drawer.
 */
export function CoursesUsersScreen() {
  return (
    <>
      <h1 className="text-[18px] font-semibold text-muted">LMS : Courses Users</h1>

      <div className="mt-5 flex flex-wrap gap-4">
        {ADMIN_STATS.map((s) => (
          <StatCard
            key={s.label}
            value={s.value}
            label={s.label}
            tone={s.tone}
            icon={STAT_ICONS[s.tone]}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2 text-[13.5px] text-muted">
          <Filter size={16} strokeWidth={1.8} className="text-faint" />
          Filter by:
          <span className="inline-flex items-center gap-1 font-semibold text-body">
            All
            <ChevronDown size={14} strokeWidth={2} className="text-faint" />
          </span>
        </span>

        <span className="inline-flex items-center gap-2 text-[13.5px] text-muted">
          <ArrowUpDown size={16} strokeWidth={1.8} className="text-faint" />
          Sort By:
          <span className="inline-flex items-center gap-1 font-semibold text-body">
            Most Recent
            <ChevronDown size={14} strokeWidth={2} className="text-faint" />
          </span>
        </span>

        <div className="ml-auto flex items-center gap-3">
          <Link href="/admin/assign-courses">
            <Button size="sm">
              <UserPlus size={16} strokeWidth={2.2} />
              Assign Course
            </Button>
          </Link>
        </div>
      </div>

      <Table className="mt-4">
        <thead>
          <tr>
            <Th className="w-12">
              <Checkbox aria-label="Select all courses" />
            </Th>
            <Th>Image</Th>
            <Th>Course Name</Th>
            <Th>Description</Th>
            <Th className="text-right">No. Of Users</Th>
            <Th className="text-right">No. Of Videos</Th>
            <Th className="text-right">No. Of Documents</Th>
            <Th className="w-16 text-right">Actions</Th>
          </tr>
        </thead>
        <tbody>
          {COURSE_USERS.map((c, i) => (
            <tr key={`${c.title}-${i}`} className="transition hover:bg-[#fcfdfe]">
              <Td>
                <Checkbox aria-label={`Select ${c.title}`} />
              </Td>
              <Td>
                <Thumbnail label={shortLabel(c.title)} tone={c.tone} />
              </Td>
              <Td>
                <Link
                  href="/admin/courses-users/user"
                  className="font-medium text-body transition hover:text-brand"
                >
                  {c.title}
                </Link>
              </Td>
              <Td className="text-muted">{c.description}</Td>
              <Td className="text-right text-muted">{c.users}</Td>
              <Td className="text-right text-muted">{c.videos}</Td>
              <Td className="text-right text-muted">{c.docs}</Td>
              <Td className="text-right">
                <KebabButton />
              </Td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* The assign-course drawer                                           */
/* ------------------------------------------------------------------ */

export type AssignStage = "form" | "users" | "courses" | "confirm";

/**
 * The right-hand drawer that walks an admin through assigning a course.
 * `stage` decides what the panel shows; the page behind stays visible and
 * dimmed so the admin never loses their place.
 */
export function AssignDrawer({ stage }: { stage: AssignStage }) {
  return (
    <div className="fixed inset-0 z-30">
      <div className="absolute inset-0 bg-[#111111]/45" aria-hidden />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Assign New Course"
        className="absolute top-0 right-0 flex h-[calc(100%_-_62px)] w-[520px] flex-col rounded-l-2xl border-l border-line bg-white shadow-pop"
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-7 py-5">
          <div className="min-w-0">
            <h2 className="text-[20px] font-semibold text-body">
              Assign New Course
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              Give a learner access to a course in your library.
            </p>
          </div>
          <Link
            href="/admin/courses-users"
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-faint transition hover:bg-line hover:text-muted"
          >
            <X size={18} strokeWidth={2} />
          </Link>
        </header>

        <Stepper current={STAGE_STEP[stage]} />

        <div className="flex-1 overflow-y-auto px-7 py-6">{STAGE_BODY[stage]}</div>

        <footer className="border-t border-line px-7 py-5">{STAGE_FOOTER[stage]}</footer>
      </aside>
    </div>
  );
}

/* --- stage helpers --------------------------------------------------- */

const STAGE_STEP: Record<AssignStage, number> = {
  form: 0,
  users: 0,
  courses: 1,
  confirm: 2,
};

function Stepper({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-[#fafbfc] px-7 py-3">
      {DRAWER_STEPS.map((s, i) => (
        <span key={s} className="flex items-center gap-2">
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
              i === current
                ? "bg-brand text-white"
                : i < current
                  ? "bg-brand-soft text-brand"
                  : "bg-line text-faint"
            }`}
          >
            {i < current ? <Check size={11} strokeWidth={3.2} /> : i + 1}
          </span>
          <span
            className={`text-[12.5px] font-semibold ${
              i === current ? "text-brand" : "text-faint"
            }`}
          >
            {s}
          </span>
          {i < DRAWER_STEPS.length - 1 ? (
            <span className="mx-1 h-px w-4 bg-line" />
          ) : null}
        </span>
      ))}
    </div>
  );
}

/** The learner card reused by the picker, the course list and the receipt. */
function ChosenUserCard() {
  return (
    <div className="flex h-12 items-center gap-3 rounded-[10px] border border-line bg-[#fafbfc] px-3.5">
      <Avatar name={CHOSEN_USER.name} size={30} />
      <div className="min-w-0">
        <div className="truncate text-[14px] font-semibold text-body">
          {CHOSEN_USER.name}
        </div>
        <div className="truncate text-[12px] text-muted">{CHOSEN_USER.email}</div>
      </div>
      <Check
        size={16}
        strokeWidth={2.4}
        className="ml-auto shrink-0 text-brand"
      />
    </div>
  );
}

/** A select-like control that mirrors the form inputs in the design. */
function SelectLike({
  children,
  as = "div",
  href,
}: {
  children: React.ReactNode;
  as?: "div" | "link";
  href?: string;
}) {
  const className =
    "flex h-11 w-full items-center justify-between gap-2 rounded-[10px] border border-[#dfe3e8] bg-white px-3.5 text-[14px] text-faint transition";

  if (as === "link" && href) {
    return (
      <Link href={href} className={`${className} hover:border-brand hover:bg-brand-soft/50`}>
        <span className="truncate">{children}</span>
        <ChevronDown size={16} strokeWidth={2} className="shrink-0 text-faint" />
      </Link>
    );
  }

  return (
    <div className={className}>
      <span className="truncate">{children}</span>
      <ChevronDown size={16} strokeWidth={2} className="shrink-0 text-faint" />
    </div>
  );
}

/* --- stage bodies ---------------------------------------------------- */

const STAGE_BODY: Record<AssignStage, React.ReactNode> = {
  form: (
    <div className="space-y-6">
      <Field label="User Name">
        <SelectLike as="link" href="/admin/assign-courses/user">
          Select user from the list
        </SelectLike>
      </Field>

      <Field label="Course Name">
        <SelectLike>Select feature from the list</SelectLike>
      </Field>

      <div className="rounded-card border border-line bg-[#fafbfc] p-4">
        <div className="text-[13px] font-semibold text-body">Two quick steps</div>
        <ol className="mt-2.5 space-y-2 text-[12.5px] leading-5 text-muted">
          <li className="flex items-start gap-2.5">
            <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-bold text-brand">
              1
            </span>
            Pick the learner who gets the course.
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-bold text-brand">
              2
            </span>
            Pick the course to assign to them.
          </li>
        </ol>
      </div>
    </div>
  ),

  users: (
    <div className="space-y-5">
      <Field label="User Name">
        <ChosenUserCard />
      </Field>

      <Field label="Search user">
        <div className="relative">
          <Search
            size={16}
            strokeWidth={1.8}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-faint"
          />
          <Input placeholder="Search by name or email" className="pl-9" />
        </div>
      </Field>

      <div className="overflow-hidden rounded-card border border-line">
        {LEARNERS.map((l) => (
          <Link
            key={l.email}
            href="/admin/assign-courses/user/course"
            className="flex items-center gap-3 border-b border-line px-4 py-3 transition last:border-b-0 hover:bg-brand-soft"
          >
            <Avatar name={l.name} size={36} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold text-body">
                {l.name}
              </span>
              <span className="block truncate text-[12px] text-muted">{l.email}</span>
            </span>
            <ChevronRight
              size={16}
              strokeWidth={2}
              className="shrink-0 text-faint"
            />
          </Link>
        ))}
      </div>
    </div>
  ),

  courses: (
    <div className="space-y-5">
      <Field label="User Name">
        <ChosenUserCard />
      </Field>

      <Field label="Course Name">
        <div className="overflow-hidden rounded-card border border-line">
          {ASSIGNABLE_COURSES.map((c, i) => (
            <Link
              key={c}
              href="/admin/assign-courses/confirm"
              className={`flex items-center gap-3 border-b border-line px-4 py-3.5 transition last:border-b-0 ${
                i === 0 ? "bg-brand-soft" : "hover:bg-brand-soft/60"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  i === 0
                    ? "border-brand bg-brand text-white"
                    : "border-[#cfd6dd] bg-white text-transparent"
                }`}
              >
                <Check size={12} strokeWidth={3.2} />
              </span>
              <span
                className={`min-w-0 flex-1 truncate text-[13.5px] ${
                  i === 0 ? "font-semibold text-brand" : "font-medium text-body"
                }`}
              >
                {c}
              </span>
            </Link>
          ))}
        </div>
      </Field>

      <p className="text-[12.5px] text-faint">Select feature from the list</p>
    </div>
  ),

  confirm: (
    <div className="space-y-5">
      <Field label="User Name">
        <ChosenUserCard />
      </Field>

      <Field label="Course Name">
        <div className="flex h-12 items-center gap-3 rounded-[10px] border border-line bg-[#fafbfc] px-3.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf7f2] text-[#1f9d6b]">
            <Check size={16} strokeWidth={2.6} />
          </span>
          <span className="min-w-0 truncate text-[14px] font-medium text-body">
            {CHOSEN_COURSE}
          </span>
        </div>
      </Field>

      <div className="flex items-start gap-3 rounded-card border border-[#bfe6d5] bg-[#eaf7f2] p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1f9d6b] text-white">
          <Check size={22} strokeWidth={3} />
        </span>
        <div className="min-w-0">
          <div className="text-[15px] font-semibold text-[#146c4c]">
            Course assigned successfully
          </div>
          <p className="mt-1 text-[13px] leading-5 text-[#2f7a60]">
            {CHOSEN_COURSE} is now assigned to {CHOSEN_USER.name}.
          </p>
        </div>
      </div>
    </div>
  ),
};

/* --- stage footers --------------------------------------------------- */

const STAGE_FOOTER: Record<AssignStage, React.ReactNode> = {
  form: (
    <div className="flex items-center justify-end gap-3">
      <Link href="/admin/courses-users">
        <Button variant="ghost">Cancel</Button>
      </Link>
      <Link href="/admin/assign-courses/user" className="flex-1">
        <Button full>
          <UserPlus size={16} strokeWidth={2.2} />
          Select User
        </Button>
      </Link>
    </div>
  ),

  users: (
    <p className="text-right text-[12.5px] text-faint">
      Choose a learner to continue.
    </p>
  ),

  courses: (
    <p className="text-right text-[12.5px] text-faint">
      Choose a course to continue.
    </p>
  ),

  confirm: (
    <div className="flex items-center justify-end gap-3">
      <Link href="/admin/assign-courses">
        <Button variant="outline">Assign Another</Button>
      </Link>
      <Link href="/admin/all-courses">
        <Button>
          Back to All Courses
        </Button>
      </Link>
    </div>
  ),
};
