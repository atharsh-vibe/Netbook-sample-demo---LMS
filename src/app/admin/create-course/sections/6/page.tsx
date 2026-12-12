import { AdminShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { CourseBuilder } from "@/components/course-builder";

export default function CreateCourseSectionsSixPage() {
  return (
    <>
      <AdminShell active="all-courses">
        <h1 className="text-[18px] font-semibold text-muted">
          LMS : Add Sections
        </h1>

        <div className="mt-5">
          <CourseBuilder stage="sections-6" />
        </div>
      </AdminShell>

      <FlowBar />
    </>
  );
}
