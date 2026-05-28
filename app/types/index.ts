export type TaskCategory =
  | "job"
  | "product"
  | "social"
  | "resume"
  | "exercise"
  | "meal"
  | "cook"
  | "routine";

export interface ScheduleTask {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  duration: string;
  category: TaskCategory;
  description?: string;
  cookDay?: boolean; // only on cook days
  noCookDay?: boolean; // only on non-cook days
  weekOnly?: boolean; // only for first week
  completed?: boolean;
}

export interface ExercisePhase {
  phase: number;
  title: string;
  weeks: string;
  focus: string;
  routine: ExerciseDay[];
}

export interface ExerciseDay {
  day: string;
  title: string;
  exercises: Exercise[];
  notes?: string;
}

export interface Exercise {
  name: string;
  sets?: number;
  reps?: string;
  duration?: string;
  rest?: string;
  tip?: string;
}

export interface DayProgress {
  date: string; // YYYY-MM-DD
  completedTasks: string[];
  isCookDay: boolean;
  resumeUpdated: boolean;
  exerciseDone: boolean;
  notes?: string;
}

export interface AppState {
  startDate: string;
  progress: Record<string, DayProgress>;
  currentPhase: number;
}
