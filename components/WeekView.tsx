"use client";

import { AppState } from "@/app/types";

interface Props {
  state: AppState;
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function WeekView({ state }: Props) {
  const today = new Date();

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    const dayOfWeek = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    const key = day.toISOString().split("T")[0];
    const progress = state.progress[key];
    const isToday = key === today.toISOString().split("T")[0];
    const isPast = day < today && !isToday;
    const completed = progress?.completedTasks.length ?? 0;

    return { key, label: DAYS[i], day: day.getDate(), isToday, isPast, completed };
  });

  return (
    <div>
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">This Week</h3>
      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((d) => (
          <div
            key={d.key}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl ${
              d.isToday
                ? "bg-indigo-600 text-white"
                : d.isPast && d.completed > 0
                ? "bg-green-100 text-green-700"
                : d.isPast
                ? "bg-gray-100 text-gray-400"
                : "bg-gray-50 text-gray-600"
            }`}
          >
            <span className="text-[10px] font-medium">{d.label}</span>
            <span className="text-sm font-bold">{d.day}</span>
            {d.completed > 0 && (
              <span className={`text-[9px] font-bold ${d.isToday ? "text-indigo-200" : "text-green-600"}`}>
                {d.completed}✓
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
