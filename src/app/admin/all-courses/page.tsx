import Link from "next/link";
import {
  ArrowUpDown,
  ChevronDown,
  CircleUser,
  Film,
  Filter,
  Plus,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import {
  Button,
  Checkbox,
  KebabButton,
  Pagination,
  StatCard,
  Table,
  Td,
  Th,
  Thumbnail,
} from "@/components/ui";
import { ADMIN_COURSES, ADMIN_STATS } from "@/lib/data";

const STAT_ICONS = {
  orange: <Film size={20} strokeWidth={1.9} />,
  blue: <Users size={20} strokeWidth={1.9} />,
  green: <CircleUser size={20} strokeWidth={1.9} />,
  red: <Users size={20} strokeWidth={1.9} />,
};

export default function AllCoursesPage() {
  return (
    <>
      <AdminShell active="all-courses">
        <h1 className="text-[18px] font-semibold text-muted">LMS : All Courses</h1>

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
            <Link href="/admin/create-course">
              <Button size="sm">
                <Plus size={16} strokeWidth={2.2} />
                Create Course
              </Button>
            </Link>
            <Link href="/admin/assign-courses">
              <Button size="sm" variant="outline">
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
            {ADMIN_COURSES.map((c, i) => (
              <tr key={`${c.title}-${i}`} className="transition hover:bg-[#fcfdfe]">
                <Td>
                  <Checkbox aria-label={`Select ${c.title}`} />
                </Td>
                <Td>
                  <Thumbnail label="Complete Beginners Guide" tone={c.tone} />
                </Td>
                <Td>
                  <Link
                    href="/admin/course-details"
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
      </AdminShell>

      <FlowBar />
    </>
  );
}
