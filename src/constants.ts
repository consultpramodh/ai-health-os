import { Exercise, Meal, TrainingPlan, GroceryItem, PantryItem, HealthIntegration, SwapOption, DayPlan, WorkoutType, MealPhase } from "./types";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function makeExercise(id: number, section: Exercise["section"], name: string, sets: number, reps: string, rest: number, muscle: string, calories: number): Exercise {
  return { id, section, name, sets, reps, rest, muscle, calories, done: false, loggedSets: 0 };
}

export const warmUp = [
  makeExercise(1001, "Warm-up", "Arm Circles", 2, "30 sec", 20, "Shoulders", 12),
  makeExercise(1002, "Warm-up", "Band Pull-Aparts", 2, "15", 30, "Upper Back", 14),
];

export const coolDown = [
  makeExercise(2001, "Cool down", "Chest Doorway Stretch", 2, "30 sec", 15, "Chest", 8),
  makeExercise(2002, "Cool down", "Lat Stretch", 2, "30 sec", 15, "Back", 8),
];

export const exerciseLibrary = {
  upper: [
    makeExercise(1, "Workout", "Dumbbell Bench Press", 4, "8-10", 90, "Chest", 70),
    makeExercise(2, "Workout", "One-Arm Dumbbell Row", 4, "10/side", 75, "Back", 65),
    makeExercise(3, "Workout", "Seated Shoulder Press", 3, "8-10", 75, "Shoulders", 55),
    makeExercise(4, "Workout", "Incline Push-Ups", 3, "AMRAP", 60, "Chest", 45),
  ],
  lower: [
    makeExercise(11, "Workout", "Goblet Squat", 4, "8-10", 90, "Quads", 80),
    makeExercise(12, "Workout", "Romanian Deadlift", 4, "8-10", 90, "Hamstrings", 78),
    makeExercise(13, "Workout", "Reverse Lunge", 3, "10/side", 75, "Glutes", 64),
    makeExercise(14, "Workout", "Standing Calf Raise", 3, "12-15", 45, "Calves", 35),
  ],
  pull: [
    makeExercise(21, "Workout", "Lat Pulldown", 4, "8-10", 90, "Lats", 66),
    makeExercise(22, "Workout", "Seated Cable Row", 4, "10-12", 75, "Back", 62),
    makeExercise(23, "Workout", "Rear Delt Fly", 3, "12-15", 60, "Rear Delts", 42),
    makeExercise(24, "Workout", "Dumbbell Curl", 3, "10-12", 60, "Biceps", 35),
  ],
  push: [
    makeExercise(31, "Workout", "Incline Dumbbell Press", 4, "8-10", 90, "Chest", 68),
    makeExercise(32, "Workout", "Shoulder Press", 4, "8-10", 75, "Shoulders", 58),
    makeExercise(33, "Workout", "Cable Fly", 3, "12-15", 60, "Chest", 42),
    makeExercise(34, "Workout", "Triceps Pressdown", 3, "10-12", 60, "Triceps", 36),
  ],
  cardio: [
    makeExercise(41, "Workout", "Incline Walk", 1, "25 min", 0, "Cardio", 180),
    makeExercise(42, "Workout", "Bike Intervals", 6, "45 sec hard", 60, "Conditioning", 140),
  ],
  mobility: [
    makeExercise(51, "Workout", "World's Greatest Stretch", 2, "5/side", 30, "Mobility", 22),
    makeExercise(52, "Workout", "Hip Airplanes", 2, "6/side", 30, "Hips", 18),
    makeExercise(53, "Workout", "Thoracic Rotations", 2, "8/side", 30, "Spine", 16),
  ],
  full: [
    makeExercise(61, "Workout", "Goblet Squat", 3, "10", 75, "Legs", 62),
    makeExercise(62, "Workout", "Dumbbell Bench Press", 3, "8-10", 75, "Chest", 58),
    makeExercise(63, "Workout", "One-Arm Row", 3, "10/side", 75, "Back", 56),
    makeExercise(64, "Workout", "Farmer Carry", 4, "30 sec", 60, "Grip/Core", 50),
  ],
};

export function cloneExercises(exercises: Exercise[], dayIndex: number, workoutName: string) {
  return exercises.map((exercise) => ({
    ...exercise,
    id: exercise.id + dayIndex * 10000,
    name: exercise.section === "Workout" ? `${workoutName} • ${exercise.name}` : exercise.name,
    done: false,
    loggedSets: 0,
  }));
}

export function makeWorkout(main: Exercise[], dayIndex: number, workoutName: string) {
  return cloneExercises([...warmUp, ...main, ...coolDown], dayIndex, workoutName);
}

export function makeMeal(id: number, type: string, phase: MealPhase, time: string, name: string, cals: number, protein: number, carbs: number, fat: number, status: string, ingredients: string[]): Meal {
  return { id, type, phase, time, name, cals, protein, carbs, fat, status, done: false, ingredients };
}

export const baseMealsByDay: Meal[][] = [
  [
    makeMeal(101, "Breakfast", "Start", "8:00 AM", "Greek Yogurt Protein Bowl", 450, 42, 45, 12, "Ready in 5 min", ["Greek yogurt", "berries", "protein powder"]),
    makeMeal(102, "Lunch", "Middle", "12:30 PM", "Chicken Rice Power Bowl", 690, 58, 74, 18, "Meal prep friendly", ["chicken", "rice", "mixed greens"]),
    makeMeal(103, "Dinner", "End", "7:30 PM", "Salmon, Potatoes & Greens", 710, 52, 56, 30, "Pantry match 62%", ["salmon", "potatoes", "greens"]),
  ],
  [
    makeMeal(201, "Breakfast", "Start", "8:30 AM", "Egg White Breakfast Tacos", 390, 36, 34, 10, "Light start", ["eggs", "wraps"]),
    makeMeal(202, "Lunch", "Middle", "12:30 PM", "Turkey Avocado Wrap", 520, 46, 42, 18, "Portable", ["turkey", "avocado", "wraps"]),
    makeMeal(203, "Snack", "Middle", "4:00 PM", "Egg Wrap + Fruit", 330, 28, 34, 10, "Budget pick", ["eggs", "wraps", "fruit"]),
    makeMeal(204, "Dinner", "End", "7:30 PM", "Tofu Stir Fry", 540, 34, 58, 18, "Quick dinner", ["tofu", "vegetables", "rice"]),
  ],
  [
    makeMeal(301, "Breakfast", "Start", "8:00 AM", "Protein Oats", 480, 38, 62, 11, "Higher carb", ["oats", "protein powder"]),
    makeMeal(302, "Lunch", "Middle", "1:00 PM", "Chicken Burrito Bowl", 650, 55, 68, 17, "Training fuel", ["chicken", "rice", "beans"]),
    makeMeal(303, "Dinner", "End", "7:30 PM", "Paneer Protein Bowl", 610, 38, 52, 26, "Vegetarian option", ["paneer", "rice", "greens"]),
  ],
  [
    makeMeal(401, "Breakfast", "Start", "9:00 AM", "Cottage Cheese Bowl", 360, 35, 28, 12, "Rest day light", ["cottage cheese", "berries"]),
    makeMeal(402, "Lunch", "Middle", "1:00 PM", "Chicken Salad Plate", 560, 52, 34, 22, "Lower carb", ["chicken", "salad", "olive oil"]),
    makeMeal(403, "Snack", "Middle", "4:30 PM", "Protein Smoothie", 290, 32, 26, 6, "Simple", ["protein powder", "banana"]),
    makeMeal(404, "Dinner", "End", "7:30 PM", "Turkey Lettuce Bowls", 510, 46, 38, 18, "Low effort", ["turkey", "lettuce"]),
  ],
  [
    makeMeal(501, "Breakfast", "Start", "8:00 AM", "Greek Yogurt Protein Bowl", 450, 42, 45, 12, "Repeat favorite", ["Greek yogurt", "berries"]),
    makeMeal(502, "Lunch", "Middle", "12:30 PM", "Chicken Rice Power Bowl", 690, 58, 74, 18, "Training fuel", ["chicken", "rice", "greens"]),
    makeMeal(503, "Dinner", "End", "7:30 PM", "Lean Turkey Bowl", 640, 56, 54, 20, "High protein", ["turkey", "rice", "vegetables"]),
  ],
  [
    makeMeal(601, "Breakfast", "Start", "9:00 AM", "Egg Wrap + Fruit", 330, 28, 34, 10, "Easy start", ["eggs", "wraps", "fruit"]),
    makeMeal(602, "Lunch", "Middle", "1:00 PM", "Paneer Protein Bowl", 610, 38, 52, 26, "Balanced", ["paneer", "rice", "greens"]),
    makeMeal(603, "Snack", "Middle", "4:00 PM", "Protein Smoothie", 290, 32, 26, 6, "Quick", ["protein powder", "banana"]),
    makeMeal(604, "Dinner", "End", "8:00 PM", "Chicken Burrito Bowl", 650, 55, 68, 17, "Flexible", ["chicken", "rice", "beans"]),
  ],
  [
    makeMeal(701, "Breakfast", "Start", "9:30 AM", "Protein Oats", 480, 38, 62, 11, "Slow morning", ["oats", "protein powder"]),
    makeMeal(702, "Lunch", "Middle", "1:30 PM", "Turkey Avocado Wrap", 520, 46, 42, 18, "Light prep", ["turkey", "avocado", "wraps"]),
    makeMeal(703, "Dinner", "End", "7:30 PM", "Salmon, Potatoes & Greens", 710, 52, 56, 30, "End strong", ["salmon", "potatoes", "greens"]),
  ],
];

export const trainingPlans: TrainingPlan[] = [
  {
    id: "upper-lower-4",
    name: "4-Day Upper / Lower",
    summary: "Balanced strength split with recovery days.",
    daysPerWeek: 4,
    bestFor: "Strength + fat loss consistency",
    schedule: [
      { dayIndex: 0, workout: "Upper", type: "Strength", workoutDay: true, focus: "Upper strength", exercises: exerciseLibrary.upper },
      { dayIndex: 1, workout: "Cardio", type: "Cardio", workoutDay: true, focus: "Conditioning", exercises: exerciseLibrary.cardio },
      { dayIndex: 2, workout: "Lower", type: "Strength", workoutDay: true, focus: "Lower strength", exercises: exerciseLibrary.lower },
      { dayIndex: 3, workout: "Rest", type: "Rest", workoutDay: false, focus: "Recovery", exercises: [] },
      { dayIndex: 4, workout: "Full", type: "Strength", workoutDay: true, focus: "Full body", exercises: exerciseLibrary.full },
      { dayIndex: 5, workout: "Rest", type: "Rest", workoutDay: false, focus: "Recovery", exercises: [] },
      { dayIndex: 6, workout: "Rest", type: "Rest", workoutDay: false, focus: "Recovery", exercises: [] },
    ],
  },
  {
    id: "ppl-5",
    name: "5-Day Push / Pull / Legs + Cardio",
    summary: "Higher-frequency training with conditioning.",
    daysPerWeek: 5,
    bestFor: "Muscle gain + conditioning",
    schedule: [
      { dayIndex: 0, workout: "Push", type: "Strength", workoutDay: true, focus: "Chest, shoulders, triceps", exercises: exerciseLibrary.push },
      { dayIndex: 1, workout: "Pull", type: "Strength", workoutDay: true, focus: "Back and biceps", exercises: exerciseLibrary.pull },
      { dayIndex: 2, workout: "Legs", type: "Strength", workoutDay: true, focus: "Lower body", exercises: exerciseLibrary.lower },
      { dayIndex: 3, workout: "Cardio", type: "Cardio", workoutDay: true, focus: "Conditioning", exercises: exerciseLibrary.cardio },
      { dayIndex: 4, workout: "Mobility", type: "Mobility", workoutDay: true, focus: "Movement quality", exercises: exerciseLibrary.mobility },
      { dayIndex: 5, workout: "Rest", type: "Rest", workoutDay: false, focus: "Recovery", exercises: [] },
      { dayIndex: 6, workout: "Rest", type: "Rest", workoutDay: false, focus: "Recovery", exercises: [] },
    ],
  },
  {
    id: "full-body-3",
    name: "3-Day Full Body",
    summary: "Low-friction plan for busy weeks.",
    daysPerWeek: 3,
    bestFor: "Beginners and busy schedules",
    schedule: [
      { dayIndex: 0, workout: "Full A", type: "Strength", workoutDay: true, focus: "Full body A", exercises: exerciseLibrary.full },
      { dayIndex: 1, workout: "Rest", type: "Rest", workoutDay: false, focus: "Recovery", exercises: [] },
      { dayIndex: 2, workout: "Full B", type: "Strength", workoutDay: true, focus: "Full body B", exercises: exerciseLibrary.upper },
      { dayIndex: 3, workout: "Rest", type: "Rest", workoutDay: false, focus: "Recovery", exercises: [] },
      { dayIndex: 4, workout: "Full C", type: "Strength", workoutDay: true, focus: "Full body C", exercises: exerciseLibrary.lower },
      { dayIndex: 5, workout: "Mobility", type: "Mobility", workoutDay: true, focus: "Optional mobility", exercises: exerciseLibrary.mobility },
      { dayIndex: 6, workout: "Rest", type: "Rest", workoutDay: false, focus: "Recovery", exercises: [] },
    ],
  },
];

export function createWeekFromPlan(plan: TrainingPlan): DayPlan[] {
  const labels = [
    { day: "Mon", date: "May 18", monthDay: 18 },
    { day: "Tue", date: "May 19", monthDay: 19 },
    { day: "Wed", date: "May 20", monthDay: 20 },
    { day: "Thu", date: "May 21", monthDay: 21 },
    { day: "Fri", date: "May 22", monthDay: 22 },
    { day: "Sat", date: "May 23", monthDay: 23 },
    { day: "Sun", date: "May 24", monthDay: 24 },
  ];

  return labels.map((label, index) => {
    const schedule = plan.schedule.find((item) => item.dayIndex === index) ?? plan.schedule[0];
    return {
      id: index,
      day: label.day,
      date: label.date,
      monthDay: label.monthDay,
      meals: baseMealsByDay[index].map((meal) => ({ ...meal, ingredients: [...meal.ingredients] })),
      workout: {
        name: schedule.workout,
        type: schedule.type,
        workoutDay: schedule.workoutDay,
        focus: schedule.focus,
        exercises: schedule.workoutDay ? makeWorkout(schedule.exercises, index, schedule.workout) : [],
      },
    };
  });
}

export const initialGroceries: GroceryItem[] = [
  { id: 1, name: "Chicken breast", qty: "1.5 kg", category: "Protein", checked: false, source: "meal-plan" },
  { id: 2, name: "Greek yogurt", qty: "1 tub", category: "Dairy", checked: false, source: "meal-plan" },
  { id: 3, name: "Rice", qty: "Already have", category: "Pantry", checked: true, source: "pantry" },
  { id: 4, name: "Eggs", qty: "12 pack", category: "Protein", checked: false, source: "meal-plan" },
];

export const initialPantry: PantryItem[] = [
  { id: 1, name: "Rice", qty: "2 kg", category: "Carbs", status: "In stock" },
  { id: 2, name: "Potatoes", qty: "1 kg", category: "Carbs", status: "Use first" },
  { id: 3, name: "Olive oil", qty: "Half bottle", category: "Fats", status: "Low" },
  { id: 4, name: "Protein powder", qty: "8 servings", category: "Protein", status: "In stock" },
];

export const swaps: SwapOption[] = [
  { name: "Turkey Avocado Wrap", cals: 520, protein: 46, carbs: 42, fat: 18, ingredients: ["turkey", "avocado", "wraps"] },
  { name: "Paneer Protein Bowl", cals: 610, protein: 38, carbs: 52, fat: 26, ingredients: ["paneer", "rice", "greens"] },
  { name: "Chicken Burrito Bowl", cals: 650, protein: 55, carbs: 68, fat: 17, ingredients: ["chicken", "rice", "beans"] },
  { name: "Tofu Stir Fry", cals: 540, protein: 34, carbs: 58, fat: 18, ingredients: ["tofu", "vegetables", "rice"] },
  { name: "Egg White Breakfast Tacos", cals: 390, protein: 36, carbs: 34, fat: 10, ingredients: ["eggs", "wraps"] },
];

export const defaultIntegrations: HealthIntegration[] = [
  {
    id: "apple",
    name: "Apple Fitness / Health",
    platform: "iPhone + Apple Watch",
    description: "Sync workouts, active energy, steps, rings, heart rate, and activity history into Apple’s ecosystem.",
    status: "Not connected",
  },
  {
    id: "google",
    name: "Google Fit / Health Connect",
    platform: "Android",
    description: "Sync workouts, steps, calories burned, and activity summaries through Android’s health layer.",
    status: "Not connected",
  },
];

export function completedMealCalories(meals: Meal[]) {
  return meals.filter((meal) => meal.done).reduce((sum, meal) => sum + meal.cals, 0);
}

export function completedMealProtein(meals: Meal[]) {
  return meals.filter((meal) => meal.done).reduce((sum, meal) => sum + meal.protein, 0);
}

export function plannedMealCalories(meals: Meal[]) {
  return meals.reduce((sum, meal) => sum + meal.cals, 0);
}

export function workoutProgress(exercises: Exercise[]) {
  const totalSets = exercises.reduce((sum, exercise) => sum + exercise.sets, 0);
  const loggedSets = exercises.reduce((sum, exercise) => sum + exercise.loggedSets, 0);
  return totalSets === 0 ? 0 : Math.round((loggedSets / totalSets) * 100);
}

export function caloriesBurned(exercises: Exercise[]) {
  return exercises.reduce((sum, exercise) => {
    if (!exercise.sets) return sum;
    const logged = Math.min(exercise.sets, Math.max(0, exercise.loggedSets));
    return sum + Math.round((exercise.calories * logged) / exercise.sets);
  }, 0);
}

export function groupedExercises(exercises: Exercise[]) {
  return ["Warm-up", "Workout", "Cool down"].map((section) => ({
    section: section as Exercise["section"],
    items: exercises.filter((exercise) => exercise.section === section),
  }));
}

export function grocerySuggestions(meals: Meal[], existing: GroceryItem[]) {
  const existingNames = new Set(existing.map((item) => item.name.toLowerCase()));
  const suggestions: GroceryItem[] = [];

  meals.flatMap((meal) => meal.ingredients).forEach((ingredient) => {
    const name = ingredient.trim();
    if (!name || existingNames.has(name.toLowerCase())) return;
    existingNames.add(name.toLowerCase());
    suggestions.push({ id: Date.now() + suggestions.length, name, qty: "as needed", category: "Meal ingredients", checked: false, source: "meal-plan" });
  });

  return suggestions;
}
