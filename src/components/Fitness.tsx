import React from "react";
import { Bot, Dumbbell, Flame, Timer, CheckCircle2, Target } from "lucide-react";
import { DayPlan, FitnessView, Exercise } from "../types";
import { cx, workoutProgress, caloriesBurned, groupedExercises } from "../constants";
import { Panel, StatCard } from "./ui/Modal";
import { ExerciseRow } from "./ui/ExerciseRow";

interface FitnessProps {
  fitnessView: FitnessView;
  setFitnessView: (view: FitnessView) => void;
  reduceWorkout: () => void;
  dayWorkoutProgress: number;
  loggedSets: number;
  totalSets: number;
  dayCaloriesBurned: number;
  activeBurnTarget: number;
  activeMinutes: number;
  exerciseMinuteTarget: number;
  exerciseDone: number;
  exercises: Exercise[];
  selectedDayPlan: DayPlan;
  setModal: (modal: any) => void;
  updateSelectedDay: (updater: (day: DayPlan) => DayPlan) => void;
  updateExercise: (id: number, updater: (ex: Exercise) => Exercise) => void;
  weekPlan: DayPlan[];
  setSelectedDay: (id: number) => void;
  setScreen: (screen: string) => void;
  renderSchedule: () => React.ReactNode;
}

export function Fitness({
  fitnessView,
  setFitnessView,
  reduceWorkout,
  dayWorkoutProgress,
  loggedSets,
  totalSets,
  dayCaloriesBurned,
  activeBurnTarget,
  activeMinutes,
  exerciseMinuteTarget,
  exerciseDone,
  exercises,
  selectedDayPlan,
  setModal,
  updateSelectedDay,
  updateExercise,
  weekPlan,
  setSelectedDay,
  setScreen,
  renderSchedule
}: FitnessProps) {
  const fitnessViews: FitnessView[] = ["Workout", "Progress", "Schedule"];

  const renderWorkout = () => (
    <Panel title="" subtitle="" nested>
      <div className="grid gap-4 lg:grid-cols-4">
        <StatCard icon={Dumbbell} label="Workout Progress" value={`${dayWorkoutProgress}%`} detail={`${loggedSets} of ${totalSets} sets logged`} onClick={() => {}} accent="from-[#32d74b]/25 to-white/[0.05]" />
        <StatCard icon={Flame} label="Workout Burn" value={`${dayCaloriesBurned} cal`} detail={`${Math.max(0, activeBurnTarget - dayCaloriesBurned)} to target`} onClick={() => {}} accent="from-[#ff9f0a]/25 to-white/[0.05]" />
        <StatCard icon={Timer} label="Active Minutes" value={`${activeMinutes} min`} detail={`${Math.max(0, exerciseMinuteTarget - activeMinutes)} min left`} onClick={() => {}} accent="from-[#64d2ff]/25 to-white/[0.05]" />
        <StatCard icon={CheckCircle2} label="Exercises" value={`${exerciseDone}/${exercises.length}`} detail="completed today" onClick={() => {}} accent="from-[#bf5af2]/25 to-white/[0.05]" />
      </div>
      <div className="mt-5 rounded-2xl border border-white/10 bg-[#12121f] p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div><p className="text-sm text-white/55">Selected Workout</p><h3 className="mt-1 text-2xl font-semibold text-white">{selectedDayPlan.workout.name}</h3></div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setModal({ type: "addExercise" })} className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white">Custom exercise</button>
            <button onClick={() => {}} className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#080813]">Complete all</button>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {selectedDayPlan.workout.workoutDay ? (
          groupedExercises(selectedDayPlan.workout.exercises).map((group) => (
            <div key={group.section} className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
              <h3 className="text-sm font-semibold text-white">{group.section}</h3>
              <div className="mt-3 space-y-2">
                {group.items.map((exercise) => (
                  <ExerciseRow
                    key={exercise.id}
                    exercise={exercise}
                    onToggle={() => updateExercise(exercise.id, (ex) => ({ ...ex, done: !ex.done, loggedSets: !ex.done ? ex.sets : 0 }))}
                    onAddSet={() => updateExercise(exercise.id, (ex) => ({ ...ex, loggedSets: Math.min(ex.sets, ex.loggedSets + 1) }))}
                    onRemoveSet={() => updateExercise(exercise.id, (ex) => ({ ...ex, loggedSets: Math.max(0, ex.loggedSets - 1) }))}
                    onCustomize={() => setModal({ type: "editExercise", exercise })}
                  />
                ))}
              </div>
            </div>
          ))) : <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4"><p className="font-semibold text-white">Recovery Day</p></div>}
      </div>
    </Panel>
  );

  const renderProgress = () => (
    <Panel title="" subtitle="" nested>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Target} label="Adherence" value="85%" detail="This week" onClick={() => {}} />
        <StatCard icon={Flame} label="Total Burn" value={`${caloriesBurned(exercises)}`} detail="Today" onClick={() => {}} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-7">
        {weekPlan.map((day) => (
          <button key={day.id} onClick={() => setSelectedDay(day.id)} className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-left hover:bg-white/10">
            <p className="text-sm font-semibold text-white">{day.day}</p>
            <div className="mt-2 h-1.5 rounded-full bg-white/10"><div className="h-1.5 rounded-full bg-[#32d74b]" style={{ width: `${workoutProgress(day.workout.exercises)}%` }} /></div>
          </button>
        ))}
      </div>
    </Panel>
  );

  return (
    <Panel title="Fitness" subtitle="Workout tracking, progress, and weekly schedule live together.">
      <div className="mb-4 rounded-2xl border border-white/10 bg-[#12121f] p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/10 p-2"><Bot className="h-4 w-4 text-[#64d2ff]" /></div>
            <div><p className="text-sm font-semibold text-white">Fitness AI</p><p className="mt-0.5 text-xs text-white/50">Adjust the selected day’s workout without rebuilding the plan manually.</p></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={reduceWorkout} className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#080813] hover:bg-white/90">Reduce workout</button>
            <button onClick={() => setFitnessView("Schedule")} className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15">Change split</button>
          </div>
        </div>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">{fitnessViews.map((view) => <button key={view} onClick={() => setFitnessView(view)} className={cx("rounded-full px-3 py-1.5 text-xs font-medium transition", fitnessView === view ? "bg-white text-[#080813]" : "bg-white/10 text-white/65 hover:bg-white/15")}>{view}</button>)}</div>
      {fitnessView === "Workout" && renderWorkout()}
      {fitnessView === "Progress" && renderProgress()}
      {fitnessView === "Schedule" && renderSchedule()}
    </Panel>
  );
}
