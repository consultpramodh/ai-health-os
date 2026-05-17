import React from "react";
import { Bot, Utensils, Flame, Apple, Target, CheckCircle2, ImagePlus, Camera, Wallet, Trash2, Globe } from "lucide-react";
import { DayPlan, Meal, GroceryItem, PantryItem, PhotoEstimate, NutritionView, UserProfile } from "../types";
import { cx, plannedMealCalories, completedMealCalories, completedMealProtein } from "../constants";
import { Panel, Mini, StatCard, MacroPill } from "./ui/Modal";
import { MealCompactGroup } from "./ui/Cards";

interface NutritionProps {
  profile: UserProfile;
  nutritionView: NutritionView;
  setNutritionView: (view: NutritionView) => void;
  replanDay: () => void;
  generateGroceries: () => void;
  plannedCalories: number;
  caloriesEaten: number;
  plannedProtein: number;
  proteinEaten: number;
  meals: Meal[];
  logMeal: (id: number) => void;
  setModal: (modal: any) => void;
  groceryDone: number;
  groceries: GroceryItem[];
  setGroceries: React.Dispatch<React.SetStateAction<GroceryItem[]>>;
  pantryItems: PantryItem[];
  estimateMealPhoto: (file: File) => void;
  photoEstimates: PhotoEstimate[];
  confirmEstimateAsFood: (estimate: PhotoEstimate) => void;
  addPhotoEstimateToMeals: (estimate: PhotoEstimate) => void;
  weekPlan: DayPlan[];
  setSelectedDay: (id: number) => void;
  weeklyPlannedCalories: number;
  weeklyProteinLogged: number;
  weeklyMealCompletion: number;
  renderPlanner: () => React.ReactNode;
  integrations: any[];
  toggleIntegration: (id: any) => void;
}

export function Nutrition({
  profile,
  nutritionView,
  setNutritionView,
  replanDay,
  generateGroceries,
  plannedCalories,
  caloriesEaten,
  plannedProtein,
  proteinEaten,
  meals,
  logMeal,
  setModal,
  groceryDone,
  groceries,
  setGroceries,
  pantryItems,
  estimateMealPhoto,
  photoEstimates,
  confirmEstimateAsFood,
  addPhotoEstimateToMeals,
  weekPlan,
  setSelectedDay,
  weeklyPlannedCalories,
  weeklyProteinLogged,
  weeklyMealCompletion,
  renderPlanner,
  integrations,
  toggleIntegration
}: NutritionProps) {
  const nutritionViews: NutritionView[] = ["Meals", "Groceries", "Pantry", "Planner", "Analytics", "AI Scan"];

  const renderMeals = () => (
    <Panel title="" subtitle="" nested>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="font-bold text-xl">Active Nutrients</h3>
          {profile.region && (
            <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-[9px] font-black text-white/40 uppercase tracking-widest">
              <Globe size={12} className="text-[#64d2ff]" /> {profile.region} Context
            </div>
          )}
        </div>
        <button onClick={() => setModal({ type: "addMeal" })} className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#080813]">Add meal</button>
      </div>
      <div className="mb-6 grid gap-2 md:grid-cols-3">
        <Mini icon={Flame} title={`${plannedCalories} planned`} text={`${caloriesEaten} logged`} />
        <Mini icon={Apple} title={`${plannedProtein}g protein`} text={`${proteinEaten}g logged`} />
        <Mini icon={Target} title={`${meals.filter((meal) => meal.done).length}/${meals.length} logged`} text="Meals today" />
      </div>
      <MealCompactGroup meals={meals} onLog={logMeal} onSwap={(meal) => setModal({ type: "swap", meal })} onDetails={(meal) => setModal({ type: "meal", meal })} />
    </Panel>
  );

  const renderGroceries = () => (
    <Panel title="" subtitle="" nested>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#12121f] p-4">
        <div><p className="text-sm text-white/55">Progress</p><p className="text-xl font-semibold text-white">{groceryDone}/{groceries.length} checked</p></div>
        <div className="flex gap-2">
          <button onClick={generateGroceries} className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white">Generate from meals</button>
          <button onClick={() => setModal({ type: "addGrocery" })} className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-[#080813]">Add item</button>
        </div>
      </div>
      <div className="space-y-3">
        {groceries.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-3">
            <button onClick={() => setGroceries((prev) => prev.map((g) => g.id === item.id ? { ...g, checked: !g.checked } : g))} className="flex items-center gap-3 text-left">
              <CheckCircle2 className={cx("h-5 w-5", item.checked ? "text-[#32d74b]" : "text-white/25")} />
              <div>
                <p className={cx("text-sm font-medium", item.checked ? "text-white/40 line-through" : "text-white")}>{item.name}</p>
                <p className="text-xs text-white/50">{item.qty} • {item.category} • {item.source}</p>
              </div>
            </button>
            <div className="flex gap-2">
              <button onClick={() => setModal({ type: "editGrocery", item })} className="rounded-xl bg-white/10 px-3 py-2 text-xs text-white/60 hover:text-white">Edit</button>
              <button onClick={() => setGroceries((prev) => prev.filter((g) => g.id !== item.id))} className="rounded-xl bg-white/10 p-2 text-white/40 hover:text-white"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );

  const renderPantry = () => (
    <Panel title="" subtitle="" nested>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr]">
        <div className="space-y-3">
          {pantryItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-3">
              <div><p className="text-sm font-semibold text-white">{item.name}</p><p className="text-xs text-white/50">{item.qty} • {item.category}</p></div>
              <span className={cx("rounded-full px-3 py-1 text-xs font-medium", item.status === "In stock" && "bg-[#32d74b]/20 text-[#32d74b]", item.status === "Low" && "bg-[#ff9f0a]/20 text-[#ff9f0a]", item.status === "Use first" && "bg-[#ff375f]/20 text-[#ff375f]")}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#12121f] p-4">
          <h3 className="font-semibold text-white">Pantry-aware actions</h3>
          <p className="mt-2 text-sm text-white/50">Match pantry items against groceries and mark owned items automatically.</p>
          <button onClick={() => {}} className="mt-4 w-full rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#080813]">Match pantry to groceries</button>
        </div>
      </div>
    </Panel>
  );

  const renderPhotoScan = () => (
    <Panel title="" subtitle="" nested>
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl border border-dashed border-white/20 bg-[#12121f] p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/10 p-2"><ImagePlus className="h-5 w-5 text-[#64d2ff]" /></div>
            <div>
              <h3 className="text-base font-semibold text-white">AI Meal Photo Estimate</h3>
              <p className="mt-1 text-sm text-white/50">Upload a meal photo and the prototype will create a near-calorie estimate with macros for review.</p>
            </div>
          </div>
          <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] p-6 text-center hover:bg-white/10">
            <Camera className="h-7 w-7 text-white/65" />
            <p className="mt-2 text-sm font-semibold text-white">Add meal photo</p>
            <p className="mt-1 text-xs text-white/45">JPG, PNG, or camera upload</p>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) estimateMealPhoto(file); e.currentTarget.value = ""; }} />
          </label>
        </div>
        <div className="space-y-3">
          {photoEstimates.map((estimate) => (
            <div key={estimate.id} className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 sm:grid-cols-[120px_1fr]">
              <div className="h-28 w-full overflow-hidden rounded-xl bg-white/10 sm:h-full"><img src={estimate.imageUrl} alt="Meal estimate" className="h-full w-full object-cover" /></div>
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div><p className="text-sm font-semibold text-white">{estimate.name}</p><p className="mt-0.5 text-xs text-white/45">{estimate.category} • {estimate.confidence}% confidence</p></div>
                  <p className="text-lg font-semibold text-white">{estimate.cals}</p>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5"><MacroPill label="P" value={`${estimate.protein}g`} /><MacroPill label="C" value={`${estimate.carbs}g`} /><MacroPill label="F" value={`${estimate.fat}g`} /></div>
                {estimate.category === "Food" && <button onClick={() => addPhotoEstimateToMeals(estimate)} className="mt-3 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#080813]">Add to today’s meals</button>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );

  return (
    <Panel title="Nutrition" subtitle="Meals, groceries, pantry, and planning live in one place.">
      <div className="mb-4 rounded-2xl border border-white/10 bg-[#12121f] p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/10 p-2"><Bot className="h-4 w-4 text-[#64d2ff]" /></div>
            <div><p className="text-sm font-semibold text-white">Nutrition AI</p><p className="mt-0.5 text-xs text-white/50">Use this when meals, groceries, or pantry choices feel like too much.</p></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={replanDay} className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15">Simplify meals</button>
            <button onClick={generateGroceries} className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#080813] hover:bg-white/90">Generate groceries</button>
          </div>
        </div>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">{nutritionViews.map((view) => <button key={view} onClick={() => setNutritionView(view)} className={cx("rounded-full px-3 py-1.5 text-xs font-medium transition", nutritionView === view ? "bg-white text-[#080813]" : "bg-white/10 text-white/65 hover:bg-white/15")}>{view}</button>)}</div>
      {nutritionView === "Meals" && renderMeals()}
      {nutritionView === "Groceries" && renderGroceries()}
      {nutritionView === "Pantry" && renderPantry()}
      {nutritionView === "Planner" && renderPlanner()}
      {nutritionView === "AI Scan" && renderPhotoScan()}
    </Panel>
  );
}
