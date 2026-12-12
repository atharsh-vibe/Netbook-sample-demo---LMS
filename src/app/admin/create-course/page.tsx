import { AdminShell } from "@/components/shells";
import { FlowBar } from "@/components/flow-bar";
import { CourseBuilder } from "@/components/course-builder";

export default function CreateCoursePage() {
  return (
    <>
      <AdminShell active="all-courses">
        <h1 className="text-[18px] font-semibold text-muted">
          LMS : Create Course
        </h1>

        <div className="mt-5">
          <CourseBuilder stage="details" />
        </div>
      </AdminShell>

      <FlowBar />
    </>
  );
}
