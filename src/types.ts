export type MealPhase = "Start" | "Middle" | "End";
export type WorkoutType = "Strength" | "Cardio" | "Mobility" | "Rest";
export type SourceType = "manual" | "meal-plan" | "pantry";
export type IntegrationStatus = "Not connected" | "Connected";
export type DashboardMode = "Quick" | "Detailed";
export type ThemeMode = "Light" | "Dark" | "System";
export type ReportFrequency = "Daily" | "Weekly" | "Bi-weekly" | "Monthly";

export type NutritionView = "Meals" | "Groceries" | "Pantry" | "Planner" | "Analytics" | "AI Scan";
export type FitnessView = "Workout" | "Progress" | "Schedule";
export type PlannerView = "Daily" | "Weekly" | "Monthly" | "Workout Schedule";

export type Meal = {
  id: number;
  type: string;
  phase: MealPhase;
  time: string;
  name: string;
  cals: number;
  protein: number;
  carbs: number;
  fat: number;
  status: string;
  done: boolean;
  ingredients: string[];
};

export type Exercise = {
  id: number;
  section: "Warm-up" | "Workout" | "Cool down";
  name: string;
  sets: number;
  reps: string;
  rest: number;
  muscle: string;
  calories: number;
  done: boolean;
  loggedSets: number;
};

export type DayPlan = {
  id: number;
  day: string;
  date: string;
  monthDay: number;
  meals: Meal[];
  workout: {
    name: string;
    type: WorkoutType;
    workoutDay: boolean;
    focus: string;
    exercises: Exercise[];
  };
};

export type GroceryItem = {
  id: number;
  name: string;
  qty: string;
  category: string;
  checked: boolean;
  source: SourceType;
};

export type PantryItem = {
  id: number;
  name: string;
  qty: string;
  category: string;
  status: "In stock" | "Low" | "Use first";
};

export type PhotoEstimate = {
  id: number;
  imageUrl: string;
  name: string;
  cals: number;
  protein: number;
  carbs: number;
  fat: number;
  confidence: number;
  category: "Food" | "Not food" | "Needs review";
  note: string;
};

export type HealthIntegration = {
  id: "apple" | "google";
  name: string;
  platform: string;
  description: string;
  status: IntegrationStatus;
};

export type TrainingPlan = {
  id: string;
  name: string;
  summary: string;
  daysPerWeek: number;
  bestFor: string;
  schedule: Array<{
    dayIndex: number;
    workout: string;
    type: WorkoutType;
    workoutDay: boolean;
    focus: string;
    exercises: Exercise[];
  }>;
};

export type SwapOption = {
  name: string;
  cals: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
};

export type NotificationSettings = {
  meals: boolean;
  workouts: boolean;
  reminders: boolean;
};

export type UserProfile = {
  userId: string;
  fullName: string;
  email: string;
  // Personal Details
  height?: number; 
  weight?: number; 
  age?: number;
  targetWeight?: number;
  gender?: string;
  goal?: string;
  // Targets
  calorieTarget: number;
  proteinTarget: number;
  activeBurnTarget: number;
  stepTarget: number;
  // Preferences
  defaultDashboardMode: DashboardMode;
  notificationPreferences: NotificationSettings;
  theme: ThemeMode;
  region: string;
  cuisines: string[];
  religiousRestrictions: string[];
  // Onboarding status
  completedOnboarding: boolean;
  dietaryPreferences: string[];
  allergies: string[];
  healthConditions: string[];
  customAllergy?: string;
  customHealthCondition?: string;
  syncHealthConnect?: boolean;
  profilePicture?: string;
  profilePictureType?: "initials" | "avatar" | "character" | "custom";
  // Progress Reports
  reportFrequency: ReportFrequency;
  lastReportDate?: string;
  streak: {
    workouts: number;
    nutrition: number;
    current: number;
    best: number;
  };
};

export type ModalState =
  | null
  | { type: "info"; title: string; body: string }
  | { type: "swap"; meal: Meal }
  | { type: "meal"; meal: Meal }
  | { type: "editMeal"; meal: Meal }
  | { type: "addMeal" }
  | { type: "editExercise"; exercise: Exercise }
  | { type: "addExercise" }
  | { type: "editGrocery"; item: GroceryItem }
  | { type: "addGrocery" }
  | { type: "calendarDay"; dayId: number; dateNumber: number }
  | { type: "photoEstimate"; estimate: PhotoEstimate };
