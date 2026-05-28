"use client";

import { useState, useEffect } from "react";
import { AppState } from "@/app/types";
import {
  loadState,
  saveState,
  getTodayKey,
  getDayProgress,
  toggleTask,
  setIsCookDay,
  getStreakCount,
  getResumeWeekCount,
} from "@/lib/storage";
import { getTasksForDay, CATEGORY_COLORS } from "@/lib/schedule";
import { getCurrentPhase } from "@/lib/exercise";
import ScheduleBlock from "./ScheduleBlock";
import StatsBar from "./StatsBar";
import ExercisePanel from "./ExercisePanel";
import WeekView from "./WeekView";
import ProgressRing from "./ProgressRing";
import { Calendar, Dumbbell, LayoutDashboard, ChefHat, RotateCcw } from "lucide-react";

type Tab = "schedule" | "exercise" | "progress";

export default function Dashboard() {
  const [state, setState] = useState<AppState | null>(null);
  const [tab, setTab] = useState<Tab>("schedule");

  useEffect(() => {
    setState(loadState());
  }, []);

  useEffect(() => {
    if (state) saveState(state);
  }, [state]);

  if (!state) return null;

  const todayKey = getTodayKey();
  const dayProgress = getDayProgress(state, todayKey);
  const start = new Date(state.startDate);
  const today = new Date();
  const daysSinceStart = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const isCook = dayProgress.isCookDay ?? daysSinceStart % 2 === 0;
  const resumeDaysCompleted = getResumeWeekCount(state);
  const isResumeWeek = resumeDaysCompleted < 7;
  const tasks = getTasksForDay(isCook, isResumeWeek);
  const completedCount = dayProgress.completedTasks.length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const streak = getStreakCount(state);
  const currentPhase = getCurrentPhase(start, today);

  function handleToggle(taskId: string) {
    setState((prev) => prev ? toggleTask(prev, todayKey, taskId) : prev);
  }

  function handleToggleCookDay() {
    setState((prev) => prev ? setIsCookDay(prev, todayKey, !isCook) : prev);
  }

  function handleReset() {
    if (confirm("Reset all progress? This cannot be undone.")) {
      const fresh: AppState = {
        startDate: todayKey,
        progress: {},
        currentPhase: 1,
      };
      setState(fresh);
    }
  }

  function isCurrentTimeTask(startTime: string, endTime: string): boolean {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const nowMin = h * 60 + m;

    const toMin = (t: string) => {
      const [hh, mm] = t.split(":").map(Number);
      return hh * 60 + mm;
    };

    const sMin = toMin(startTime);
    let eMin = toMin(endTime);
    if (eMin < sMin) eMin += 24 * 60;

    let n = nowMin;
    if (n < sMin) n += 24 * 60;

    return n >= sMin && n < eMin;
  }

  const categoryBreakdown = Object.entries(
    tasks.reduce<Record<string, { total: number; done: number }>>(
      (acc, task) => {
        if (!acc[task.category]) acc[task.category] = { total: 0, done: 0 };
        acc[task.category].total++;
        if (dayProgress.completedTasks.includes(task.id)) acc[task.category].done++;
        return acc;
      },
      {}
    )
  );

  const todayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const todayDate = today.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white px-4 pt-8 pb-16">
        <div className="max-w-lg mx-auto">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-indigo-200 text-sm font-medium">{todayDate}</p>
              <h1 className="text-2xl font-bold mt-0.5">Good evening, Anshita 👋</h1>
              <p className="text-indigo-200 text-sm mt-1">
                Phase {currentPhase} • Day #{daysSinceStart + 1} of your journey
              </p>
            </div>
            <button
              onClick={handleReset}
              className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              title="Reset progress"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          <StatsBar
            streak={streak}
            completedToday={completedCount}
            totalToday={totalCount}
            resumeDaysLeft={resumeDaysCompleted}
            startDate={state.startDate}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-lg mx-auto px-4 -mt-8">
        {/* Progress card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
          <div className="flex items-center gap-4">
            <ProgressRing
              percent={progressPercent}
              size={72}
              strokeWidth={7}
              color={progressPercent === 100 ? "#22c55e" : "#6366f1"}
              label={`${progressPercent}%`}
              sublabel="done"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-800">Today — {todayName}</span>
                <button
                  onClick={handleToggleCookDay}
                  className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-semibold border transition-all ${
                    isCook
                      ? "bg-amber-100 text-amber-700 border-amber-300"
                      : "bg-gray-100 text-gray-500 border-gray-200"
                  }`}
                >
                  <ChefHat size={12} />
                  {isCook ? "Cook Day" : "No-Cook Day"}
                </button>
              </div>
              <div className="space-y-1.5">
                {categoryBreakdown.map(([cat, { total, done }]) => (
                  <div key={cat} className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${CATEGORY_COLORS[cat]?.dot ?? "bg-gray-400"}`} />
                    <span className="text-xs text-gray-600 flex-1 capitalize">{cat}</span>
                    <span className="text-xs font-semibold text-gray-700">{done}/{total}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4 bg-white rounded-xl p-1 shadow-sm border border-gray-100">
          {(
            [
              { id: "schedule", label: "Schedule", icon: Calendar },
              { id: "exercise", label: "Exercise", icon: Dumbbell },
              { id: "progress", label: "Week", icon: LayoutDashboard },
            ] as { id: Tab; label: string; icon: React.ElementType }[]
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                tab === id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === "schedule" && (
          <div className="space-y-2 pb-8">
            {tasks.map((task) => (
              <ScheduleBlock
                key={task.id}
                task={task}
                isCompleted={dayProgress.completedTasks.includes(task.id)}
                onToggle={handleToggle}
                isCurrentTime={isCurrentTimeTask(task.startTime, task.endTime)}
              />
            ))}

            {completedCount === totalCount && totalCount > 0 && (
              <div className="text-center py-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200">
                <p className="text-3xl mb-2">🎉</p>
                <p className="font-bold text-green-700">All done for today!</p>
                <p className="text-sm text-green-600">Incredible work. Sleep well.</p>
              </div>
            )}
          </div>
        )}

        {tab === "exercise" && (
          <div className="pb-8">
            <ExercisePanel startDate={state.startDate} />
          </div>
        )}

        {tab === "progress" && (
          <div className="space-y-4 pb-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <WeekView state={state} />
            </div>

            {/* Weight progress */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <h3 className="text-sm font-bold text-gray-800 mb-3">Weight Loss Journey</h3>
              <div className="space-y-3">
                {[
                  { label: "Starting", value: "81 kg", color: "text-red-500" },
                  { label: "Target", value: "61 kg", color: "text-green-600" },
                  { label: "To Lose", value: "20 kg total", color: "text-blue-600" },
                  { label: "Timeline", value: "By November 2026", color: "text-purple-600" },
                  { label: "Safe Rate", value: "~0.8 kg/week", color: "text-amber-600" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-0">
                    <span className="text-xs text-gray-500">{item.label}</span>
                    <span className={`text-sm font-bold ${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume tracker */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <h3 className="text-sm font-bold text-gray-800 mb-3">Resume Update (7-Day Sprint)</h3>
              <div className="flex gap-2">
                {Array.from({ length: 7 }, (_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      i < resumeDaysCompleted
                        ? "bg-orange-500 text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {i < resumeDaysCompleted ? "✓" : i + 1}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                {resumeDaysCompleted >= 7
                  ? "Resume fully updated!"
                  : `${resumeDaysCompleted}/7 days completed`}
              </p>
            </div>

            {/* Tips */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4">
              <h3 className="text-sm font-bold text-indigo-800 mb-2">Daily Reminders</h3>
              <ul className="space-y-1.5">
                {[
                  "LinkedIn: connect + apply every single day without fail",
                  "Product: 1 thing shipped beats 3 things planned",
                  "Rib flare: 5 min breathing before every workout",
                  "Glutes won't grow without consistent hip thrusts",
                  "Sleep 8 hrs — fat loss happens during sleep",
                ].map((tip, i) => (
                  <li key={i} className="text-xs text-indigo-700 flex items-start gap-1.5">
                    <span className="mt-0.5">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
