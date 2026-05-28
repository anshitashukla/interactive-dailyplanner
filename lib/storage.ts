"use client";

import { AppState, DayProgress } from "@/app/types";

const STORAGE_KEY = "daily-planner-state";

const defaultState: AppState = {
  startDate: new Date().toISOString().split("T")[0],
  progress: {},
  currentPhase: 1,
};

export function loadState(): AppState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return JSON.parse(raw) as AppState;
  } catch {
    return defaultState;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getTodayKey(): string {
  return new Date().toISOString().split("T")[0];
}

export function getDayProgress(state: AppState, dateKey: string): DayProgress {
  return (
    state.progress[dateKey] ?? {
      date: dateKey,
      completedTasks: [],
      isCookDay: false,
      resumeUpdated: false,
      exerciseDone: false,
    }
  );
}

export function toggleTask(
  state: AppState,
  dateKey: string,
  taskId: string
): AppState {
  const day = getDayProgress(state, dateKey);
  const completed = day.completedTasks.includes(taskId)
    ? day.completedTasks.filter((id) => id !== taskId)
    : [...day.completedTasks, taskId];
  return {
    ...state,
    progress: {
      ...state.progress,
      [dateKey]: { ...day, completedTasks: completed },
    },
  };
}

export function setIsCookDay(
  state: AppState,
  dateKey: string,
  value: boolean
): AppState {
  const day = getDayProgress(state, dateKey);
  return {
    ...state,
    progress: {
      ...state.progress,
      [dateKey]: { ...day, isCookDay: value },
    },
  };
}

export function countCompletedDays(state: AppState): number {
  return Object.values(state.progress).filter(
    (d) => d.completedTasks.length > 0
  ).length;
}

export function getStreakCount(state: AppState): number {
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().split("T")[0];
    const day = state.progress[key];
    if (day && day.completedTasks.length > 0) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function getResumeWeekCount(state: AppState): number {
  return Object.values(state.progress).filter((d) => d.resumeUpdated).length;
}
