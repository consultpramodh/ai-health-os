import React from "react";
import { CheckCircle2, Minus, Plus } from "lucide-react";
import { Exercise } from "../../types";
import { cx } from "../../constants";

export function ExerciseRow({ exercise, onToggle, onAddSet, onRemoveSet, onCustomize }: { exercise: Exercise; onToggle: () => void; onAddSet: () => void; onRemoveSet: () => void; onCustomize: () => void; key?: number }) {
  const pct = exercise.sets <= 0 ? 0 : Math.round((exercise.loggedSets / exercise.sets) * 100);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-4">
          <button onClick={onToggle} className={cx("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm transition", exercise.done ? "bg-[#32d74b] text-[#061208]" : "bg-white/10 text-white/80 hover:bg-white/15")}>
            <CheckCircle2 className="h-4 w-4" />
          </button>
          <div>
            <p className={cx("font-medium", exercise.done ? "text-white/40 line-through" : "text-white")}>{exercise.name}</p>
            <p className="mt-1 text-sm text-white/50">{exercise.sets} sets • {exercise.reps} • {exercise.rest}s rest • {exercise.muscle}</p>
            <p className="mt-1 text-xs text-white/40">{exercise.section} • estimated {exercise.calories} cal</p>
          </div>
        </div>
        <div className="text-right"><p className="text-2xl font-semibold text-white">{exercise.loggedSets}/{exercise.sets}</p><p className="text-xs font-medium uppercase tracking-wide text-white/40">sets</p></div>
      </div>
      <div className="mt-4 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-[#32d74b] transition-all" style={{ width: `${pct}%` }} /></div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={onRemoveSet} className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-medium text-white/75 ring-1 ring-white/10 hover:bg-white/15">
          <Minus className="h-4 w-4" />Set
        </button>
        <button onClick={onAddSet} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-medium text-[#080813] hover:bg-white/90">
          <Plus className="h-4 w-4" />Log set
        </button>
        <button onClick={onCustomize} className="rounded-xl bg-white/10 px-3 py-2 text-xs font-medium text-white/75 hover:bg-white/15">Customize</button>
      </div>
    </div>
  );
}
