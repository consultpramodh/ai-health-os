import React from "react";
import { Flame, Dumbbell, Target, Camera, Sparkles, ChevronRight, Apple, Timer, Footprints, BarChart3, LineChart, Calendar as CalendarIcon, ExternalLink, AlertCircle } from "lucide-react";
import { DayPlan, DashboardMode, Meal, PhotoEstimate } from "../types";
import { cx, plannedMealCalories, caloriesBurned, workoutProgress, completedMealCalories, completedMealProtein } from "../constants";
import { StatCard, Ring, Mini } from "./ui/Modal";
import { MealCompactGroup, WorkoutCompactGroup } from "./ui/Cards";
import { CalendarEvent } from "../hooks/useGoogleCalendar";

interface DashboardProps {
  accessToken: string | null;
  calendarEvents: CalendarEvent[];
  calendarLoading: boolean;
  calendarError: string | null;
  dashboardRange: string;
  setRangeMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  rangeMenuOpen: boolean;
  dashboardMode: DashboardMode;
  setDashboardMode: (mode: DashboardMode) => void;
  rangeCaloriesEaten: number;
  calorieTarget: number;
  rangeTargetMultiplier: number;
  rangeProteinEaten: number;
  rangeCaloriesBurned: number;
  activeBurnTarget: number;
  rangeWorkoutProgress: number;
  adherence: number;
  actionsDone: number;
  totalActions: number;
  photoEstimates: PhotoEstimate[];
  nextMeal?: Meal;
  logMeal: (id: number) => void;
  replanDay: () => void;
  reduceWorkout: () => void;
  meals: Meal[];
  selectedDayPlan: DayPlan;
  setScreen: (screen: string) => void;
  setNutritionView: (view: any) => void;
  setFitnessView: (view: any) => void;
  setModal: (modal: any) => void;
  rangeExerciseMinutes: number;
  exerciseMinuteTarget: number;
  steps: number;
  stepTarget: number;
  plannedCalories: number;
  plannedProtein: number;
  weekPlan: DayPlan[];
  setSelectedDay: (id: number) => void;
  weeklyLoggedCalories: number;
  weeklyPlannedCalories: number;
  weeklyCaloriesBurned: number;
  weeklyLoggedSets: number;
  weeklyTotalSets: number;
  weeklyNetCalories: number;
  weeklyMealCompletion: number;
  weeklyWorkoutCompletion: number;
}

export function Dashboard({
  accessToken,
  calendarEvents,
  calendarLoading,
  calendarError,
  dashboardRange,
  setRangeMenuOpen,
  rangeMenuOpen,
  dashboardMode,
  setDashboardMode,
  rangeCaloriesEaten,
  calorieTarget,
  rangeTargetMultiplier,
  rangeProteinEaten,
  rangeCaloriesBurned,
  activeBurnTarget,
  rangeWorkoutProgress,
  adherence,
  actionsDone,
  totalActions,
  photoEstimates,
  nextMeal,
  logMeal,
  replanDay,
  reduceWorkout,
  meals,
  selectedDayPlan,
  setScreen,
  setNutritionView,
  setFitnessView,
  setModal,
  rangeExerciseMinutes,
  exerciseMinuteTarget,
  steps,
  stepTarget,
  plannedCalories,
  plannedProtein,
  weekPlan,
  setSelectedDay,
  weeklyLoggedCalories,
  weeklyPlannedCalories,
  weeklyCaloriesBurned,
  weeklyLoggedSets,
  weeklyTotalSets,
  weeklyNetCalories,
  weeklyMealCompletion,
  weeklyWorkoutCompletion
}: DashboardProps) {
  const dashboardRanges = ["Today", "Yesterday", "This Week", "Last Week", "This Month", "Last Month"];
  const dashboardModes: DashboardMode[] = ["Quick", "Detailed"];

  const renderRangeFilter = () => (
    <div className="relative">
      <button onClick={() => setRangeMenuOpen((open) => !open)} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/75 hover:bg-white/15">
        {dashboardRange}
        <ChevronRight className={cx("h-3 w-3 transition", rangeMenuOpen && "rotate-90")} />
      </button>
      {rangeMenuOpen && (
        <div className="absolute right-0 z-30 mt-2 w-40 rounded-2xl border border-white/10 bg-[#12121f] p-1.5 shadow-2xl">
          {dashboardRanges.map((range) => (
            <button key={range} onClick={() => { setRangeMenuOpen(false); }} className={cx("w-full rounded-xl px-2.5 py-1.5 text-left text-xs transition", dashboardRange === range ? "bg-white text-[#080813]" : "text-white/70 hover:bg-white/10 hover:text-white")}>
              {range}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const renderModeToggle = () => (
    <div className="inline-flex rounded-full border border-white/10 bg-white/10 p-1">
      {dashboardModes.map((mode) => (
        <button key={mode} onClick={() => setDashboardMode(mode)} className={cx("rounded-full px-3 py-1 text-xs font-medium transition", dashboardMode === mode ? "bg-white text-[#080813]" : "text-white/60 hover:text-white")}>
          {mode}
        </button>
      ))}
    </div>
  );

  if (dashboardMode === "Quick") {
    return (
      <>
        <div className="mt-4 flex items-center justify-between gap-3">{renderRangeFilter()}{renderModeToggle()}</div>
        <section className="mt-3 rounded-2xl border border-white/10 bg-[#12121f] p-3 text-white shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-white/10 p-2"><Sparkles className="h-5 w-5 text-[#64d2ff]" /></div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-white/40">Next Best Action</p>
                <h2 className="mt-0.5 text-xl font-semibold tracking-tight">
                  {nextMeal ? `Eat: ${nextMeal.name}` : workoutProgress(selectedDayPlan.workout.exercises) === 100 ? "You’re done for today" : "Start your workout"}
                </h2>
                <p className="mt-0.5 text-xs text-white/50">One clear action before anything else.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {nextMeal ? <button onClick={() => logMeal(nextMeal.id)} className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#080813] hover:bg-white/90">Mark meal done</button> : <button onClick={() => { setScreen("Fitness"); setFitnessView("Workout"); }} className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#080813] hover:bg-white/90">Track workout</button>}
              <button onClick={replanDay} className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">Make easier</button>
              <button onClick={reduceWorkout} className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">Reduce workout</button>
            </div>
          </div>
        </section>
        <section className="mt-3 grid items-stretch gap-3 xl:grid-cols-2">
          <div className="space-y-3">
            <MealCompactGroup meals={meals} onLog={logMeal} onSwap={(meal) => setModal({ type: "swap", meal })} onDetails={(meal) => setModal({ type: "meal", meal })} />
            
            {/* Calendar Integration Widget */}
            <div className="rounded-2xl border border-white/10 bg-[#12121f] p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-[#64d2ff]/10 rounded-xl">
                    <CalendarIcon size={18} className="text-[#64d2ff]" />
                  </div>
                  <h3 className="font-bold">Google Calendar</h3>
                </div>
                {!accessToken && (
                   <span className="text-[10px] font-black text-white/20 uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md">Not Synced</span>
                )}
              </div>
              
              {!accessToken ? (
                <div className="text-center py-6">
                  <p className="text-xs text-white/40 mb-3">Connect your calendar to see your schedule alongside your health plan.</p>
                  <button onClick={() => setModal({ type: "info", title: "Calendar Sync", body: "To sync your Google Calendar, please log in with Google again to refresh permissions." })} className="text-xs font-bold text-[#64d2ff] hover:underline">Sync Calendar</button>
                </div>
              ) : calendarLoading ? (
                <div className="flex justify-center py-8"><div className="animate-spin rounded-full h-6 w-6 border-t-2 border-white/20"></div></div>
              ) : calendarError ? (
                <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs">
                  <AlertCircle size={14} /> {calendarError}
                </div>
              ) : calendarEvents.length === 0 ? (
                <p className="text-xs text-white/30 text-center py-4">No events scheduled for today.</p>
              ) : (
                <div className="space-y-2">
                  {calendarEvents.slice(0, 3).map(event => (
                    <div key={event.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors group">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">{event.summary}</p>
                        <p className="text-[10px] text-white/40 font-mono">
                          {event.start.dateTime 
                            ? new Date(event.start.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                            : "All day"}
                        </p>
                      </div>
                      <ExternalLink size={12} className="text-white/20 group-hover:text-white transition-colors" />
                    </div>
                  ))}
                  {calendarEvents.length > 3 && <p className="text-[10px] text-center text-white/20 pt-1">+ {calendarEvents.length - 3} more events</p>}
                </div>
              )}
            </div>
          </div>
          <WorkoutCompactGroup day={selectedDayPlan} onOpen={() => { setScreen("Fitness"); setFitnessView("Workout"); }} />
        </section>
        <section className="mt-3 grid gap-2 md:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Flame} label="Food Logged" value={`${rangeCaloriesEaten}/${calorieTarget * rangeTargetMultiplier}`} detail={`${rangeProteinEaten}g protein`} onClick={() => { setScreen("Nutrition"); setNutritionView("Meals"); }} accent="from-[#ff375f]/25 to-white/[0.05]" />
          <StatCard icon={Dumbbell} label="Workout Burn" value={`${rangeCaloriesBurned}/${activeBurnTarget * rangeTargetMultiplier}`} detail={`${rangeWorkoutProgress}% workout`} onClick={() => { setScreen("Fitness"); setFitnessView("Workout"); }} accent="from-[#ff9f0a]/25 to-white/[0.05]" />
          <StatCard icon={Target} label="Adherence" value={`${adherence}%`} detail={`${actionsDone} of ${totalActions} actions`} onClick={() => setDashboardMode("Detailed")} accent="from-[#64d2ff]/25 to-white/[0.05]" />
          <StatCard icon={Camera} label="Food Scan" value={`${photoEstimates.length}`} detail="scan calories anytime" onClick={() => { setScreen("Nutrition"); setNutritionView("AI Scan"); }} accent="from-[#bf5af2]/25 to-white/[0.05]" />
        </section>
      </>
    );
  }

  return (
    <>
      <div className="mt-4 flex items-center justify-between gap-3">{renderRangeFilter()}{renderModeToggle()}</div>
      <section className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Flame} label="Calories Eaten" value={`${rangeCaloriesEaten}/${calorieTarget * rangeTargetMultiplier}`} detail={`${Math.max(0, calorieTarget * rangeTargetMultiplier - rangeCaloriesEaten)} remaining`} onClick={() => setModal({ type: "info", title: "Calories Eaten", body: "This updates when meals are completed." })} accent="from-[#ff375f]/25 to-white/[0.05]" />
        <StatCard icon={Dumbbell} label="Calories Burned" value={`${rangeCaloriesBurned}/${activeBurnTarget * rangeTargetMultiplier}`} detail={`${rangeWorkoutProgress}% workout`} onClick={() => { setScreen("Fitness"); setFitnessView("Workout"); }} accent="from-[#ff9f0a]/25 to-white/[0.05]" />
        <StatCard icon={Apple} label="Protein" value={`${rangeProteinEaten}g/${170 * rangeTargetMultiplier}g`} detail={`${Math.max(0, 170 * rangeTargetMultiplier - rangeProteinEaten)}g remaining`} onClick={() => { setScreen("Nutrition"); setNutritionView("Meals"); }} accent="from-[#32d74b]/25 to-white/[0.05]" />
        <StatCard icon={Target} label="Adherence" value={`${adherence}%`} detail={`${actionsDone} of ${totalActions} actions`} onClick={() => { setScreen("Fitness"); setFitnessView("Progress"); }} accent="from-[#64d2ff]/25 to-white/[0.05]" />
      </section>
      <section className="mt-3 rounded-2xl border border-white/10 bg-[#12121f] p-3 text-white shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-white/40">Priority Action</p>
            <h2 className="mt-0.5 text-xl font-semibold tracking-tight">{nextMeal ? `Eat: ${nextMeal.name}` : workoutProgress(selectedDayPlan.workout.exercises) === 100 ? "You’re done for today" : "Start your workout"}</h2>
            <p className="mt-0.5 text-xs text-white/50">This stays above analytics so the app remains execution-first.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {nextMeal ? <button onClick={() => logMeal(nextMeal.id)} className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#080813] hover:bg-white/90">Mark meal done</button> : <button onClick={() => { setScreen("Fitness"); setFitnessView("Workout"); }} className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#080813] hover:bg-white/90">Track workout</button>}
            <button onClick={replanDay} className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">Make easier</button>
            <button onClick={reduceWorkout} className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">Reduce workout</button>
          </div>
        </div>
      </section>
      <section className="mt-3 grid items-stretch gap-3 xl:grid-cols-2">
        <MealCompactGroup meals={meals} onLog={logMeal} onSwap={(meal) => setModal({ type: "swap", meal })} onDetails={(meal) => setModal({ type: "meal", meal })} />
        <WorkoutCompactGroup day={selectedDayPlan} onOpen={() => { setScreen("Fitness"); setFitnessView("Workout"); }} />
      </section>
      <section className="mt-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
          <div className="flex items-center justify-between">
            <div><h2 className="text-lg font-semibold text-white">Energy Balance</h2><p className="mt-0.5 text-xs text-white/55">Eaten, burned, movement, and net calories.</p></div>
            <BarChart3 className="h-5 w-5 text-white/55" />
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            <Ring label="Eaten" value={rangeCaloriesEaten} target={calorieTarget * rangeTargetMultiplier} icon={Apple} tone="text-[#ff375f]" />
            <Ring label="Burned" value={rangeCaloriesBurned} target={activeBurnTarget * rangeTargetMultiplier} icon={Flame} tone="text-[#ff9f0a]" />
            <Ring label="Exercise" value={rangeExerciseMinutes} target={exerciseMinuteTarget * rangeTargetMultiplier} icon={Timer} tone="text-[#32d74b]" />
            <Ring label="Steps" value={steps} target={stepTarget} icon={Footprints} tone="text-[#64d2ff]" />
          </div>
          <div className="mt-3 grid gap-2 md:grid-cols-3">
            <Mini icon={Flame} title={`${rangeCaloriesEaten - rangeCaloriesBurned} net calories`} text="Eaten minus workout burn." />
            <Mini icon={Apple} title={`${plannedCalories} planned intake`} text="Selected day plan." />
            <Mini icon={Target} title={`${plannedProtein}g planned protein`} text="Across selected day meals." />
          </div>
        </div>
      </section>
      <section className="mt-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">Overall Analytics</h2>
              <p className="mt-0.5 text-xs text-white/55">Food consumed, workout output, adherence, and weekly net balance.</p>
            </div>
            <LineChart className="h-5 w-5 text-white/55" />
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <Mini icon={Flame} title={`${weeklyLoggedCalories} cal logged`} text={`${weeklyPlannedCalories} planned this week`} />
            <Mini icon={Dumbbell} title={`${weeklyCaloriesBurned} cal burned`} text={`${weeklyLoggedSets}/${weeklyTotalSets} sets logged`} />
            <Mini icon={Target} title={`${Math.round((weeklyMealCompletion + weeklyWorkoutCompletion) / 2)}% consistency`} text="Meal + workout completion" />
            <Mini icon={BarChart3} title={`${weeklyNetCalories} net cal`} text="Logged food minus workout burn" />
          </div>
          <div className="mt-3 grid gap-2 lg:grid-cols-7">
            {weekPlan.map((day) => {
              const dayCalories = completedMealCalories(day.meals);
              const dayBurn = caloriesBurned(day.workout.exercises);
              const dayMealPct = day.meals.length ? Math.round((day.meals.filter((meal) => meal.done).length / day.meals.length) * 100) : 0;
              const dayWorkoutPct = workoutProgress(day.workout.exercises);
              return (
                <button key={day.id} onClick={() => { setSelectedDay(day.id); }} className="rounded-xl border border-white/10 bg-white/[0.055] p-2 text-left hover:bg-white/10">
                  <p className="text-xs font-semibold text-white">{day.day}</p>
                  <p className="mt-1 text-[10px] text-white/45">Food {dayCalories} • Burn {dayBurn}</p>
                  <div className="mt-2 h-1 rounded-full bg-white/10"><div className="h-1 rounded-full bg-[#ff375f]" style={{ width: `${dayMealPct}%` }} /></div>
                  <div className="mt-1 h-1 rounded-full bg-white/10"><div className="h-1 rounded-full bg-[#32d74b]" style={{ width: `${dayWorkoutPct}%` }} /></div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      <section className="mt-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
        <h2 className="text-lg font-semibold text-white">Week</h2>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {weekPlan.map((day) => (
            <button key={day.id} onClick={() => { setSelectedDay(day.id); }} className={cx("rounded-xl p-2 text-center", selectedDayPlan.id === day.id ? "bg-white text-[#080813]" : "bg-white/10 text-white/75 hover:bg-white/15")}>
              <p className="text-sm font-semibold">{day.day}</p>
              <p className="mt-1 text-[10px] opacity-70">{day.meals.length} meals</p>
              <p className="mt-0.5 text-[10px] opacity-70">{day.workout.name}</p>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
