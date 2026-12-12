import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  Check,
  CirclePlay,
  CloudUpload,
  FileText,
  GripVertical,
  Layers,
  ListVideo,
  Plus,
  RotateCcw,
  Upload,
} from "lucide-react";
import { Badge, Button, Card, Field, Input, Textarea } from "@/components/ui";
import { CURRICULUM, COURSE_DESCRIPTION, type CurriculumSection } from "@/lib/data";

/**
 * The shared course-creation layout.
 *
 * Five screens in the admin flow use it — step 1 (empty), step 1 (filled in)
 * and step 2 of the wizard, with the curriculum panel growing from one
 * section to six. The `stage` prop decides which of those we render.
 */

export type CourseBuilderStage =
  | "details"
  | "details-filled"
  | "sections"
  | "sections-2"
  | "sections-6";

export const COURSE_NAME = "Video Production 101";
export const COURSE_TITLE =
  "Video Production: Create Corporate & Interview Videos";

const STAGE_NEXT: Record<CourseBuilderStage, { href: string; label: string }> =
  {
    details: { href: "/admin/create-course/details", label: "Next" },
    "details-filled": { href: "/admin/create-course/sections", label: "Next" },
    sections: { href: "/admin/create-course/sections/2", label: "Publish Course" },
    "sections-2": {
      href: "/admin/create-course/sections/6",
      label: "Publish Course",
    },
    "sections-6": { href: "/admin/course-details", label: "Publish Course" },
  };

/** How many curriculum sections the right-hand panel shows per stage. */
function sectionCountFor(stage: CourseBuilderStage): number {
  if (stage === "sections") return 1;
  if (stage === "sections-2") return 2;
  if (stage === "sections-6") return CURRICULUM.length;
  return 0;
}

export function CourseBuilder({ stage }: { stage: CourseBuilderStage }) {
  const isDetails = stage === "details" || stage === "details-filled";
  const next = STAGE_NEXT[stage];

  return (
    <div className="grid gap-6 items-start lg:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)]">
      {/* ------------------------------- form ------------------------------ */}
      <div className="min-w-0">
        {isDetails ? (
          <DetailsForm filled={stage === "details-filled"} />
        ) : (
          <SectionForm filled={stage !== "sections"} />
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-white px-5 py-3.5 shadow-card-sm">
          {isDetails ? (
            <p className="text-[12.5px] text-muted">
              Step 1 of 2 · Overview of course
            </p>
          ) : (
            <Button variant="outline" size="sm">
              <Plus size={15} strokeWidth={2.2} />
              Create New Section
            </Button>
          )}

          <Link href={next.href}>
            <Button size="sm">
              {next.label}
              <ArrowRight size={15} strokeWidth={2.2} />
            </Button>
          </Link>
        </div>
      </div>

      {/* ----------------------------- side panel --------------------------- */}
      <div className="min-w-0">
        {isDetails ? (
          <CreateCoursePanel filled={stage === "details-filled"} />
        ) : (
          <CurriculumPanel
            sections={CURRICULUM.slice(0, sectionCountFor(stage))}
          />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 1 — overview of the course                                     */
/* ------------------------------------------------------------------ */

function DetailsForm({ filled }: { filled: boolean }) {
  return (
    <Card className="p-6">
      <div className="grid gap-5">
        <Field label="Enter Course Title">
          <Input
            placeholder="Enter course title here"
            defaultValue={filled ? COURSE_TITLE : ""}
          />
        </Field>

        <Field
          label="Enter Course Description"
          hint="(Add a description with details about the curriculum.)"
        >
          <Textarea
            rows={3}
            placeholder="Enter course description here"
            defaultValue={filled ? COURSE_DESCRIPTION : ""}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="What You’ll Learn Section (Optional)">
            <Textarea
              rows={2}
              placeholder="Enter what the learners will learn in this course"
            />
          </Field>

          <Field label="Requirements/Pre Requisites (Optional)">
            <Textarea
              rows={2}
              placeholder="Enter the pre-requisites for this course"
            />
          </Field>
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-6">
        <p className="text-[14px] font-semibold text-body">
          Add a Thumbnail image to showcase your course.
        </p>
        <p className="mt-1 text-[12.5px] leading-5 text-muted">
          Please upload a JPG or PNG image; 1200w X 900h; Max file size up to
          3MB.
        </p>
        <ThumbnailDropZone />
      </div>
    </Card>
  );
}

function ThumbnailDropZone() {
  return (
    <div className="mt-4 rounded-[12px] border border-dashed border-[#d5dde3] bg-[#fafbfc] px-6 py-5 text-center">
      <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand">
        <CloudUpload size={20} strokeWidth={1.8} />
      </span>
      <p className="mt-2.5 text-[13.5px] font-semibold text-body">
        Drag &amp; Drop your file here
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
        <span className="text-[11px] font-semibold tracking-[0.1em] text-faint uppercase">
          OR
        </span>
        <Button variant="outline" size="sm">
          <Upload size={14} strokeWidth={2} />
          Browse Files
        </Button>
        <span className="h-4 w-px bg-[#e2e6ea]" />
        <button
          type="button"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand transition hover:underline"
        >
          <RotateCcw size={13} strokeWidth={2} />
          Reupload Image
        </button>
      </div>
    </div>
  );
}

function CreateCoursePanel({ filled }: { filled: boolean }) {
  return (
    <Card className="p-6">
      <h2 className="text-[17px] font-semibold text-body">Create Course</h2>
      <p className="mt-1 text-[12.5px] text-muted">
        Two quick steps and your course is ready to publish.
      </p>

      <div className="mt-6">
        <StepRow n={1} title="Overview of course" note="Current step" active />
        <StepRow
          n={2}
          title="Create Sections & Sub-Sections"
          note="Up next"
          last
        />
      </div>

      <div className="mt-7 rounded-[10px] border border-dashed border-[#dfe3e8] bg-[#fafbfc] px-4 py-8 text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand">
          <ListVideo size={20} strokeWidth={1.8} />
        </span>
        {filled ? (
          <p className="mt-3 text-[14.5px] font-semibold text-body">
            {COURSE_NAME}
          </p>
        ) : null}
        <p className="mt-2 text-[12.5px] leading-5 text-muted">
          Your created course curriculum will be shown here.
        </p>
      </div>
    </Card>
  );
}

function StepRow({
  n,
  title,
  note,
  active,
  last,
}: {
  n: number;
  title: string;
  note: string;
  active?: boolean;
  last?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex flex-col items-center">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
            active
              ? "bg-brand text-white"
              : "border border-[#dfe3e8] bg-white text-muted"
          }`}
        >
          {n}
        </span>
        {last ? null : <span className="my-1.5 h-9 w-px bg-line" />}
      </div>
      <div className="pt-1">
        <div
          className={`text-[13.5px] font-semibold ${
            active ? "text-body" : "text-muted"
          }`}
        >
          {title}
        </div>
        <div
          className={`mt-0.5 text-[12px] ${active ? "text-brand" : "text-faint"}`}
        >
          {note}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 2 — sections and sub-sections                                  */
/* ------------------------------------------------------------------ */

function SectionForm({ filled }: { filled: boolean }) {
  return (
    <div className="space-y-4">
      <Card className="p-6">
        <GroupTitle
          icon={<Layers size={17} strokeWidth={1.9} />}
          title="Add Section Details"
        />
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field label="Title Of the section">
            <Input defaultValue="Introduction, Welcome to the course!" />
          </Field>
          <Field label="Points For Completion of this section">
            <Input defaultValue="12" />
          </Field>
        </div>
      </Card>

      <Card className="p-6">
        <GroupTitle
          icon={<ListVideo size={17} strokeWidth={1.9} />}
          title="Add Subsection Details"
        />

        <div className="mt-4">
          <Field label="Title of the subsection">
            <Input
              placeholder="Enter title of the subsection"
              defaultValue={filled ? "How cameras capture videos" : ""}
            />
          </Field>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-[13px] font-semibold text-body">
            Choose type of content
          </p>
          <ContentTypeOptions filled={filled} />
        </div>

        <div className="mt-4">
          <Field label="Description of the subsection">
            <Textarea
              rows={2}
              placeholder="Enter description of the subsection"
              defaultValue={
                filled
                  ? "A quick look at how a camera turns light into an image — and what that means for the shots you are about to take."
                  : ""
              }
            />
          </Field>
        </div>

        <div className="mt-4">
          <Button size="sm">
            <Check size={15} strokeWidth={2.4} />
            Save Subsection
          </Button>
        </div>
      </Card>
    </div>
  );
}

function GroupTitle({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
        {icon}
      </span>
      <h3 className="text-[15px] font-semibold text-body">{title}</h3>
    </div>
  );
}

function ContentTypeOptions({ filled }: { filled: boolean }) {
  return (
    <div className="space-y-3">
      {/* Video */}
      <div className="rounded-[10px] border border-brand bg-brand-soft/60 px-4 py-3">
        <label className="flex items-center gap-3">
          <input
            type="radio"
            name="content-type"
            value="video"
            defaultChecked
            className="h-4 w-4 shrink-0 accent-brand"
          />
          <span className="text-[13.5px] font-semibold text-body">Video</span>
        </label>
        {filled ? (
          <div className="mt-2.5 flex items-center gap-3 rounded-[10px] border border-line bg-white px-3.5 py-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <FileText size={15} strokeWidth={1.9} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-body">
                How cameras capture videos.mp4
              </div>
              <div className="text-[11.5px] text-faint">MP4 · 24.6 MB</div>
            </div>
            <button
              type="button"
              className="shrink-0 text-[12.5px] font-semibold text-brand transition hover:underline"
            >
              Reupload video
            </button>
          </div>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {/* External link */}
        <div className="rounded-[10px] border border-line px-4 py-3">
          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="content-type"
              value="link"
              className="h-4 w-4 shrink-0 accent-brand"
            />
            <span className="text-[13.5px] font-medium text-body">
              Add link of the content
            </span>
          </label>
          <div className="mt-2.5">
            <Input placeholder="Enter link here" />
          </div>
        </div>

        {/* Upload a file */}
        <div className="rounded-[10px] border border-line px-4 py-3">
          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="content-type"
              value="file"
              className="h-4 w-4 shrink-0 accent-brand"
            />
            <span className="text-[13.5px] font-medium text-body">
              Upload File
            </span>
          </label>
          <div className="mt-2.5">
            <Button variant="outline" size="sm">
              <Upload size={14} strokeWidth={2} />
              Choose File
            </Button>
            <div className="my-2.5 flex items-center gap-2">
              <span className="h-px flex-1 bg-line" />
              <span className="text-[10.5px] font-semibold tracking-[0.1em] text-faint uppercase">
                OR
              </span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <p className="text-[11.5px] leading-4 text-faint">
              Drag &amp; drop your file here
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Curriculum panel — shared with the course details page              */
/* ------------------------------------------------------------------ */

export function CurriculumPanel({
  sections,
  courseName = COURSE_NAME,
  editHref = "/admin/create-course/details",
  showArrange = true,
  className = "",
}: {
  sections: CurriculumSection[];
  courseName?: string;
  editHref?: string;
  showArrange?: boolean;
  className?: string;
}) {
  return (
    <Card className={`overflow-hidden ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <h3 className="truncate text-[15px] font-semibold text-body">
          {courseName}
        </h3>
        <span className="shrink-0 text-[12px] text-faint">
          {sections.length} section{sections.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="max-h-[660px] overflow-y-auto">
        {sections.map((section) => (
          <div
            key={section.title}
            className="border-b border-line px-5 py-4 last:border-b-0"
          >
            <div className="flex items-start gap-2.5">
              <GripVertical
                size={15}
                className="mt-0.5 shrink-0 text-[#c6ced5]"
                strokeWidth={1.8}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[13.5px] leading-5 font-semibold text-body">
                    {section.title}
                  </span>
                  {section.points ? (
                    <Badge tone="brand" className="shrink-0">
                      {section.points}
                    </Badge>
                  ) : null}
                </div>

                <ul className="mt-2.5 space-y-1.5">
                  {section.subsections.map((sub) => (
                    <li
                      key={sub.title}
                      className="flex items-center gap-2.5 rounded-lg bg-[#fafbfc] px-3 py-2"
                    >
                      <CirclePlay
                        size={14}
                        className="shrink-0 text-brand"
                        strokeWidth={1.8}
                      />
                      <span className="min-w-0 flex-1 truncate text-[12.5px] text-muted">
                        {sub.title}
                      </span>
                      <span className="shrink-0 text-[11.5px] text-faint">
                        {sub.duration}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line bg-[#fafbfc] px-5 py-3.5">
        <Link
          href={editHref}
          className="text-[13px] font-semibold text-brand transition hover:underline"
        >
          Edit Course Details
        </Link>
        {showArrange ? (
          <Button variant="outline" size="sm">
            <ArrowUpDown size={14} strokeWidth={2} />
            Arrange Sections
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
