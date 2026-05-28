"use client";

import { ScheduleTask } from "@/app/types";
import { CATEGORY_COLORS, CATEGORY_LABELS, formatTime } from "@/lib/schedule";
import { Check, Clock } from "lucide-react";

interface Props {
  task: ScheduleTask;
  isCompleted: boolean;
  onToggle: (id: string) => void;
  isCurrentTime?: boolean;
}

export default function ScheduleBlock({ task, isCompleted, onToggle, isCurrentTime }: Props) {
  const colors = CATEGORY_COLORS[task.category];

  return (
    <div
      className={`
        relative flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer
        ${isCompleted ? "opacity-60" : ""}
        ${isCurrentTime ? "ring-2 ring-indigo-400 shadow-md" : ""}
        ${colors.bg} ${colors.border}
        hover:shadow-sm
      `}
      onClick={() => onToggle(task.id)}
    >
      {isCurrentTime && (
        <span className="absolute -top-2 left-3 text-[10px] bg-indigo-500 text-white px-2 py-0.5 rounded-full font-semibold">
          NOW
        </span>
      )}

      <button
        className={`
          mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
          ${isCompleted
            ? "bg-green-500 border-green-500"
            : `border-current ${colors.text} bg-white`
          }
        `}
        onClick={(e) => { e.stopPropagation(); onToggle(task.id); }}
      >
        {isCompleted && <Check size={11} strokeWidth={3} className="text-white" />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className={`font-semibold text-sm ${isCompleted ? "line-through" : ""} text-gray-800`}>
            {task.title}
          </span>
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} border ${colors.border}`}>
            {CATEGORY_LABELS[task.category]}
          </span>
        </div>

        <div className={`flex items-center gap-3 mt-1 text-xs ${colors.text}`}>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {formatTime(task.startTime)} – {formatTime(task.endTime)}
          </span>
          <span className="opacity-70">{task.duration}</span>
        </div>

        {task.description && (
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">{task.description}</p>
        )}
      </div>
    </div>
  );
}
