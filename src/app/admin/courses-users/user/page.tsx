import Link from "next/link";
import { CircleUser, Film, Mail, Users } from "lucide-react";
import { AdminShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import {
  Avatar,
  Badge,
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
import { ADMIN_STATS, SELECTED_USER_COURSES } from "@/lib/data";

const STAT_ICONS = {
  orange: <Film size={20} strokeWidth={1.9} />,
  blue: <Users size={20} strokeWidth={1.9} />,
  green: <CircleUser size={20} strokeWidth={1.9} />,
  red: <Users size={20} strokeWidth={1.9} />,
};

/** The learner whose courses this screen opens up. */
const LEARNER = { name: "Jon Snow", email: "jonsnow@gmail.com" };

export default function SelectedUserPage() {
  return (
    <>
      <AdminShell active="courses-users">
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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[19px] font-semibold text-body">
            Courses assigned to {LEARNER.name}
          </h2>
          <Button size="md">
            <Mail size={16} strokeWidth={2} />
            Send Email
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-card border border-line bg-white px-5 py-4 shadow-card-sm">
          <Avatar name={LEARNER.name} size={46} />
          <div className="min-w-0">
            <div className="text-[15px] font-semibold text-body">{LEARNER.name}</div>
            <div className="text-[13px] text-muted">{LEARNER.email}</div>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-3">
            <Badge tone="brand">
              {SELECTED_USER_COURSES.length} Courses Assigned
            </Badge>
            <Badge tone="green">Active</Badge>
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
              <Th>#Name</Th>
              <Th className="w-16 text-right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {SELECTED_USER_COURSES.map((c, i) => (
              <tr key={`${c.title}-${i}`} className="transition hover:bg-[#fcfdfe]">
                <Td>
                  <Checkbox aria-label={`Select ${c.title}`} />
                </Td>
                <Td>
                  <Thumbnail
                    label={c.title.split(" ").slice(0, 2).join(" ")}
                    tone={c.tone}
                  />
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
                <Td>
                  <span className="font-medium text-body">{LEARNER.name}</span>
                </Td>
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
