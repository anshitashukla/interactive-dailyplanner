"use client";

import { Flame, CheckCircle2, Dumbbell, FileText, Scale } from "lucide-react";

interface Props {
  streak: number;
  completedToday: number;
  totalToday: number;
  resumeDaysLeft: number;
  startDate: string;
}

export default function StatsBar({ streak, completedToday, totalToday, resumeDaysLeft, startDate }: Props) {
  const start = new Date(startDate);
  const today = new Date();
  const daysSinceStart = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

  const targetWeight = 61;
  const currentEstimatedLoss = Math.min(daysSinceStart * 0.08, 20);
  const weightNow = Math.max(81 - currentEstimatedLoss, targetWeight);

  const stats = [
    {
      icon: Flame,
      label: "Streak",
      value: `${streak}d`,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      icon: CheckCircle2,
      label: "Today",
      value: `${completedToday}/${totalToday}`,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: FileText,
      label: "Resume",
      value: resumeDaysLeft >= 7 ? "Done!" : `${resumeDaysLeft}/7d`,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      icon: Scale,
      label: "Est. Weight",
      value: `~${weightNow.toFixed(1)}kg`,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: Dumbbell,
      label: "Day",
      value: `#${daysSinceStart}`,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="grid grid-cols-5 gap-2">
      {stats.map((s) => (
        <div key={s.label} className={`${s.bg} rounded-xl p-3 flex flex-col items-center gap-1`}>
          <s.icon size={18} className={s.color} />
          <span className={`text-base font-bold ${s.color}`}>{s.value}</span>
          <span className="text-[10px] text-gray-500 font-medium">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
