"use client";

import { useState } from "react";
import { EXERCISE_PHASES, NUTRITION_TIPS, getCurrentPhase } from "@/lib/exercise";
import { ChevronDown, ChevronUp, Dumbbell, Apple, Target } from "lucide-react";

interface Props {
  startDate: string;
}

export default function ExercisePanel({ startDate }: Props) {
  const start = new Date(startDate);
  const today = new Date();
  const currentPhaseNum = getCurrentPhase(start, today);
  const [selectedPhase, setSelectedPhase] = useState(currentPhaseNum - 1);
  const [expandedDay, setExpandedDay] = useState<number | null>(0);
  const [showNutrition, setShowNutrition] = useState(false);

  const phase = EXERCISE_PHASES[selectedPhase];
  const dayOfWeek = today.getDay();
  const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

  return (
    <div className="space-y-4">
      {/* Goal Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-4 text-white">
        <div className="flex items-center gap-2 mb-1">
          <Target size={18} />
          <span className="font-bold text-sm">Your November Goal</span>
        </div>
        <p className="text-sm opacity-90">
          Lose <strong>20 kg</strong> by November — from 81 kg to 61 kg.
          Build lean muscle, strong glutes & fix rib flare.
        </p>
        <div className="mt-3 bg-white/20 rounded-lg p-2 text-xs">
          <div className="flex justify-between mb-1">
            <span>81 kg</span>
            <span>Target: 61 kg</span>
          </div>
          <div className="h-2 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{
                width: `${Math.min(
                  ((Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) * 0.08) / 20) * 100,
                  100
                )}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Phase Selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {EXERCISE_PHASES.map((p, i) => (
          <button
            key={p.phase}
            onClick={() => { setSelectedPhase(i); setExpandedDay(0); }}
            className={`flex-shrink-0 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
              selectedPhase === i
                ? "bg-green-600 text-white border-green-600"
                : i + 1 === currentPhaseNum
                ? "bg-green-50 text-green-700 border-green-300"
                : "bg-white text-gray-500 border-gray-200"
            }`}
          >
            {i + 1 === currentPhaseNum && <span className="mr-1">▶</span>}
            Phase {p.phase}
            <br />
            <span className="font-normal opacity-70">{p.weeks}</span>
          </button>
        ))}
      </div>

      {/* Phase Details */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-1">
          <Dumbbell size={15} className="text-green-700" />
          <span className="font-bold text-sm text-green-800">{phase.title}</span>
          <span className="text-[10px] text-green-600 bg-green-100 px-2 py-0.5 rounded-full">{phase.weeks}</span>
        </div>
        <p className="text-xs text-green-700">{phase.focus}</p>
      </div>

      {/* Exercise Days */}
      <div className="space-y-2">
        {phase.routine.map((day, i) => {
          const isToday = i === dayIndex && selectedPhase + 1 === currentPhaseNum;
          const isExpanded = expandedDay === i;

          return (
            <div
              key={i}
              className={`border rounded-xl overflow-hidden transition-all ${
                isToday ? "border-green-400 shadow-sm" : "border-gray-200"
              }`}
            >
              <button
                className={`w-full flex items-center justify-between p-3 text-left ${
                  isToday ? "bg-green-50" : "bg-white"
                }`}
                onClick={() => setExpandedDay(isExpanded ? null : i)}
              >
                <div>
                  <div className="flex items-center gap-2">
                    {isToday && (
                      <span className="text-[10px] bg-green-500 text-white px-2 py-0.5 rounded-full font-bold">
                        TODAY
                      </span>
                    )}
                    <span className="text-xs font-semibold text-gray-500">{day.day}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-800 mt-0.5 block">{day.title}</span>
                </div>
                {isExpanded ? (
                  <ChevronUp size={16} className="text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-gray-100 bg-white p-3 space-y-2">
                  {day.exercises.map((ex, j) => (
                    <div key={j} className="flex flex-col gap-0.5 py-2 border-b border-gray-50 last:border-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-gray-800">{ex.name}</span>
                        <span className="text-xs text-gray-500 flex-shrink-0">
                          {ex.sets && ex.reps ? `${ex.sets}×${ex.reps}` : ex.duration || ""}
                        </span>
                      </div>
                      {ex.rest && (
                        <span className="text-xs text-blue-500">Rest: {ex.rest}</span>
                      )}
                      {ex.tip && (
                        <p className="text-xs text-amber-700 bg-amber-50 rounded px-2 py-1 mt-1">
                          💡 {ex.tip}
                        </p>
                      )}
                    </div>
                  ))}
                  {day.notes && (
                    <p className="text-xs text-gray-500 italic mt-2 border-t pt-2">{day.notes}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Nutrition Section */}
      <button
        className="w-full flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-xl"
        onClick={() => setShowNutrition(!showNutrition)}
      >
        <div className="flex items-center gap-2">
          <Apple size={16} className="text-yellow-600" />
          <span className="text-sm font-bold text-yellow-800">Vegetarian Nutrition Tips</span>
        </div>
        {showNutrition ? (
          <ChevronUp size={16} className="text-yellow-600" />
        ) : (
          <ChevronDown size={16} className="text-yellow-600" />
        )}
      </button>

      {showNutrition && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 space-y-2">
          {NUTRITION_TIPS.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-yellow-900">
              <span className="mt-0.5 flex-shrink-0 w-4 h-4 bg-yellow-300 rounded-full flex items-center justify-center text-[10px] font-bold">
                {i + 1}
              </span>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
