/**
 * Mock content mirroring the Figma file's placeholder data, so every screen
 * shows the same courses, learners and curriculum.
 */

export const ADMIN_STATS = [
  { value: "08", label: "No. Of Courses", tone: "orange" as const },
  { value: "56", label: "No. Of Users", tone: "blue" as const },
  { value: "45", label: "Course Completed Users", tone: "green" as const },
  {
    value: "11",
    label: "Users haven’t Started Learning",
    tone: "red" as const,
  },
];

export const LEARNER_STATS = [
  { value: "08", label: "No. Of Courses", tone: "orange" as const },
  { value: "56", label: "Students onboarded", tone: "blue" as const },
  {
    value: "45",
    label: "Recorded Online Classes",
    tone: "green" as const,
  },
  { value: "20", label: "Assignments uploaded", tone: "red" as const },
];

export type Course = {
  title: string;
  description: string;
  users: string;
  videos: string;
  docs: string;
  tone: number;
};

export const ADMIN_COURSES: Course[] = [
  {
    title: "Complete Beginners Guide to videography",
    description: "Your Online Guide to Professional videography",
    users: "45",
    videos: "19",
    docs: "5",
    tone: 0,
  },
  {
    title: "Complete Beginners Guide to videography",
    description: "Your Online Guide to Professional videography",
    users: "45",
    videos: "12",
    docs: "5",
    tone: 1,
  },
  {
    title: "Complete Beginners Guide to videography",
    description: "Your Online Guide to Professional videography",
    users: "45",
    videos: "19",
    docs: "5",
    tone: 2,
  },
  {
    title: "Complete Beginners Guide to videography",
    description: "Your Online Guide to Professional videography",
    users: "45",
    videos: "19",
    docs: "5",
    tone: 3,
  },
  {
    title: "Complete Beginners Guide to videography",
    description: "Your Online Guide to Professional videography",
    users: "45",
    videos: "19",
    docs: "5",
    tone: 4,
  },
  {
    title: "Complete Beginners Guide to videography",
    description: "Your Online Guide to Professional videography",
    users: "45",
    videos: "19",
    docs: "5",
    tone: 5,
  },
];

export const COURSE_USERS: Course[] = [
  {
    title: "Complete Beginners Guide to videography",
    description: "Your Online Guide to Professional videography",
    users: "45",
    videos: "19",
    docs: "5",
    tone: 0,
  },
  {
    title: "Cinematography Course - Foundation of cinematography",
    description: "Your Online Guide to Professional cinematography",
    users: "32",
    videos: "12",
    docs: "4",
    tone: 1,
  },
  {
    title: "Mastering the Art of Documentary Filmmaking",
    description: "Your Online Guide to Professional filmmaking",
    users: "19",
    videos: "09",
    docs: "2",
    tone: 2,
  },
  {
    title: "Motion Graphics for Beginners",
    description: "Your Online Guide to Professional motion design",
    users: "27",
    videos: "14",
    docs: "6",
    tone: 3,
  },
];

export const SELECTED_USER_COURSES: Course[] = [
  {
    title: "Complete Beginners Guide to videography",
    description: "Your Online Guide to Professional videography",
    users: "45",
    videos: "19",
    docs: "5",
    tone: 0,
  },
  {
    title: "Cinematography Course - Foundation of cinematography",
    description: "Your Online Guide to Professional cinematography",
    users: "32",
    videos: "12",
    docs: "4",
    tone: 1,
  },
];

export const ASSIGNABLE_COURSES = [
  "Cinematography Course - Foundation of cinematography",
  "Complete Beginners Guide to videography",
  "Mastering the Art of Documentary Filmmaking",
  "Motion Graphics for Beginners",
];

export const LEARNERS = [
  { name: "Ash Mac", email: "ash.mac@example.com", tone: 0 },
  { name: "Jenny Simpson", email: "jenny.simpson@example.com", tone: 1 },
  { name: "Jon Snow", email: "jonsnow@gmail.com", tone: 2 },
  { name: "Nita Singh", email: "nita.singh@example.com", tone: 3 },
  { name: "Siddhartha Sen", email: "siddhartha.sen@example.com", tone: 4 },
];

/* ------------------------------------------------------------------ */
/* Learner side                                                       */
/* ------------------------------------------------------------------ */

export const MY_COURSES = [
  {
    title: "Ultimate Guide to Camera Angles: Every Camera Shot Explained",
    description:
      "Lorem ipsum dolor sit amet consectetur. A nulla in leo nulla ultrices habitant et tempor duis. Duis tellus tin",
    progress: 50,
    tone: 0,
  },
  {
    title:
      "Filmmaking 101: Training for Scriptwriting, Camera, Shooting...",
    description:
      "Lorem ipsum dolor sit amet consectetur. A nulla in leo nulla ultrices habitant et tempor duis. Duis tellus tin",
    progress: 12,
    tone: 1,
  },
  {
    title: "Making Professional Videos | What Equipment Do You NEED?",
    description:
      "Lorem ipsum dolor sit amet consectetur. A nulla in leo nulla ultrices habitant et tempor duis. Duis tellus tin",
    progress: 100,
    tone: 2,
  },
];

export const CLASSROOM_COURSES = [
  {
    unit: "Unit 1: Relations and functions",
    lessons:
      "Lesson 1: Types of relations Lesson 2: One-one and onto functions: Relations and functions Lesson 3: Composite",
    progress: 50,
    tone: 0,
  },
  {
    unit: "Unit 2: Inverse trigonometric functions",
    lessons: "Intro to inverse trigonometric functions",
    progress: 12,
    tone: 1,
  },
  {
    unit: "Unit 3: Matrices",
    lessons:
      "Lesson 1: Introduction to matrices: Matrices Lesson 2: Adding & subtracting matrices: Matrices Lesson 3: Multi",
    progress: 100,
    tone: 2,
  },
];

export const ONLINE_CLASSES = [
  {
    unit: "Unit 1: Relations and functions",
    tutor: "Siddhartha Sen",
    when: "Wednesday, April 26 · 11:00am – 12:00pm",
    link: "https://meet.google.com/-34sd",
    live: true,
  },
  {
    unit: "Unit 2: Inverse trigonometric functions",
    tutor: "Nita Singh",
    when: "Friday 28 April · 11:00am – 12:00pm",
    link: "https://meet.google.com/-34sd",
    live: false,
    note: "28 April 11:00am",
  },
];

export const RESULTS = [
  {
    unit: "Unit 1: Relations and functions",
    note: "Great Work! You have passed this unit class tests",
    tone: "green" as const,
    grade: "92%",
  },
  {
    unit: "Unit 2: Matrix and integration.",
    note: "Can do better next time",
    tone: "amber" as const,
    grade: "68%",
  },
  {
    unit: "Unit 6: Impacts and linear momentum",
    note: "Published",
    tone: "neutral" as const,
    grade: "81%",
  },
];

export const RECENT_ACTIVITY = [
  "Unit 2 - Results are available",
  "Unit 1 - Relations and functions : Results are available",
  "Matrix Lesson is Uploaded",
  "Siddhartha uploaded Assignment 2",
];

export const CALENDAR_EVENTS = [
  {
    date: "Wednesday, April 26 · 11:00am – 12:00pm",
    title: "Unit 1: Relations and functions",
    person: "Siddhartha Sen",
    venue: "Google Meet (Online classes)",
  },
  {
    date: "Friday 28 April · 11:00am – 12:00pm",
    title: "Unit 1: Relations and functions",
    person: "Nita Singh",
    venue: "Google Meet (Online classes)",
  },
];

export const CALENDAR_UNITS = [
  "Maths 12th 2022 - 2023",
  "Unit 2: Inverse trigonometric functions",
  "Unit 3: Matrices",
  "Unit 4: Determinants",
];

/* ------------------------------------------------------------------ */
/* Curriculum                                                         */
/* ------------------------------------------------------------------ */

export type Subsection = { title: string; duration: string };
export type CurriculumSection = {
  title: string;
  points?: string;
  subsections: Subsection[];
};

export const CURRICULUM: CurriculumSection[] = [
  {
    title: "Section 1 : Introduction, Welcome to the course!",
    subsections: [
      { title: "1.Introduction | Video Production Masterclass", duration: "7.26 min" },
    ],
  },
  {
    title: "Section 2 : Camera 101",
    subsections: [
      { title: "2. Types of Shots You Need to Know", duration: "16.30 min" },
      { title: "3. Types of Shots You Need to Know", duration: "9.04 min" },
    ],
  },
  {
    title: "Section 3 : Camera stability 101",
    subsections: [
      { title: "4. Video Lighting tips and techniques", duration: "21 min" },
    ],
  },
  {
    title: "Section 4 : Basics of Cinematography",
    subsections: [
      { title: "5. Framing and composition", duration: "12 min" },
    ],
  },
  {
    title: "Section 5 : Add movements to your shots",
    subsections: [{ title: "6. Dolly and pan", duration: "18 min" }],
  },
  {
    title: "Section 6 : Video Lighting tips and techniques",
    points: "12 points",
    subsections: [
      { title: "20. Types of Shots You Need to Know", duration: "16.30 min" },
      { title: "19. What is Composition?", duration: "10.20 min" },
    ],
  },
];

export const COURSE_DESCRIPTION =
  "Every filmmaker brings some fundamental film theory to their cinematography. Whether it is the shot size, camera movement, or the choice of lens, this masterclass walks you from first principles to confident practice — shot by shot.";

export const COURSE_LEARN = [
  "Design Principles + Purpose statement of your Design System",
  "Follow the design process: empathize with users, define pain points, ideate solutions, create wireframes and p",
];

export const COURSE_REQUIREMENTS = [
  "A camera or phone capable of shooting 1080p or above",
  "Familiarity with the basic controls of your camera",
  "A computer or tablet to review your coursework",
];
