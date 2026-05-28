import { ExercisePhase } from "@/app/types";

export const EXERCISE_PHASES: ExercisePhase[] = [
  {
    phase: 1,
    title: "Foundation: Breathe & Move",
    weeks: "Weeks 1–4",
    focus: "Build cardio base, breathing, basic mobility. Very gentle — no guilt if you need more rest.",
    routine: [
      {
        day: "Day 1 (Monday)",
        title: "Breathwork + Gentle Walk",
        exercises: [
          { name: "Diaphragmatic Breathing", duration: "5 min", tip: "Lie on back, hand on belly. Inhale through nose 4 sec, exhale 6 sec. This directly helps rib flare." },
          { name: "March in Place", duration: "2 min on, 1 min rest × 3", tip: "Just raise knees gently, no rush. Stop if breathless." },
          { name: "Standing Calf Raises", sets: 3, reps: "10", rest: "30 sec" },
          { name: "Glute Bridge", sets: 3, reps: "8–10", rest: "30 sec", tip: "Squeeze glutes at top — feel the burn in your butt not back" },
          { name: "Wall Sit", duration: "15–20 sec × 3", rest: "45 sec" },
          { name: "Cat-Cow Stretch", duration: "2 min", tip: "Slow and controlled for spine mobility" },
        ],
        notes: "Total ~25 min. Rest freely. You will be breathless — that is normal and it WILL improve.",
      },
      {
        day: "Day 2 (Tuesday)",
        title: "Rest / Light Stretch",
        exercises: [
          { name: "Full body gentle stretch", duration: "20–30 min", tip: "YouTube: '20 min beginner full body stretch'. Focus on hips, chest, shoulders." },
        ],
        notes: "Active recovery. Drink lots of water.",
      },
      {
        day: "Day 3 (Wednesday)",
        title: "Upper Body + Core Breathing",
        exercises: [
          { name: "Diaphragmatic Breathing", duration: "5 min" },
          { name: "Wall Push-Ups", sets: 3, reps: "10", rest: "45 sec", tip: "Easier than floor push-ups — progress to floor over weeks" },
          { name: "Arm Circles", duration: "1 min each direction × 2" },
          { name: "Dead Bug (Core)", sets: 3, reps: "6 each side", rest: "30 sec", tip: "Core on floor, extend opposite arm + leg slowly. This helps rib flare massively." },
          { name: "Superman Hold", sets: 3, reps: "8", rest: "30 sec", tip: "Lie face down, lift arms and legs. Strengthens lower back & glutes." },
          { name: "Shoulder Rolls + Chest Opener", duration: "2 min" },
        ],
        notes: "Total ~25 min.",
      },
      {
        day: "Day 4 (Thursday)",
        title: "Rest / Walk",
        exercises: [
          { name: "Outdoor / indoor walk", duration: "10–15 min", tip: "Slow pace. It is okay to stop if breathless. Build up 1 min extra each week." },
        ],
      },
      {
        day: "Day 5 (Friday)",
        title: "Lower Body + Glutes Focus",
        exercises: [
          { name: "Hip Flexor Stretch", duration: "2 min each side", tip: "Kneel on one knee, shift weight forward. Helps glute activation." },
          { name: "Bodyweight Squat", sets: 3, reps: "10", rest: "45 sec", tip: "Feet hip-width, push knees out, weight in heels" },
          { name: "Glute Bridge", sets: 4, reps: "12", rest: "30 sec", tip: "This is your most important glute builder right now" },
          { name: "Side-lying Clamshell", sets: 3, reps: "12 each side", rest: "30 sec", tip: "Lie on side, open knees like a clamshell. Targets glute medius." },
          { name: "Donkey Kicks", sets: 3, reps: "12 each side", rest: "30 sec" },
          { name: "March in Place", duration: "3 min total with rest", tip: "Cardio finisher" },
        ],
        notes: "Total ~30 min. Glute focus day.",
      },
      {
        day: "Day 6 (Saturday)",
        title: "Full Body Light Circuit",
        exercises: [
          { name: "March in Place warm-up", duration: "3 min" },
          { name: "Squat", sets: 2, reps: "10" },
          { name: "Wall Push-Up", sets: 2, reps: "10" },
          { name: "Glute Bridge", sets: 2, reps: "10" },
          { name: "Dead Bug", sets: 2, reps: "6 each" },
          { name: "Standing Side Bend Stretch", duration: "2 min" },
        ],
        notes: "Lighter combined session. ~20–25 min.",
      },
      {
        day: "Day 7 (Sunday)",
        title: "Complete Rest",
        exercises: [
          { name: "No structured exercise", tip: "Walk to get water, light movement only. Sleep well — fat loss happens during recovery." },
        ],
      },
    ],
  },
  {
    phase: 2,
    title: "Build: Strength + Cardio",
    weeks: "Weeks 5–10",
    focus: "Increase duration & resistance. Add cardio intervals. Glute & core focus intensifies.",
    routine: [
      {
        day: "Day 1",
        title: "Lower Body + LISS Cardio",
        exercises: [
          { name: "Brisk Walk / March in Place", duration: "10 min continuous", tip: "By now you should manage this. Push to 12 min." },
          { name: "Sumo Squat", sets: 3, reps: "15", rest: "40 sec" },
          { name: "Hip Thrust (using sofa edge or floor)", sets: 4, reps: "15", rest: "30 sec", tip: "Your main glute builder — squeeze hard at top, hold 1 sec" },
          { name: "Reverse Lunges", sets: 3, reps: "10 each leg", rest: "40 sec" },
          { name: "Clamshell with Resistance (or band if available)", sets: 3, reps: "15 each" },
          { name: "Side Steps", duration: "2 min", tip: "Wide stance, step side to side" },
        ],
      },
      {
        day: "Day 2",
        title: "Core + Breathing (Rib Flare Focus)",
        exercises: [
          { name: "90-90 Breathing", duration: "5 min", tip: "Lie with legs on chair at 90°, breathe into lower ribs. KEY exercise for rib flare." },
          { name: "Dead Bug", sets: 4, reps: "8 each side" },
          { name: "Bird Dog", sets: 3, reps: "10 each side", tip: "On all fours, extend opposite arm and leg. Great for core stability." },
          { name: "Hollow Body Hold", duration: "10–15 sec × 4", rest: "30 sec", tip: "Lie on back, press lower back into floor, raise legs slightly." },
          { name: "Plank Hold", duration: "15–20 sec × 3", rest: "45 sec", tip: "Squeeze abs AND glutes. Rib cage pulled in." },
        ],
        notes: "Pure core day — this directly addresses rib flare over time.",
      },
      {
        day: "Day 3",
        title: "Upper Body + Cardio",
        exercises: [
          { name: "Jumping Jacks (slow)", duration: "1 min on, 1 min rest × 4", tip: "If jumping is too hard, step side jacks — no impact." },
          { name: "Push-Ups (incline or knee)", sets: 3, reps: "8–10", rest: "45 sec" },
          { name: "Tricep Dips (using chair)", sets: 3, reps: "10", rest: "40 sec" },
          { name: "Bent Over Row (using water bottles)", sets: 3, reps: "12", rest: "40 sec" },
          { name: "Shoulder Press (water bottles)", sets: 3, reps: "12", rest: "40 sec" },
          { name: "High Knees (slow pace)", duration: "30 sec on, 30 sec rest × 4" },
        ],
      },
      {
        day: "Day 4",
        title: "Active Rest — Walk + Stretch",
        exercises: [
          { name: "Walk", duration: "15–20 min", tip: "Continuous if possible. Focus on breathing rhythm." },
          { name: "Hip Flexor + Hamstring Stretch", duration: "10 min" },
        ],
      },
      {
        day: "Day 5",
        title: "Glute & Leg Power Day",
        exercises: [
          { name: "Warm-up March", duration: "5 min" },
          { name: "Bulgarian Split Squat (using chair)", sets: 3, reps: "10 each", rest: "45 sec", tip: "Hardest glute exercise — go slow, use wall for balance if needed" },
          { name: "Hip Thrust", sets: 4, reps: "18", rest: "30 sec" },
          { name: "Step-Ups (using stair or step)", sets: 3, reps: "10 each", rest: "40 sec" },
          { name: "Fire Hydrant", sets: 3, reps: "15 each", rest: "30 sec" },
          { name: "Glute Kickback", sets: 3, reps: "15 each", rest: "30 sec" },
        ],
        notes: "Your glutes will be sore. That's growth.",
      },
      {
        day: "Day 6",
        title: "HIIT Lite Circuit",
        exercises: [
          { name: "Slow High Knees", duration: "30 sec" },
          { name: "Squat", duration: "30 sec" },
          { name: "Push-Up (any level)", duration: "30 sec" },
          { name: "Glute Bridge", duration: "30 sec" },
          { name: "Rest", duration: "60 sec" },
          { name: "Repeat circuit × 3–4 rounds", tip: "This is your first real HIIT. Go slow — form > speed." },
        ],
        notes: "Total ~20–25 min with warm-up & cool-down.",
      },
      {
        day: "Day 7",
        title: "Complete Rest",
        exercises: [{ name: "Rest, hydrate, eat well" }],
      },
    ],
  },
  {
    phase: 3,
    title: "Intensify: Fat Loss Accelerator",
    weeks: "Weeks 11–18",
    focus: "Progressive overload, longer cardio, compound movements. Noticeable body recomposition.",
    routine: [
      {
        day: "Day 1",
        title: "Lower Body Strength",
        exercises: [
          { name: "Goblet Squat (heavy book / bag)", sets: 4, reps: "15", rest: "45 sec" },
          { name: "Hip Thrust (loaded with backpack)", sets: 4, reps: "20", rest: "30 sec" },
          { name: "Romanian Deadlift (bag)", sets: 3, reps: "12", rest: "45 sec", tip: "Hinge at hips, feel hamstrings stretch" },
          { name: "Jump Squats (low impact option: fast squat)", sets: 3, reps: "10", rest: "45 sec" },
          { name: "Lateral Band Walk (or no band)", sets: 3, reps: "15 each side" },
        ],
      },
      {
        day: "Day 2",
        title: "Cardio + Core",
        exercises: [
          { name: "Continuous Walk / Jog (intervals)", duration: "20 min", tip: "Walk 2 min, jog 30–60 sec, repeat. Build to 3 min walk 1 min jog." },
          { name: "Plank", duration: "30 sec × 4" },
          { name: "Side Plank", duration: "20 sec each side × 3" },
          { name: "Bicycle Crunches", sets: 3, reps: "15 each side", tip: "Slow and controlled — obliques help reduce upper body fat appearance" },
          { name: "90-90 Breathing", duration: "5 min" },
        ],
      },
      {
        day: "Day 3",
        title: "Upper Body + HIIT",
        exercises: [
          { name: "Full Push-Ups", sets: 4, reps: "10–12", rest: "45 sec" },
          { name: "Pike Push-Up (shoulders)", sets: 3, reps: "10", rest: "45 sec" },
          { name: "Bent Over Row", sets: 3, reps: "15" },
          { name: "HIIT finisher (4 rounds):", tip: "30 sec each: High Knees → Squat Jumps → Push-Up → Rest 45 sec" },
        ],
      },
      {
        day: "Day 4",
        title: "Active Rest",
        exercises: [
          { name: "30 min walk outdoors", tip: "Fasted walk in morning ideal for fat loss (even in your case: just before eating)" },
          { name: "Full body stretch", duration: "15 min" },
        ],
      },
      {
        day: "Day 5",
        title: "Glute Hypertrophy Day",
        exercises: [
          { name: "Hip Thrust (max load)", sets: 5, reps: "15–20", rest: "30 sec" },
          { name: "Sumo Deadlift", sets: 4, reps: "12" },
          { name: "Bulgarian Split Squat", sets: 4, reps: "12 each" },
          { name: "Frog Pumps", sets: 3, reps: "25", tip: "Lie on back, soles of feet together, pump hips up fast. Burn!" },
          { name: "Donkey Kicks + Pulses", sets: 3, reps: "15+10 pulses each" },
        ],
        notes: "This is the primary session for building glutes and lean lower body.",
      },
      {
        day: "Day 6",
        title: "Full Body HIIT",
        exercises: [
          { name: "5 exercise circuit, 40 sec work / 20 sec rest:", tip: "Squat Jump → Push-Up → Hip Thrust → High Knees → Plank. 4–5 rounds." },
        ],
        notes: "Total ~30 min. Highest calorie burn session of the week.",
      },
      {
        day: "Day 7",
        title: "Rest",
        exercises: [{ name: "Sleep well, eat protein, drink water" }],
      },
    ],
  },
  {
    phase: 4,
    title: "Peak: Maintain & Recompose",
    weeks: "Weeks 19–24+",
    focus: "Maintain fat loss momentum, add complexity. By now cardio should be much improved.",
    routine: [
      {
        day: "Every Day",
        title: "Continue Phase 3 with progression",
        exercises: [
          { name: "Add resistance wherever possible", tip: "Fill a backpack with books for squats, hip thrusts, rows" },
          { name: "Increase cardio to 30–40 min continuous walk/jog" },
          { name: "Add 1 extra set to each exercise" },
          { name: "Track progressive overload weekly", tip: "If you can do 15 reps easily, that weight/resistance is too light" },
        ],
        notes: "By November you should be at or near 61 kg with significantly better fitness.",
      },
    ],
  },
];

export const NUTRITION_TIPS = [
  "Eat protein at every meal — dal, paneer, curd, chickpeas, tofu, eggs (if vegetarian-ok), rajma",
  "Avoid maida, sugar, packaged snacks, fried foods",
  "Eat 2 large meals + 1 small snack daily (aligns with your schedule)",
  "Drink 2.5–3L water daily — especially important post-workout",
  "Post-workout: Greek yogurt + banana OR sprouts chaat",
  "Pre-sleep snack (if hungry): warm milk + small handful of nuts",
  "Focus on fiber: vegetables, salads, whole grains like brown rice, oats, ragi",
  "Avoid liquid calories — no juice, soda, chai with too much sugar",
];

export function getCurrentPhase(startDate: Date, today: Date): number {
  const weekNumber = Math.floor(
    (today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 7)
  ) + 1;
  if (weekNumber <= 4) return 1;
  if (weekNumber <= 10) return 2;
  if (weekNumber <= 18) return 3;
  return 4;
}
