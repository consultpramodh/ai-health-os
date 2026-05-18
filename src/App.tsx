import React, { useMemo, useState, useEffect } from "react";
import { 
  Sparkles, Search, Camera, Bell, User, Flame, Apple, Target, Wallet, Bot, Settings, 
  Activity, Utensils, Dumbbell, LogOut, Wifi, WifiOff, Menu, X, ChevronLeft, ChevronRight, ShieldAlert,
  TrendingUp, Globe, Moon, Sun, Monitor, Clock, Smartphone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Meal, Exercise, DayPlan, GroceryItem, PhotoEstimate, HealthIntegration, TrainingPlan, 
  SwapOption, ModalState, DashboardMode, NutritionView, FitnessView, PlannerView, MealPhase,
  ThemeMode, ReportFrequency, UserProfile
} from "./types";
import { cx, createWeekFromPlan, trainingPlans, initialGroceries, initialPantry, defaultIntegrations, plannedMealCalories, completedMealCalories, completedMealProtein, workoutProgress, caloriesBurned, groupedExercises, grocerySuggestions, swaps, makeWorkout } from "./constants";
import { Modal, Panel, Mini, MacroPill } from "./components/ui/Modal";
import { Dashboard } from "./components/Dashboard";
import { Nutrition } from "./components/Nutrition";
import { Fitness } from "./components/Fitness";
import { useFirebase } from "./components/FirebaseProvider";
import { Login } from "./components/Login";
import { Onboarding } from "./components/Onboarding";
import { logout } from "./lib/firebase";
import { useUserData } from "./hooks/useUserData";
import { useGoogleCalendar } from "./hooks/useGoogleCalendar";

export default function App() {
  const { user, loading: authLoading, accessToken } = useFirebase();
  const userData = useUserData();
  const calendar = useGoogleCalendar();
  const [screen, setScreen] = useState<string>("Dashboard");
  const [selectedDay, setSelectedDay] = useState(1);
  const [dashboardRange, setDashboardRange] = useState<string>("Today");
  const [rangeMenuOpen, setRangeMenuOpen] = useState(false);
  const [dashboardMode, setDashboardMode] = useState<DashboardMode>("Quick");
  const [nutritionView, setNutritionView] = useState<NutritionView>("Meals");
  const [fitnessView, setFitnessView] = useState<FitnessView>("Workout");
  const [plannerView, setPlannerView] = useState<PlannerView>("Weekly");
  const [modal, setModal] = useState<ModalState>(null);
  const [toast, setToast] = useState("AI Health OS ready.");
  const [query, setQuery] = useState("");
  const [isOnline, setIsOnline] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  const profile = userData.profile || {
    calorieTarget: 2200,
    proteinTarget: 170,
    activeBurnTarget: 450,
    stepTarget: 8000,
    defaultDashboardMode: "Quick",
    completedOnboarding: true,
    dietaryPreferences: [],
    allergies: [],
    healthConditions: [],
    height: 175,
    weight: 70,
    gender: "Not specified",
    goal: "Be healthier",
    theme: "Dark",
    region: "Global",
    cuisines: [],
    religiousRestrictions: [],
    reportFrequency: "Weekly",
    streak: { workouts: 0, nutrition: 0, current: 0, best: 0 }
  };

  useEffect(() => {
    const root = window.document.documentElement;
    const theme = profile.theme || "System";
    if (theme === "Dark") root.classList.add("dark");
    else if (theme === "Light") root.classList.remove("dark");
    else {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      if (systemTheme === "dark") root.classList.add("dark");
      else root.classList.remove("dark");
    }
  }, [profile.theme]);

  const exerciseMinuteTarget = 45;
  const weekPlan = useMemo(() => createWeekFromPlan(trainingPlans[0]), []);
  
  const filterSafety = (items: any[], type: 'meal' | 'exercise') => {
    if (type === 'meal') {
      const religious = profile.religiousRestrictions || [];
      return items.filter(m => {
        const lowerName = m.name.toLowerCase();
        // Allergy check
        const hasAllergy = profile.allergies.some(a => lowerName.includes(a.toLowerCase()));
        if (hasAllergy) return false;
        
        // Religious check
        if (religious.includes("Hindu (No Beef)") && lowerName.includes("beef")) return false;
        if (religious.includes("Halal") && (lowerName.includes("pork") || lowerName.includes("alcohol"))) return false;
        if (religious.includes("Kosher") && (lowerName.includes("pork") || lowerName.includes("shellfish"))) return false;
        if (religious.includes("Buddhist (Veg)") && (lowerName.includes("meat") || lowerName.includes("chicken") || lowerName.includes("beef") || lowerName.includes("fish"))) return false;

        // Dietary Preference check
        if (profile.dietaryPreferences.includes("Vegetarian") && (lowerName.includes("chicken") || lowerName.includes("beef") || lowerName.includes("meat"))) return false;
        if (profile.dietaryPreferences.includes("No Meat") && (lowerName.includes("chicken") || lowerName.includes("beef") || lowerName.includes("pork"))) return false;
        if (profile.dietaryPreferences.includes("Vegan") && (lowerName.includes("chicken") || lowerName.includes("beef") || lowerName.includes("meat") || lowerName.includes("dairy") || lowerName.includes("eggs") || lowerName.includes("cheese"))) return false;
        
        return true;
      });
    }
    return items.filter(e => {
      if (profile.healthConditions.includes("Knee Issues") && e.name.toLowerCase().includes("squat")) return false;
      if (profile.healthConditions.includes("Back Pain") && e.name.toLowerCase().includes("deadlift")) return false;
      return true;
    });
  };

  const baseMeals = userData.meals.length > 0 ? userData.meals : (weekPlan[selectedDay]?.meals || []);
  const baseExercises = userData.exercises.length > 0 ? userData.exercises : (weekPlan[selectedDay]?.workout.exercises || []);
  
  const meals = filterSafety(baseMeals, 'meal');
  const exercises = filterSafety(baseExercises, 'exercise');

  const groceries = userData.groceries.length > 0 ? userData.groceries : initialGroceries;
  const pantryItems = userData.pantry.length > 0 ? userData.pantry : initialPantry;
  
  const selectedDayPlan = {
    ...weekPlan[selectedDay],
    meals,
    workout: { ...(weekPlan[selectedDay]?.workout || {}), exercises }
  } as DayPlan;

  const plannedCalories = plannedMealCalories(meals);
  const plannedProtein = meals.reduce((sum, meal) => sum + meal.protein, 0);
  const caloriesEaten = completedMealCalories(meals);
  const proteinEaten = completedMealProtein(meals);
  const nextMeal = meals.find((meal) => !meal.done);
  const groceryDoneCount = groceries.filter((item) => item.checked).length;
  const exerciseDoneCount = exercises.filter((exercise) => exercise.done).length;
  const loggedSets = exercises.reduce((sum, exercise) => sum + exercise.loggedSets, 0);
  const totalSets = exercises.reduce((sum, exercise) => sum + exercise.sets, 0);
  const dayWorkoutProgress = workoutProgress(exercises);
  const dayCaloriesBurned = caloriesBurned(exercises);
  const activeMinutes = Math.round((exerciseMinuteTarget * dayWorkoutProgress) / 100);
  const steps = 4200 + Math.round(dayWorkoutProgress * 28);

  const rangeDays = dashboardRange.includes("Week") ? weekPlan : [selectedDayPlan];
  const rangeMeals = rangeDays.flatMap((day) => filterSafety(day.meals, 'meal'));
  const rangeExercises = rangeDays.flatMap((day) => filterSafety(day.workout.exercises, 'exercise'));
  const rangeTargetMultiplier = dashboardRange.includes("Week") ? 7 : 1;
  const rangeCaloriesEaten = completedMealCalories(rangeMeals);
  const rangeProteinEaten = completedMealProtein(rangeMeals);
  const rangeCaloriesBurned = caloriesBurned(rangeExercises);
  const rangeWorkoutProgress = workoutProgress(rangeExercises);
  const rangeExerciseMinutes = Math.round((exerciseMinuteTarget * rangeTargetMultiplier * rangeWorkoutProgress) / 100);

  const actionsDone = meals.filter((meal) => meal.done).length + exerciseDoneCount + groceryDoneCount;
  const totalActions = meals.length + exercises.length + groceries.length;
  const adherence = totalActions ? Math.round((actionsDone / totalActions) * 100) : 0;

  const weeklyMeals = weekPlan.flatMap((day) => filterSafety(day.meals, 'meal'));
  const weeklyExercises = weekPlan.flatMap((day) => filterSafety(day.workout.exercises, 'exercise'));
  const weeklyPlannedCalories = plannedMealCalories(weeklyMeals);
  const weeklyLoggedCalories = completedMealCalories(weeklyMeals);
  const weeklyProteinLogged = completedMealProtein(weeklyMeals);
  const weeklyCaloriesBurned = caloriesBurned(weeklyExercises);
  const weeklyTotalSets = weeklyExercises.reduce((sum, exercise) => sum + exercise.sets, 0);
  const weeklyLoggedSets = weeklyExercises.reduce((sum, exercise) => sum + exercise.loggedSets, 0);
  const weeklyMealCompletion = weeklyMeals.length ? Math.round((weeklyMeals.filter((meal) => meal.done).length / weeklyMeals.length) * 100) : 0;
  const weeklyWorkoutCompletion = weeklyTotalSets ? Math.round((weeklyLoggedSets / weeklyTotalSets) * 100) : 0;
  const weeklyNetCalories = weeklyLoggedCalories - weeklyCaloriesBurned;

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return [...weekPlan.flatMap(d => d.meals.map(m => m.name)), ...groceries.map(g => g.name), ...weekPlan.flatMap(d => d.workout.exercises.map(e => e.name))].filter(i => i.toLowerCase().includes(q));
  }, [query, weekPlan, groceries]);

  if (authLoading || userData.loading) return <div className="min-h-screen bg-[#070713] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div></div>;
  if (!user) return <Login />;
  
  if (userData.profile && !userData.profile.completedOnboarding) {
    return <Onboarding onComplete={userData.updateProfile} />;
  }

  const logMeal = (mealId: number) => {
    const meal = meals.find(m => m.id === mealId);
    if (!meal) return;
    userData.updateMeal(String(mealId), { done: !meal.done, status: !meal.done ? "Completed" : "Ready" });
    setToast("Meal updated.");
  };

  const swapMeal = (mealId: number, swap: SwapOption) => {
    userData.updateMeal(String(mealId), { name: swap.name, cals: swap.cals, protein: swap.protein, carbs: swap.carbs, fat: swap.fat, ingredients: [...swap.ingredients], status: "AI swapped" });
    setModal(null);
    setToast(`Swapped to ${swap.name}.`);
  };

  const saveMealForm = (e: React.FormEvent<HTMLFormElement>, existing?: Meal) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const meal: Partial<Meal> = {
      type: formData.get("type") as string,
      phase: formData.get("phase") as MealPhase,
      time: formData.get("time") as string,
      name: formData.get("name") as string,
      cals: Number(formData.get("cals")),
      protein: Number(formData.get("protein")),
      status: "Custom",
      done: existing?.done || false,
    };
    if (existing) userData.updateMeal(String(existing.id), meal as Meal);
    else userData.addMeal(meal as Meal);
    setModal(null);
  };

  const NavItem = ({ label, icon: Icon }: { label: string, icon: any }) => (
    <button 
      onClick={() => { setScreen(label); setMobileMenuOpen(false); }} 
      className={cx(
        "flex items-center gap-4 px-4 py-4 rounded-2xl transition-all relative group",
        screen === label ? "bg-white text-black shadow-lg shadow-white/10" : "text-white/40 hover:bg-white/5 hover:text-white"
      )}
    >
      <Icon size={22} className="shrink-0" />
      {sidebarOpen && <span className="font-semibold whitespace-nowrap">{label}</span>}
      {screen === label && <motion.div layoutId="activeNav" className="absolute -left-2 top-4 bottom-4 w-1 bg-white rounded-full lg:-left-4" />}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#070713] font-sans text-white overflow-hidden">
      <div className="flex h-screen">
        {/* Desktop Sidebar */}
        <motion.aside 
          animate={{ width: sidebarOpen ? 280 : 88 }}
          className="hidden lg:flex flex-col h-full border-r border-white/10 bg-black/20 backdrop-blur-3xl p-4 relative z-50 shrink-0"
        >
          <div className="flex items-center gap-3 px-2 py-3 mb-8 overflow-hidden">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#080813] shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              <Sparkles className="h-6 w-6" />
            </div>
            {sidebarOpen && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-bold text-xl tracking-tight whitespace-nowrap">AI Health OS</motion.p>}
          </div>

          <nav className="flex flex-col gap-1 flex-1">
            <NavItem label="Dashboard" icon={Activity} />
            <NavItem label="Nutrition" icon={Utensils} />
            <NavItem label="Fitness" icon={Dumbbell} />
            <NavItem label="Progress" icon={TrendingUp} />
            <NavItem label="Settings" icon={Settings} />
          </nav>

          <div className="mt-auto space-y-2">
             <div className={cx("flex items-center gap-2 px-3 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest", isOnline ? "bg-[#32d74b]/10 text-[#32d74b]" : "bg-[#ff375f]/10 text-[#ff375f]")}>
                {isOnline ? <><Wifi size={14}/> {sidebarOpen && "Connected"}</> : <><WifiOff size={14}/> {sidebarOpen && "Offline"}</>}
             </div>
             <button onClick={logout} className="flex w-full items-center gap-3 px-4 py-3 rounded-2xl text-white/40 hover:bg-[#ff375f]/10 hover:text-[#ff375f] transition-all"><LogOut size={18}/> {sidebarOpen && "Logout"}</button>
          </div>

          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="absolute -right-4 top-1/2 -translate-y-1/2 h-8 w-8 bg-white text-black rounded-full flex items-center justify-center border border-white/10 shadow-xl hover:scale-110 transition-transform"
          >
            {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </motion.aside>

        {/* Mobile Header */}
        <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#070713]/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-4 z-[40]">
           <button onClick={() => setScreen("Dashboard")} className="flex items-center gap-2">
             <div className="h-8 w-8 rounded-lg bg-white flex items-center justify-center text-black"><Sparkles size={16} /></div>
             <span className="font-bold tracking-tight">Health OS</span>
           </button>
           <button onClick={() => setMobileMenuOpen(true)} className="p-2 text-white/60 hover:text-white"><Menu size={24} /></button>
        </header>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
              />
              <motion.aside 
                initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed top-0 left-0 bottom-0 w-80 bg-[#0a0a1a] z-[70] p-6 lg:hidden flex flex-col border-r border-white/10"
              >
                <div className="flex justify-between items-center mb-10">
                   <div className="flex items-center gap-2">
                      <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]"><Sparkles size={24} /></div>
                      <span className="font-bold text-xl">Health OS</span>
                   </div>
                   <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-white/40"><X size={24} /></button>
                </div>
                <nav className="flex flex-col gap-2 flex-1">
                  <NavItem label="Dashboard" icon={Activity} />
                  <NavItem label="Nutrition" icon={Utensils} />
                  <NavItem label="Fitness" icon={Dumbbell} />
                  <NavItem label="Settings" icon={Settings} />
                </nav>
                <div className="mt-auto pt-6 border-t border-white/5">
                   <button onClick={logout} className="flex w-full items-center gap-4 px-4 py-4 rounded-2xl bg-[#ff375f]/10 text-[#ff375f] font-bold"><LogOut size={20}/> Logout</button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <main className="flex-1 overflow-y-auto pt-20 lg:pt-0 bg-[#070713]">
          <div className="p-4 lg:p-10 max-w-[1600px] mx-auto">
            <header className="hidden lg:flex items-center justify-between mb-10">
              <div>
                <p className="text-sm font-mono tracking-widest text-white/30 uppercase">{selectedDayPlan.day} // {selectedDayPlan.date}</p>
                <h1 className="text-4xl font-black tracking-tight">{screen}</h1>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 focus-within:border-white/30 transition-colors">
                  <Search size={18} className="text-white/40" />
                  <input value={query} onChange={e => setQuery(e.target.value)} placeholder="System search..." className="bg-transparent outline-none text-sm w-48" />
                </div>
                <button className="rounded-2xl bg-white/10 p-3 hover:bg-white/20 transition-colors"><Bell size={22} /></button>
                <button className="rounded-2xl bg-white p-1 text-black h-12 w-12 flex items-center justify-center overflow-hidden shrink-0 shadow-lg shadow-white/5 border border-white/20">
                  {profile.profilePictureType === "custom" && profile.profilePicture ? (
                    <img src={profile.profilePicture} className="w-full h-full object-cover" />
                  ) : (profile.profilePictureType === "avatar" || profile.profilePictureType === "character") ? (
                    <span className="text-xl">{profile.profilePicture}</span>
                  ) : user.photoURL ? (
                    <img src={user.photoURL} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-sm font-bold">
                      {(profile.fullName || user.displayName || "?").split(" ").map((n: any) => n[0]).join("").toUpperCase().slice(0, 2)}
                    </span>
                  )}
                </button>
              </div>
            </header>

            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {screen === "Dashboard" && (
                  <Dashboard
                    accessToken={accessToken}
                    calendarEvents={calendar.events}
                    calendarLoading={calendar.loading}
                    calendarError={calendar.error}
                    dashboardRange={dashboardRange} setRangeMenuOpen={setRangeMenuOpen} rangeMenuOpen={rangeMenuOpen} dashboardMode={dashboardMode} setDashboardMode={setDashboardMode}
                    rangeCaloriesEaten={rangeCaloriesEaten} calorieTarget={profile.calorieTarget} rangeTargetMultiplier={rangeTargetMultiplier} rangeProteinEaten={rangeProteinEaten} rangeCaloriesBurned={rangeCaloriesBurned}
                    activeBurnTarget={profile.activeBurnTarget} rangeWorkoutProgress={rangeWorkoutProgress} adherence={adherence} actionsDone={actionsDone} totalActions={totalActions} photoEstimates={[]}
                    nextMeal={nextMeal} logMeal={logMeal} replanDay={() => setToast("Day replanned.")} reduceWorkout={() => setToast("Workout reduced.")} meals={meals} selectedDayPlan={selectedDayPlan}
                    setScreen={setScreen} setNutritionView={setNutritionView} setFitnessView={setFitnessView} setModal={setModal} rangeExerciseMinutes={rangeExerciseMinutes} exerciseMinuteTarget={exerciseMinuteTarget}
                    steps={steps} stepTarget={profile.stepTarget} plannedCalories={plannedCalories} plannedProtein={plannedProtein} weekPlan={weekPlan} setSelectedDay={setSelectedDay}
                    weeklyLoggedCalories={weeklyLoggedCalories} weeklyPlannedCalories={weeklyPlannedCalories} weeklyCaloriesBurned={weeklyCaloriesBurned} weeklyLoggedSets={weeklyLoggedSets} weeklyTotalSets={weeklyTotalSets}
                    weeklyNetCalories={weeklyNetCalories} weeklyMealCompletion={weeklyMealCompletion} weeklyWorkoutCompletion={weeklyWorkoutCompletion}
                  />
                )}

                {screen === "Nutrition" && (
                  <Nutrition
                    profile={profile as UserProfile}
                    nutritionView={nutritionView} setNutritionView={setNutritionView} replanDay={() => {}} generateGroceries={() => {}} plannedCalories={plannedCalories} caloriesEaten={caloriesEaten}
                    plannedProtein={plannedProtein} proteinEaten={proteinEaten} meals={meals} logMeal={logMeal} setModal={setModal} groceryDone={groceryDoneCount} groceries={groceries} setGroceries={() => {}}
                    pantryItems={pantryItems} estimateMealPhoto={() => {}} photoEstimates={[]} confirmEstimateAsFood={() => {}} addPhotoEstimateToMeals={() => {}} weekPlan={weekPlan}
                    setSelectedDay={setSelectedDay} weeklyPlannedCalories={weeklyPlannedCalories} weeklyProteinLogged={weeklyProteinLogged} weeklyMealCompletion={weeklyMealCompletion} renderPlanner={() => <div className="h-40 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center text-white/20 font-mono">PLANNER_READY</div>}
                    integrations={defaultIntegrations} toggleIntegration={() => {}}
                  />
                )}

                {screen === "Fitness" && (
                  <Fitness
                    fitnessView={fitnessView} setFitnessView={setFitnessView} reduceWorkout={() => {}} dayWorkoutProgress={dayWorkoutProgress} loggedSets={loggedSets} totalSets={totalSets}
                    dayCaloriesBurned={dayCaloriesBurned} activeBurnTarget={profile.activeBurnTarget} activeMinutes={activeMinutes} exerciseMinuteTarget={exerciseMinuteTarget} exerciseDone={exerciseDoneCount}
                    exercises={exercises} selectedDayPlan={selectedDayPlan} setModal={setModal} updateSelectedDay={() => {}} updateExercise={() => {}} weekPlan={weekPlan}
                    setSelectedDay={setSelectedDay} setScreen={setScreen} renderSchedule={() => <div className="h-40 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center text-white/20 font-mono">SCHEDULE_LOADED</div>}
                  />
                )}

                {screen === "Progress" && (
                  <Panel title="Biological Evolution" subtitle="Tracking projected trajectories vs real-world metabolic data.">
                    <div className="grid gap-6">
                      <div className="bg-white/5 border border-white/10 p-8 rounded-[32px]">
                         <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-bold flex items-center gap-3"><Clock className="text-white/40" /> Active Streaks</h3>
                            <div className="px-4 py-2 bg-white/10 rounded-full font-mono text-xs uppercase tracking-widest">Reports: {profile.reportFrequency}</div>
                         </div>
                         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                              { label: "Workout Streak", val: profile.streak?.workouts || 0, color: "text-[#32d74b]" },
                              { label: "Nutrition Streak", val: profile.streak?.nutrition || 0, color: "text-[#ff375f]" },
                              { label: "Current Total", val: profile.streak?.current || 0, color: "text-white" },
                              { label: "Personal Best", val: profile.streak?.best || 0, color: "text-white/40" }
                            ].map(s => (
                              <div key={s.label} className="bg-white/5 p-6 rounded-2xl border border-white/5 text-center">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2">{s.label}</p>
                                <p className={cx("text-4xl font-black", s.color)}>{s.val}</p>
                                <p className="text-[10px] font-bold text-white/20 mt-1 uppercase">Days</p>
                              </div>
                            ))}
                         </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white/5 border border-white/10 p-8 rounded-[32px]">
                           <h3 className="font-bold text-xl mb-6">Weight Trajectory</h3>
                           <div className="h-48 border-b border-l border-white/10 relative flex items-end gap-1 px-2">
                              {[35, 42, 38, 45, 41, 48, 44].map((h, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                  <div className="w-full bg-white/5 group-hover:bg-white/10 transition-colors rounded-t-lg relative" style={{ height: `${h}%` }}>
                                    {i === 6 && <div className="absolute top-0 right-0 h-4 w-4 bg-white rounded-full -translate-y-1/2 translate-x-1/2 shadow-[0_0_10px_white]" />}
                                  </div>
                                  <div className="text-[8px] font-mono text-white/20 uppercase">W{i+1}</div>
                                </div>
                              ))}
                              <div className="absolute inset-0 border-b-2 border-white/20 border-dashed translate-y-[-10%]" />
                           </div>
                           <div className="flex justify-between mt-4">
                              <p className="text-xs text-white/40 font-mono italic">-- Target Node: {profile.targetWeight}kg</p>
                              <p className="text-xs text-white font-mono font-bold">Current: {profile.weight}kg</p>
                           </div>
                        </div>

                        <div className="bg-[#ff375f]/5 border border-[#ff375f]/20 p-8 rounded-[32px]">
                           <h3 className="font-bold text-xl mb-4 flex items-center gap-2"><Bot size={20} className="text-[#ff375f]" /> AI Health Synthesis</h3>
                           <p className="text-sm text-white/60 leading-relaxed mb-6">"Current biometric analysis shows a minor stagnation in metabolic burn despite 100% adherence. Recommended logic: Increase protein ceiling by 15g and cycle 'Back Pain' safe exercises to higher intensity. Recalibrating plan for next node."</p>
                           <button className="w-full py-4 bg-[#ff375f] text-white rounded-2xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-[#ff375f]/20">Apply Optimized Plan</button>
                        </div>
                      </div>
                    </div>
                  </Panel>
                )}

                {screen === "Settings" && (
                  <Panel title="System Configuration" subtitle="Personalize nutrition parameters and security constraints.">
                    <div className="grid gap-6 md:grid-cols-2">
                       <div className="space-y-6">
                         <div className="bg-white/5 border border-white/10 p-8 rounded-[32px] hover:border-white/20 transition-colors">
                           <h3 className="font-bold text-xl mb-6 flex items-center gap-3"><Target className="text-white/40" size={24}/> Biometric Goals</h3>
                           <div className="space-y-5">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-2">Height (CM)</label>
                                  <input 
                                    type="number" defaultValue={profile.height} 
                                    onBlur={e => userData.updateProfile({ height: Number(e.target.value) })}
                                    className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 w-full focus:border-white/40 outline-none transition-colors" 
                                  />
                                </div>
                                <div>
                                  <label className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-2">Weight (KG)</label>
                                  <input 
                                    type="number" defaultValue={profile.weight} 
                                    onBlur={e => userData.updateProfile({ weight: Number(e.target.value) })}
                                    className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 w-full focus:border-white/40 outline-none transition-colors" 
                                  />
                                </div>
                                <div>
                                  <label className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-2">Target Weight (KG)</label>
                                  <input 
                                    type="number" defaultValue={profile.targetWeight} 
                                    onBlur={e => userData.updateProfile({ targetWeight: Number(e.target.value) })}
                                    className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 w-full focus:border-white/40 outline-none transition-colors" 
                                  />
                                </div>
                              </div>
                              <div>
                                <label className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-2">Objective</label>
                                <select 
                                  defaultValue={profile.goal}
                                  onChange={e => userData.updateProfile({ goal: e.target.value })}
                                  className="bg-[#070713] border border-white/10 rounded-2xl px-5 py-4 w-full focus:border-white/40 outline-none transition-colors appearance-none"
                                >
                                  {["Lose Weight", "Gain Muscle", "Maintenance", "Be Healthier", "Performance"].map(g => <option key={g} value={g}>{g}</option>)}
                                </select>
                              </div>
                              <div>
                                <label className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-2">Daily Calorie Target</label>
                                <input 
                                  type="number" defaultValue={profile.calorieTarget} 
                                  onBlur={e => userData.updateProfile({ calorieTarget: Number(e.target.value) })}
                                  className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 w-full focus:border-white/40 outline-none transition-colors" 
                                />
                              </div>
                              <div>
                                <label className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-2">Daily Protein Target (g)</label>
                                <input 
                                  type="number" defaultValue={profile.proteinTarget} 
                                  onBlur={e => userData.updateProfile({ proteinTarget: Number(e.target.value) })}
                                  className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 w-full focus:border-white/40 outline-none transition-colors" 
                                />
                              </div>
                           </div>
                         </div>

                         <div className="bg-[#ff375f]/5 border border-[#ff375f]/20 p-8 rounded-[32px]">
                           <h3 className="font-bold text-xl mb-6 flex items-center gap-3"><ShieldAlert className="text-[#ff375f]" size={24}/> Safety Constraints</h3>
                           <div className="space-y-6">
                             <div>
                               <label className="text-xs font-bold text-[#ff375f]/60 uppercase tracking-widest mb-3 block">Environmental Filters (Allergies)</label>
                               <div className="flex flex-wrap gap-2">
                                 {profile.allergies.length > 0 ? profile.allergies.map(a => (
                                    <span key={a} className="px-4 py-2 bg-[#ff375f]/10 text-[#ff375f] border border-[#ff375f]/20 rounded-xl text-xs font-bold">{a}</span>
                                 )) : <span className="text-white/20 text-xs italic">No biological restrictions recorded.</span>}
                               </div>
                               {profile.allergies.includes("Other") && (
                                  <div className="mt-3">
                                    <input 
                                      type="text" 
                                      defaultValue={profile.customAllergy}
                                      onBlur={e => userData.updateProfile({ customAllergy: e.target.value })}
                                      placeholder="Specify other allergies..."
                                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#ff375f]/40 transition-colors"
                                    />
                                  </div>
                               )}
                             </div>
                             <div>
                               <label className="text-xs font-bold text-white/20 uppercase tracking-widest mb-3 block">Cultural/Religious Boundaries</label>
                               <div className="flex flex-wrap gap-2">
                                 {profile.religiousRestrictions.length > 0 ? profile.religiousRestrictions.map(r => (
                                    <span key={r} className="px-4 py-2 bg-white/5 text-white/60 border border-white/10 rounded-xl text-xs font-medium">{r}</span>
                                 )) : <span className="text-white/20 text-xs italic">No religious dietary logic applied.</span>}
                               </div>
                             </div>
                             <div>
                               <label className="text-xs font-bold text-white/20 uppercase tracking-widest mb-3 block">Mechanical Restrictions (Conditions)</label>
                               <div className="flex flex-wrap gap-2">
                                 {profile.healthConditions.length > 0 ? profile.healthConditions.map(c => (
                                    <span key={c} className="px-4 py-2 bg-white/10 text-white/70 border border-white/10 rounded-xl text-xs font-medium">{c}</span>
                                 )) : <span className="text-white/20 text-xs italic">System clear for all physical loads.</span>}
                               </div>
                               {profile.healthConditions.includes("Other") && (
                                  <div className="mt-3">
                                    <input 
                                      type="text" 
                                      defaultValue={profile.customHealthCondition}
                                      onBlur={e => userData.updateProfile({ customHealthCondition: e.target.value })}
                                      placeholder="Specify other health conditions..."
                                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-white/30 transition-colors"
                                    />
                                  </div>
                               )}
                             </div>
                             <button 
                                onClick={() => userData.updateProfile({ completedOnboarding: false })}
                                className="w-full mt-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-white text-white hover:text-black transition-all"
                             >
                               Re-calibrate Safety Matrix
                             </button>
                           </div>
                         </div>
                       </div>

                       <div className="space-y-6">
                         <div className="bg-white/5 border border-white/10 p-8 rounded-[32px]">
                           <h3 className="font-bold text-xl mb-6 flex items-center gap-3"><Moon className="text-white/40" size={24}/> Interface Preferences</h3>
                           <div className="space-y-4">
                              <label className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-2">Visual Theme</label>
                              <div className="grid grid-cols-3 gap-2">
                                {[
                                  { id: "Light", icon: Sun },
                                  { id: "Dark", icon: Moon },
                                  { id: "System", icon: Monitor }
                                ].map(t => (
                                  <button
                                    key={t.id}
                                    onClick={() => userData.updateProfile({ theme: t.id })}
                                    className={cx(
                                      "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all",
                                      profile.theme === t.id ? "bg-white text-black border-white" : "bg-white/5 border-white/10 text-white/40 hover:border-white/20"
                                    )}
                                  >
                                    <t.icon size={20} />
                                    <span className="text-[10px] font-bold uppercase">{t.id}</span>
                                  </button>
                                ))}
                              </div>
                           </div>
                           <div className="mt-8 space-y-4">
                              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                  <Smartphone className="text-white/40" size={20} />
                                  <div>
                                    <p className="text-sm font-bold text-white">Sync with Health Connect</p>
                                    <p className="text-[10px] text-white/40 uppercase tracking-wider">Android Ecosystem Integration</p>
                                  </div>
                                </div>
                                <button 
                                  onClick={() => userData.updateProfile({ syncHealthConnect: !profile.syncHealthConnect })}
                                  className={cx(
                                    "w-12 h-6 rounded-full transition-all relative",
                                    profile.syncHealthConnect ? "bg-white" : "bg-white/10"
                                  )}
                                >
                                  <div className={cx("absolute top-1 w-4 h-4 rounded-full transition-all", profile.syncHealthConnect ? "bg-black left-7" : "bg-white/40 left-1")} />
                                </button>
                              </div>
                           </div>
                           <div className="mt-8 space-y-4">
                              <label className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-2">Report Frequency</label>
                              <div className="grid grid-cols-2 gap-2">
                                {["Daily", "Weekly", "Bi-weekly", "Monthly"].map(f => (
                                  <button
                                    key={f}
                                    onClick={() => userData.updateProfile({ reportFrequency: f })}
                                    className={cx(
                                      "p-3 rounded-xl border text-xs font-bold transition-all",
                                      profile.reportFrequency === f ? "bg-white text-black border-white" : "bg-white/5 border-white/10 text-white/40"
                                    )}
                                  >
                                    {f}
                                  </button>
                                ))}
                              </div>
                           </div>
                         </div>

                         <div className="bg-white/5 border border-white/10 p-8 rounded-[32px]">
                           <h3 className="font-bold text-xl mb-6 flex items-center gap-3"><Bell className="text-white/40" size={24}/> Notification Matrix</h3>
                           <div className="space-y-5">
                             {[
                               { id: "meals", label: "Nutritional Checkpoints" },
                               { id: "workouts", label: "Mechanical Alerts" },
                               { id: "reminders", label: "System Sync Summaries" }
                             ].map(pref => (
                               <div key={pref.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                 <span className="text-sm font-medium text-white/80">{pref.label}</span>
                                 <button 
                                   onClick={() => {
                                     const current = profile.notificationPreferences || { meals: true, workouts: true, reminders: true };
                                     userData.updateProfile({ 
                                       notificationPreferences: { ...current, [pref.id]: !current[pref.id as keyof typeof current] } 
                                     });
                                   }} 
                                   className={cx("w-14 h-7 rounded-full transition-all relative", (profile.notificationPreferences?.[pref.id as keyof typeof profile.notificationPreferences]) ? "bg-white shadow-[0_0_15px_rgba(255,255,255,0.4)]" : "bg-white/10 hover:bg-white/15")}
                                 >
                                   <div className={cx("absolute top-1 w-5 h-5 rounded-full transition-transform duration-300", (profile.notificationPreferences?.[pref.id as keyof typeof profile.notificationPreferences]) ? "bg-black left-8" : "bg-white/40 left-1")} />
                                 </button>
                               </div>
                             ))}
                           </div>
                         </div>

                         <div className="bg-white/5 border border-white/10 p-8 rounded-[32px]">
                            <h3 className="font-bold text-xl mb-2">Authenticated Node</h3>
                            <p className="text-sm text-white/40 font-mono mb-8 uppercase tracking-widest">{user.email}</p>
                            <div className="space-y-4">
                              <button onClick={logout} className="w-full py-5 bg-[#ff375f]/10 text-[#ff375f] rounded-2xl border border-[#ff375f]/20 font-black tracking-widest hover:bg-[#ff375f]/20 transition-all uppercase">Disconnect Session</button>
                              <p className="text-[10px] text-center text-white/30 px-10 uppercase font-mono leading-tight">Data integrity is maintained across cloud nodes. Session termination clears local state only.</p>
                            </div>
                         </div>
                       </div>
                    </div>
                  </Panel>
                )}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence>
              {toast && (
                <motion.div 
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  className="fixed bottom-10 right-10 bg-white text-black px-8 py-4 rounded-[24px] font-black tracking-tighter shadow-2xl flex items-center gap-4 z-50 backdrop-blur-3xl border border-white/20"
                >
                  <Sparkles size={20} className="text-black/30 animate-pulse" />
                  {toast}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {(modal?.type === "editMeal" || modal?.type === "addMeal") && (
        <Modal title={modal.type === "editMeal" ? "Refine Nutrient Data" : "Initialize Nutrient Intake"} onClose={() => setModal(null)}>
           <form onSubmit={e => saveMealForm(e, modal.type === "editMeal" ? modal.meal : undefined)} className="space-y-5">
             <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-2">Label</label>
                <input name="name" defaultValue={modal.type === "editMeal" ? modal.meal.name : ""} placeholder="Identify intake..." className="w-full p-4 bg-white/5 border border-white/10 rounded-[20px] focus:border-white/40 outline-none transition-all font-medium" />
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-2">Calories</label>
                  <input name="cals" type="number" defaultValue={modal.type === "editMeal" ? modal.meal.cals : 0} className="w-full p-4 bg-white/5 border border-white/10 rounded-[20px] focus:border-white/40 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-2">Protein (G)</label>
                  <input name="protein" type="number" defaultValue={modal.type === "editMeal" ? modal.meal.protein : 0} className="w-full p-4 bg-white/5 border border-white/10 rounded-[20px] focus:border-white/40 outline-none transition-all" />
                </div>
             </div>
             <button type="submit" className="w-full bg-white text-black py-5 rounded-[24px] font-black tracking-widest shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all uppercase">Synchronize intake</button>
           </form>
        </Modal>
      )}

      {modal?.type === "swap" && (
        <Modal title={`Recalibrate Intake Source`} onClose={() => setModal(null)}>
          <div className="space-y-3">
            <p className="text-xs text-white/40 font-mono mb-4 uppercase tracking-widest px-2">Optimizing nutrient density for active biometrics...</p>
            {swaps.map(s => (
              <button key={s.name} onClick={() => swapMeal(modal.meal.id, s)} className="w-full group text-left p-5 bg-white/5 border border-white/5 rounded-[24px] hover:bg-white/10 hover:border-white/20 transition-all flex justify-between items-center">
                <div>
                  <p className="font-bold text-lg tracking-tight group-hover:text-white transition-colors">{s.name}</p>
                  <p className="text-xs font-mono text-white/40 tracking-widest">{s.cals} CAL // {s.protein}G PROTEIN</p>
                </div>
                <ChevronRight size={20} className="text-white/20 group-hover:text-white transition-all transform group-hover:translate-x-1" />
              </button>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

