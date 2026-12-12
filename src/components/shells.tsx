import Link from "next/link";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  GraduationCap,
  LayoutList,
  Plus,
  Search,
  Settings,
  Users,
  Video,
} from "lucide-react";
import { NetbookLogo } from "@/components/brand";
import { Avatar } from "@/components/ui";

/* ================================================================== */
/* Admin panel shell                                                  */
/* ================================================================== */

type AdminNavKey =
  | "all-users"
  | "access-management"
  | "courses-users"
  | "all-courses"
  | "video-estimator"
  | "vendor-management"
  | null;

const ADMIN_NAV: {
  key: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  children?: { key: AdminNavKey; label: string; href: string; dot?: boolean }[];
}[] = [
  {
    key: "users",
    label: "Users",
    icon: <Users size={17} strokeWidth={1.8} />,
    children: [
      { key: "all-users", label: "All Users", href: "/admin/all-courses", dot: true },
      {
        key: "access-management",
        label: "Access Management",
        href: "/admin/all-courses",
      },
    ],
  },
  {
    key: "lms",
    label: "LMS",
    icon: <GraduationCap size={17} strokeWidth={1.8} />,
    children: [
      { key: "courses-users", label: "Courses Users", href: "/admin/courses-users" },
      { key: "all-courses", label: "All Courses", href: "/admin/all-courses", dot: true },
    ],
  },
  {
    key: "video-estimator",
    label: "Video Estimator",
    icon: <Video size={17} strokeWidth={1.8} />,
    href: "/admin/all-courses",
  },
  {
    key: "vendor-management",
    label: "Vendor Management",
    icon: <Settings size={17} strokeWidth={1.8} />,
    href: "/admin/all-courses",
  },
];

export function AdminShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active: AdminNavKey;
}) {
  return (
    <div className="flex min-h-screen bg-white">
      <aside className="flex w-[236px] shrink-0 flex-col border-r border-line bg-white">
        <div className="px-6 pt-6 pb-5">
          <NetbookLogo />
        </div>

        <div className="px-4">
          <div className="flex items-center gap-3 rounded-xl bg-brand-soft px-3 py-2.5">
            <Avatar name="Hudson Alvarez" size={38} />
            <div className="min-w-0">
              <div className="truncate text-[13.5px] font-semibold text-body">
                Hudson Alvarez
              </div>
              <div className="truncate text-[12px] text-muted">Admin</div>
            </div>
          </div>
        </div>

        <nav className="mt-5 flex-1 overflow-y-auto px-4 pb-6">
          {ADMIN_NAV.map((group) => {
            const childActive = group.children?.some((c) => c.key === active);
            const selfActive = group.key === active;
            return (
              <div key={group.key} className="mb-1">
                <div
                  className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] ${
                    selfActive || childActive
                      ? "font-semibold text-brand"
                      : "font-medium text-muted"
                  }`}
                >
                  {group.icon}
                  <span className="flex-1">{group.label}</span>
                  {group.children ? (
                    <ChevronDown size={16} strokeWidth={2} />
                  ) : null}
                </div>

                {group.children ? (
                  <div className="mt-0.5 space-y-0.5 pl-[38px]">
                    {group.children.map((child) => {
                      const on = child.key === active;
                      return (
                        <Link
                          key={child.key}
                          href={child.href}
                          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[13.5px] transition ${
                            on
                              ? "bg-brand-active font-semibold text-brand"
                              : "font-medium text-muted hover:bg-line hover:text-body"
                          }`}
                        >
                          {child.dot ? (
                            <span
                              className={`h-[5px] w-[5px] shrink-0 rounded-full ${
                                on ? "bg-brand" : "bg-brand"
                              }`}
                            />
                          ) : (
                            <span
                              className={`h-[5px] w-[5px] shrink-0 rounded-full ${
                                on ? "bg-brand" : "bg-[#c2ccd4]"
                              }`}
                            />
                          )}
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[56px] shrink-0 items-center justify-between border-b border-line px-8">
          <Link
            href="/"
            className="text-[16px] font-semibold text-brand transition hover:underline"
          >
            Admin Panel
          </Link>
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Search"
              className="text-faint transition hover:text-muted"
            >
              <Search size={18} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              aria-label="Notifications"
              className="text-faint transition hover:text-muted"
            >
              <Bell size={18} strokeWidth={1.8} />
            </button>
          </div>
        </header>

        <main className="min-w-0 flex-1 px-8 py-6">{children}</main>
      </div>
    </div>
  );
}

/* ================================================================== */
/* Learner app shell                                                  */
/* ================================================================== */

export type LearnNavKey =
  | "dashboard"
  | "courses"
  | "online-classes"
  | "results"
  | "calendar"
  | "my-courses"
  | "video-estimator"
  | "vendor-management"
  | null;

const LEARN_NAV: {
  key: string;
  label: string;
  href: string;
  icon?: React.ReactNode;
  children?: { key: LearnNavKey; label: string; href: string }[];
}[] = [
  { key: "dashboard", label: "Dashboard", href: "/learn/dashboard", icon: <LayoutList size={17} strokeWidth={1.7} /> },
  {
    key: "classroom",
    label: "Classroom",
    href: "/learn/classroom/courses",
    icon: <GraduationCap size={17} strokeWidth={1.7} />,
    children: [
      { key: "courses", label: "Courses", href: "/learn/classroom/courses" },
      {
        key: "online-classes",
        label: "Online Classes",
        href: "/learn/classroom/online-classes",
      },
      { key: "results", label: "Results", href: "/learn/classroom/results" },
    ],
  },
  {
    key: "calendar",
    label: "Calendar",
    href: "/learn/calendar",
    icon: <CalendarDays size={17} strokeWidth={1.7} />,
  },
  {
    key: "my-courses",
    label: "My Courses",
    href: "/learn/my-courses",
    icon: <Video size={17} strokeWidth={1.7} />,
  },
  {
    key: "video-estimator",
    label: "Video Estimator",
    href: "/learn/my-courses",
    icon: <Video size={17} strokeWidth={1.7} />,
  },
  {
    key: "vendor-management",
    label: "Vendor Management",
    href: "/learn/my-courses",
    icon: <Settings size={17} strokeWidth={1.7} />,
  },
];

const COURSES_NAV: {
  key: string;
  label: string;
  href: string;
  icon?: React.ReactNode;
  children?: { key: LearnNavKey; label: string; href: string }[];
}[] = [
  {
    key: "video-estimator",
    label: "Video Estimator",
    href: "/learn/my-courses",
    icon: <Video size={17} strokeWidth={1.7} />,
  },
  {
    key: "course",
    label: "Course",
    href: "/learn/my-courses",
    icon: <GraduationCap size={17} strokeWidth={1.7} />,
    children: [
      { key: "my-courses", label: "My Courses", href: "/learn/my-courses" },
    ],
  },
  {
    key: "vendor-management",
    label: "Vendor Management",
    href: "/learn/my-courses",
    icon: <Settings size={17} strokeWidth={1.7} />,
  },
];

export function LearnShell({
  children,
  active,
  title,
  variant = "app",
  headerExtra,
}: {
  children: React.ReactNode;
  active: LearnNavKey;
  title: string;
  /** "app" = learner app nav, "courses" = the My Courses nav from the design. */
  variant?: "app" | "courses";
  headerExtra?: React.ReactNode;
}) {
  const nav =
    variant === "courses"
      ? COURSES_NAV
      : LEARN_NAV.filter((n) =>
          ["dashboard", "classroom", "calendar"].includes(n.key as string),
        );

  return (
    <div className="flex min-h-screen bg-white">
      <aside className="flex w-[196px] shrink-0 flex-col bg-ink px-5 py-6 text-white">
        <NetbookLogo tone="light" size={26} />

        <nav className="mt-9 flex-1 space-y-1">
          {nav.map((item) => {
            const childActive = item.children?.some((c) => c.key === active);
            const on = item.key === active || childActive;
            return (
              <div key={item.key}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13.5px] transition ${
                    on
                      ? "font-semibold text-white"
                      : "font-medium text-white/65 hover:text-white"
                  }`}
                >
                  {item.icon ? (
                    <span className={on ? "text-white" : "text-white/60"}>
                      {item.icon}
                    </span>
                  ) : null}
                  <span className="flex-1">{item.label}</span>
                </Link>

                {item.children ? (
                  <div className="mt-1 space-y-0.5 pl-7">
                    {item.children.map((child) => {
                      const childOn = child.key === active;
                      return (
                        <Link
                          key={child.key}
                          href={child.href}
                          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] transition ${
                            childOn
                              ? "font-semibold text-white"
                              : "font-medium text-white/55 hover:text-white"
                          }`}
                        >
                          <span
                            className={`h-[5px] w-[5px] shrink-0 rounded-full ${
                              childOn ? "bg-white" : "bg-white/45"
                            }`}
                          />
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        {variant === "courses" ? (
          <Link
            href="/learn/course/video-production-101"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-[13px] font-semibold text-white transition hover:bg-white/15"
          >
            <Plus size={15} strokeWidth={2.2} />
            Open course
          </Link>
        ) : null}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[62px] shrink-0 items-center justify-between border-b border-line px-8">
          <h1 className="text-[20px] font-semibold text-body">{title}</h1>
          <div className="flex items-center gap-5">
            {headerExtra}
            <button
              type="button"
              aria-label="Notifications"
              className="text-faint transition hover:text-muted"
            >
              <Bell size={18} strokeWidth={1.8} />
            </button>
          </div>
        </header>

        <main className="min-w-0 flex-1 px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
