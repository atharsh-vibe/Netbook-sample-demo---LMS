import { AdminShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { AssignDrawer, CoursesUsersScreen } from "@/components/assign-drawer";

export default function AssignUserPage() {
  return (
    <>
      <AdminShell active="courses-users">
        <CoursesUsersScreen />
      </AdminShell>

      <AssignDrawer stage="users" />

      <FlowBar />
    </>
  );
}
