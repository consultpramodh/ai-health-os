import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Meal, Exercise, DayPlan } from "../../types";
import { cx, plannedMealCalories, workoutProgress, caloriesBurned, groupedExercises } from "../../constants";

export function MealCompactGroup({ meals, onLog, onSwap, onDetails }: { meals: Meal[]; onLog: (id: number) => void; onSwap: (meal: Meal) => void; onDetails: (meal: Meal) => void }) {
  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-white">Selected day meals</h3>
          <p className="text-[11px] text-white/45">Breakfast, lunch, snack, and dinner in one compact card.</p>
        </div>
        <div className="text-right"><p className="text-sm font-semibold text-white">{plannedMealCalories(meals)}</p><p className="text-[10px] text-white/40">planned cal</p></div>
      </div>
      <div className="grid gap-2">
        {meals.map((meal) => (
          <div key={meal.id} className="rounded-xl bg-white/[0.055] px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <button onClick={() => onLog(meal.id)} className="flex min-w-0 items-center gap-2 text-left">
                <CheckCircle2 className={cx("h-4 w-4 shrink-0", meal.done ? "text-[#32d74b]" : "text-white/25")} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">{meal.type}: {meal.name}</p>
                  <p className="truncate text-[11px] text-white/45">{meal.time} • {meal.protein}g P • {meal.carbs}g C • {meal.fat}g F</p>
                </div>
              </button>
              <div className="flex shrink-0 items-center gap-2">
                <p className="text-sm font-semibold text-white">{meal.cals}</p>
                <button onClick={() => onDetails(meal)} className="rounded-lg bg-white/10 px-2 py-1 text-[10px] text-white/65 hover:bg-white/15">Open</button>
                <button onClick={() => onSwap(meal)} className="rounded-lg bg-white/10 px-2 py-1 text-[10px] text-white/65 hover:bg-white/15">Swap</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorkoutCompactGroup({ day, onOpen }: { day: DayPlan; onOpen: () => void }) {
  const setCount = day.workout.exercises.reduce((sum, exercise) => sum + exercise.sets, 0);
  const loggedCount = day.workout.exercises.reduce((sum, exercise) => sum + exercise.loggedSets, 0);
  const burn = caloriesBurned(day.workout.exercises);
  const groups = groupedExercises(day.workout.exercises);

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-xl">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-white">Current workout</h3>
          <p className="text-[11px] text-white/45">{day.workout.name} • {day.workout.type} • {loggedCount}/{setCount} sets</p>
        </div>
        <div className="text-right"><p className="text-sm font-semibold text-white">{burn}</p><p className="text-[10px] text-white/40">burned cal</p></div>
      </div>
      {day.workout.workoutDay ? (
        <div className="space-y-2">
          {groups.map((group) => (
            <div key={group.section} className="rounded-xl bg-white/[0.055] px-3 py-2">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-white/40">{group.section}</p>
                  <p className="truncate text-sm font-medium text-white">
                    {group.items.length ? group.items.map((exercise) => exercise.name.replace(`${day.workout.name} • `, "")).slice(0, 2).join(" • ") : "None"}
                  </p>
                </div>
                <p className="shrink-0 text-xs text-white/45">{group.items.reduce((sum, exercise) => sum + exercise.sets, 0)} sets</p>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between pt-1">
            <p className="text-[11px] text-white/45">{day.workout.exercises.length} exercises scheduled</p>
            <button onClick={onOpen} className="rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#080813] hover:bg-white/90">Track</button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl bg-white/[0.055] px-3 py-3">
          <p className="text-sm font-medium text-white">Recovery / Rest Day</p>
          <p className="mt-1 text-xs text-white/45">No structured workout scheduled.</p>
        </div>
      )}
    </div>
  );
}
