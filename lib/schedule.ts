import { ScheduleTask } from "@/app/types";

export const SCHEDULE: ScheduleTask[] = [
  {
    id: "wake",
    title: "Wake Up & Morning Routine",
    startTime: "14:00",
    endTime: "14:30",
    duration: "30 min",
    category: "routine",
    description: "Hydrate, freshen up, set intentions for the day",
  },
  {
    id: "exercise",
    title: "Exercise & Workout",
    startTime: "14:30",
    endTime: "15:45",
    duration: "1 hr 15 min",
    category: "exercise",
    description: "Home workout — follow today's exercise plan",
  },
  {
    id: "shower",
    title: "Shower & Get Ready",
    startTime: "15:45",
    endTime: "16:15",
    duration: "30 min",
    category: "routine",
    description: "Post-workout shower and freshen up",
  },
  {
    id: "meal1",
    title: "Meal 1 — Post-workout Lunch",
    startTime: "16:15",
    endTime: "16:45",
    duration: "30 min",
    category: "meal",
    description: "Protein-rich vegetarian meal. Dal, paneer, curd, eggs etc.",
  },
  {
    id: "cook",
    title: "Cook Food for 2 Days",
    startTime: "16:45",
    endTime: "18:45",
    duration: "2 hrs",
    category: "cook",
    cookDay: true,
    description: "Batch cook healthy meals (within noon–10 PM window)",
  },
  {
    id: "jobs1",
    title: "Job Applications & LinkedIn Outreach",
    startTime: "16:45",
    endTime: "18:45",
    duration: "2 hrs",
    category: "job",
    noCookDay: true,
    description: "Apply to openings, send connection requests, follow up with recruiters",
  },
  {
    id: "jobs2",
    title: "Job Applications & LinkedIn Outreach",
    startTime: "18:45",
    endTime: "20:15",
    duration: "1.5 hrs",
    category: "job",
    cookDay: true,
    description: "Apply to openings, send connection requests, follow up with recruiters",
  },
  {
    id: "jobs3",
    title: "Job Applications & LinkedIn Outreach",
    startTime: "18:45",
    endTime: "19:45",
    duration: "1 hr",
    category: "job",
    noCookDay: true,
    description: "Apply to openings, send connection requests, follow up with recruiters",
  },
  {
    id: "resume",
    title: "Resume Update",
    startTime: "19:45",
    endTime: "20:45",
    duration: "1 hr",
    category: "resume",
    weekOnly: true,
    noCookDay: true,
    description: "Tailor resume, add projects, update skills & experience",
  },
  {
    id: "meal2",
    title: "Meal 2 — Dinner",
    startTime: "20:15",
    endTime: "20:45",
    duration: "30 min",
    category: "meal",
    cookDay: true,
    description: "Balanced vegetarian dinner",
  },
  {
    id: "meal2b",
    title: "Meal 2 — Dinner",
    startTime: "20:45",
    endTime: "21:15",
    duration: "30 min",
    category: "meal",
    noCookDay: true,
    description: "Balanced vegetarian dinner",
  },
  {
    id: "factcheck",
    title: "Find & Fact-Check Posts",
    startTime: "21:15",
    endTime: "22:15",
    duration: "1 hr",
    category: "social",
    description: "Research content ideas, verify facts before scheduling",
  },
  {
    id: "social",
    title: "Schedule Social Media Posts",
    startTime: "22:15",
    endTime: "00:15",
    duration: "2 hrs",
    category: "social",
    description: "Create, write, and schedule posts for product social channels",
  },
  {
    id: "deepwork",
    title: "Deep Work — Product / Core Task",
    startTime: "00:15",
    endTime: "03:15",
    duration: "3 hrs",
    category: "product",
    description: "Undistracted focused session — building product, collecting data, shipping features",
  },
  {
    id: "meal3",
    title: "Meal 3 — Late Night Snack",
    startTime: "03:15",
    endTime: "03:45",
    duration: "30 min",
    category: "meal",
    description: "Light meal — fruit, milk, nuts, or a small healthy bowl",
  },
  {
    id: "winddown",
    title: "Wind Down & Wrap Up",
    startTime: "03:45",
    endTime: "06:00",
    duration: "2 hrs 15 min",
    category: "routine",
    description: "Review tasks done, plan tomorrow, read, relax. Avoid screens 30 min before sleep.",
  },
  {
    id: "sleep",
    title: "Sleep",
    startTime: "06:00",
    endTime: "14:00",
    duration: "8 hrs",
    category: "routine",
    description: "Full 8 hrs recovery sleep — non-negotiable for fat loss & muscle building",
  },
];

export const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  job: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-500",
  },
  product: {
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    dot: "bg-purple-500",
  },
  social: {
    bg: "bg-pink-50",
    text: "text-pink-700",
    border: "border-pink-200",
    dot: "bg-pink-500",
  },
  resume: {
    bg: "bg-orange-50",
    text: "text-orange-700",
    border: "border-orange-200",
    dot: "bg-orange-500",
  },
  exercise: {
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    dot: "bg-green-500",
  },
  meal: {
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    border: "border-yellow-200",
    dot: "bg-yellow-500",
  },
  cook: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    dot: "bg-amber-500",
  },
  routine: {
    bg: "bg-slate-50",
    text: "text-slate-600",
    border: "border-slate-200",
    dot: "bg-slate-400",
  },
};

export const CATEGORY_LABELS: Record<string, string> = {
  job: "Job Hunt",
  product: "Product",
  social: "Social Media",
  resume: "Resume",
  exercise: "Exercise",
  meal: "Meal",
  cook: "Cooking",
  routine: "Routine",
};

export function getTasksForDay(isCookDay: boolean, isResumeWeek: boolean): ScheduleTask[] {
  return SCHEDULE.filter((task) => {
    if (task.cookDay && !isCookDay) return false;
    if (task.noCookDay && isCookDay) return false;
    if (task.weekOnly && !isResumeWeek) return false;
    return true;
  });
}

export function isCookDay(startDate: Date, currentDate: Date): boolean {
  const diffDays = Math.floor(
    (currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diffDays % 2 === 0;
}

export function formatTime(time24: string): string {
  const [hourStr, min] = time24.split(":");
  const hour = parseInt(hourStr);
  const ampm = hour >= 12 && hour < 24 ? "PM" : "AM";
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}:${min} ${ampm}`;
}
