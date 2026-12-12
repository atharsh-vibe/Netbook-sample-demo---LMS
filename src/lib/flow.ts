/**
 * The single, unified walkthrough.
 *
 * The Figma file ships three disconnected prototype flows (All Courses,
 * My Courses, Login page). This module welds them into ONE ordered journey
 * so a single URL can walk a client through everything:
 *
 *   1. Sign in and use the learner app
 *   2. Switch to the admin panel and manage courses
 *   3. Land on the closing slide
 *
 * Every route in the app is registered here exactly once, and `stepIndex`
 * gives any screen its position in the journey.
 */

export type PhaseId = "learner" | "admin" | "close";

export type FlowStep = {
  /** Stable id, used for anchors and the jump menu. */
  id: string;
  /** In-app route. */
  route: string;
  /** Slide / title-bar label. */
  title: string;
  /** Short label for the flow rail. */
  short: string;
  phase: PhaseId;
  /** Source Figma node, for traceability back to the design file. */
  figma: string;
  /** What the client is looking at on this screen. */
  summary: string;
  /** The control that leads to the next step. */
  action: string;
  /** Native design size of the frame this step reproduces. */
  width: number;
  height: number;
};

export type Phase = {
  id: PhaseId;
  label: string;
  caption: string;
};

export const PHASES: Phase[] = [
  {
    id: "learner",
    label: "The learner app",
    caption:
      "Sign in, find your classes, sit a live session, check results and work through a course.",
  },
  {
    id: "admin",
    label: "The admin panel",
    caption:
      "See every course and learner, assign a course, and build and publish a new course.",
  },
  {
    id: "close",
    label: "Close",
    caption: "Wrap-up and contact.",
  },
];

export const FLOW: FlowStep[] = [
  {
    id: "login",
    route: "/learn/login",
    title: "Sign in",
    short: "Login",
    phase: "learner",
    figma: "9:11514",
    summary:
      "Split screen: the netbook wordmark on the left, the sign-in card on the right with email, password, a show/hide toggle, and a Google option.",
    action: "Log In",
    width: 1440,
    height: 788,
  },
  {
    id: "dashboard",
    route: "/learn/dashboard",
    title: "Dashboard",
    short: "Dashboard",
    phase: "learner",
    figma: "9:11670",
    summary:
      "Home base for the learner: four counters (courses, students onboarded, recorded classes, assignments uploaded), a live activity feed, and the three recommended courses.",
    action: "Open the profile menu",
    width: 1440,
    height: 850,
  },
  {
    id: "profile",
    route: "/learn/profile",
    title: "My Profile",
    short: "Profile",
    phase: "learner",
    figma: "9:11416",
    summary:
      "The learner dashboard with the account menu open — name, email, a jump to the full profile, and Logout.",
    action: "My Profile",
    width: 1440,
    height: 850,
  },
  {
    id: "profile-details",
    route: "/learn/profile/details",
    title: "Profile details",
    short: "Profile details",
    phase: "learner",
    figma: "9:11539",
    summary:
      "The editable profile form: name, email, contact number, birthdate, address, plus upload-picture and delete account actions.",
    action: "Update Details",
    width: 1440,
    height: 850,
  },
  {
    id: "classroom-courses",
    route: "/learn/classroom/courses",
    title: "Classroom — Courses",
    short: "Courses",
    phase: "learner",
    figma: "9:11108",
    summary:
      "The enrolled course units as cards — Relations and functions, Inverse trigonometric functions, Matrices — each with its own completion bar.",
    action: "Online Classes",
    width: 1440,
    height: 850,
  },
  {
    id: "online-classes",
    route: "/learn/classroom/online-classes",
    title: "Online classes",
    short: "Online classes",
    phase: "learner",
    figma: "9:11758",
    summary:
      "Upcoming live sessions with the tutor, the slot time, a Live badge and the Google Meet joining link.",
    action: "Results",
    width: 1440,
    height: 850,
  },
  {
    id: "results",
    route: "/learn/classroom/results",
    title: "Results",
    short: "Results",
    phase: "learner",
    figma: "9:11589",
    summary:
      "Per-unit results with pass or fail calls, the overall grade achieved (80.63%), re-examination count, and a PDF download.",
    action: "Calendar",
    width: 1440,
    height: 850,
  },
  {
    id: "calendar",
    route: "/learn/calendar",
    title: "Calendar",
    short: "Calendar",
    phase: "learner",
    figma: "9:11147",
    summary:
      "April 2023 month grid with the live sessions pinned on their dates, the neighbouring months, the events schedule, and the course unit tree.",
    action: "Dashboard",
    width: 1440,
    height: 952,
  },
  {
    id: "my-courses",
    route: "/learn/my-courses",
    title: "My Courses",
    short: "My Courses",
    phase: "learner",
    figma: "9:11064",
    summary:
      "The learner's enrolled courses — Ultimate Guide to Camera Angles, Filmmaking 101 and Making Professional Videos — with completion percentages.",
    action: "Open a course",
    width: 1440,
    height: 850,
  },
  {
    id: "course",
    route: "/learn/course/video-production-101",
    title: "Course playground",
    short: "Course",
    phase: "learner",
    figma: "9:10806",
    summary:
      "The course view: a player for the current lesson, the course description, and the six-section curriculum with per-section durations and points.",
    action: "Play the lesson",
    width: 1440,
    height: 1276,
  },
  {
    id: "lesson",
    route: "/learn/course/video-production-101/lesson/3",
    title: "Lesson player",
    short: "Lesson",
    phase: "learner",
    figma: "9:10890",
    summary:
      "Inside a single lesson: the player, the lesson description, previous / next controls and the completion counter.",
    action: "Next lesson",
    width: 1440,
    height: 1261,
  },

  {
    id: "all-courses",
    route: "/admin/all-courses",
    title: "All Courses",
    short: "All Courses",
    phase: "admin",
    figma: "9:9392",
    summary:
      "The admin home for courses: 08 courses, 56 users, 45 completed users and 11 who have not started, over a filterable, sortable course table.",
    action: "Create Course",
    width: 1440,
    height: 926,
  },
  {
    id: "courses-users",
    route: "/admin/courses-users",
    title: "Courses Users",
    short: "Courses Users",
    phase: "admin",
    figma: "9:9169",
    summary:
      "Learner progress per course — who started, who completed and who has not started — with the same four counters.",
    action: "Assign Course",
    width: 1440,
    height: 957,
  },
  {
    id: "selected-user",
    route: "/admin/courses-users/user",
    title: "Selected user",
    short: "Selected user",
    phase: "admin",
    figma: "9:9621",
    summary:
      "One learner opened up: the courses assigned to them, their progress, and a Send Email action.",
    action: "Send Email",
    width: 1440,
    height: 802,
  },
  {
    id: "assign-courses",
    route: "/admin/assign-courses",
    title: "Assign new course",
    short: "Assign course",
    phase: "admin",
    figma: "9:9740",
    summary:
      "The assign-course modal opens on top of the learner table: pick a user, then pick a course to give them.",
    action: "Open the user list",
    width: 1440,
    height: 957,
  },
  {
    id: "assign-user",
    route: "/admin/assign-courses/user",
    title: "Select user",
    short: "Select user",
    phase: "admin",
    figma: "9:9874",
    summary:
      "Search the learner list and choose who the course is for.",
    action: "Choose a learner",
    width: 1440,
    height: 957,
  },
  {
    id: "assign-course",
    route: "/admin/assign-courses/user/course",
    title: "Select feature",
    short: "Select course",
    phase: "admin",
    figma: "9:10026",
    summary:
      "Choose the course itself — Ash Mac and Jenny Simpson are highlighted as the two assignable courses.",
    action: "Confirm the course",
    width: 1440,
    height: 957,
  },
  {
    id: "assign-confirm",
    route: "/admin/assign-courses/confirm",
    title: "Course assigned",
    short: "Assigned",
    phase: "admin",
    figma: "9:10188",
    summary:
      "Confirmation: Cinematography Course – Foundation of cou.. is now assigned to the selected learner.",
    action: "Back to All Courses",
    width: 1440,
    height: 957,
  },
  {
    id: "create-course",
    route: "/admin/create-course",
    title: "Create course",
    short: "Create course",
    phase: "admin",
    figma: "9:10404",
    summary:
      "Step 1 of course creation: title, description, what you'll learn, requirements, and a thumbnail drop zone with the file rules.",
    action: "Next",
    width: 1440,
    height: 943,
  },
  {
    id: "create-course-details",
    route: "/admin/create-course/details",
    title: "Course details",
    short: "Course details",
    phase: "admin",
    figma: "9:10333",
    summary:
      "The same step with the title and description filled in, and the curriculum preview waiting on the right.",
    action: "Next",
    width: 1440,
    height: 943,
  },
  {
    id: "create-sections",
    route: "/admin/create-course/sections",
    title: "Add sections",
    short: "Add sections",
    phase: "admin",
    figma: "9:10483",
    summary:
      "Step 2: build the curriculum — a section title and points on the left, its sub-sections (video, link or uploaded file) beneath.",
    action: "Create New Section",
    width: 1440,
    height: 1077,
  },
  {
    id: "create-sections-2",
    route: "/admin/create-course/sections/2",
    title: "Two sections added",
    short: "2 sections",
    phase: "admin",
    figma: "9:10583",
    summary:
      "The first sub-section is in — How cameras capture videos.mp4 — and the curriculum on the right lists both sections.",
    action: "Keep adding sections",
    width: 1440,
    height: 1077,
  },
  {
    id: "create-sections-6",
    route: "/admin/create-course/sections/6",
    title: "Six sections added",
    short: "6 sections",
    phase: "admin",
    figma: "9:10690",
    summary:
      "The finished curriculum — six sections from Introduction through to Video Lighting tips and techniques — ready to publish.",
    action: "Publish Course",
    width: 1440,
    height: 1077,
  },
  {
    id: "course-details",
    route: "/admin/course-details",
    title: "Course details page",
    short: "Course details",
    phase: "admin",
    figma: "9:11809",
    summary:
      "The published course page: video and document counts, sections, points, user count, the long description, what you'll learn and requirements.",
    action: "Edit Course Details",
    width: 1440,
    height: 884,
  },
  {
    id: "showcase",
    route: "/showcase",
    title: "Thank you",
    short: "Close",
    phase: "close",
    figma: "15:14235",
    summary:
      "The closing slide — netbook, learn and grow, and a note that what the client just saw is sample UI.",
    action: "Restart the walkthrough",
    width: 1440,
    height: 952,
  },
];

export const FLOW_BY_ROUTE = new Map(FLOW.map((s) => [s.route, s]));

/** Position of a route in the unified journey, or -1 when not part of it. */
export function stepIndex(route: string): number {
  return FLOW.findIndex((s) => s.route === route);
}

export function stepAt(index: number): FlowStep | undefined {
  return FLOW[index];
}

/** The step that follows `route` — the next thing the client should see. */
export function nextStep(route: string): FlowStep | undefined {
  const i = stepIndex(route);
  return i >= 0 ? FLOW[i + 1] : undefined;
}

export function prevStep(route: string): FlowStep | undefined {
  const i = stepIndex(route);
  return i > 0 ? FLOW[i - 1] : undefined;
}

export function stepsInPhase(phase: PhaseId): FlowStep[] {
  return FLOW.filter((s) => s.phase === phase);
}

export function phaseOf(route: string): Phase | undefined {
  const step = FLOW_BY_ROUTE.get(route);
  return step ? PHASES.find((p) => p.id === step.phase) : undefined;
}
