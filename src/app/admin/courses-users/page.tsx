import { AdminShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { CoursesUsersScreen } from "@/components/assign-drawer";

export default function CoursesUsersPage() {
  return (
    <>
      <AdminShell active="courses-users">
        <CoursesUsersScreen />
      </AdminShell>

      <FlowBar />
    </>
  );
}
