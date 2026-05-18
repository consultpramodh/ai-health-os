import { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  setDoc,
  getDoc,
  serverTimestamp,
  orderBy
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../lib/firebase";
import { Meal, Exercise, GroceryItem, PantryItem, DayPlan } from "../types";
import { useFirebase } from "../components/FirebaseProvider";

export function useUserData() {
  const { user } = useFirebase();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [groceries, setGroceries] = useState<GroceryItem[]>([]);
  const [pantry, setPantry] = useState<PantryItem[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setMeals([]);
      setExercises([]);
      setGroceries([]);
      setPantry([]);
      setProfile(null);
      setLoading(false);
      return;
    }

    const userId = user.uid;
    const userDocRef = doc(db, "users", userId);

    // Profile listener
    const unsubProfile = onSnapshot(userDocRef, (snapshot) => {
      const defaults = {
        height: 175,
        weight: 70,
        age: 25,
        targetWeight: 70,
        gender: "Male",
        goal: "Be healthier",
        calorieTarget: 2200,
        proteinTarget: 170,
        activeBurnTarget: 450,
        stepTarget: 8000,
        defaultDashboardMode: "Quick",
        theme: "System",
        region: "Global",
        cuisines: [],
        religiousRestrictions: [],
        reportFrequency: "Weekly",
        streak: { workouts: 0, nutrition: 0, current: 0, best: 0 },
        completedOnboarding: false,
        dietaryPreferences: [],
        allergies: [],
        healthConditions: [],
        customAllergy: "",
        customHealthCondition: "",
        syncHealthConnect: false,
        profilePicture: "",
        profilePictureType: "initials", // initials, avatar, character, custom
        notificationPreferences: { meals: true, workouts: true, reminders: true }
      };

      if (snapshot.exists()) {
        setProfile({ ...defaults, ...snapshot.data() });
      } else {
        // Create initial profile if not exists
        const initialProfile = {
          ...defaults,
          userId,
          email: user.email,
          fullName: user.displayName,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };
        setDoc(userDocRef, initialProfile)
          .then(() => {
            setProfile(initialProfile);
          })
          .catch(e => handleFirestoreError(e, OperationType.WRITE, `users/${userId}`));
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${userId}`);
      setLoading(false);
    });

    // Meals listener (current day approx)
    const mealsRef = collection(db, `users/${userId}/meals`);
    const unsubMeals = onSnapshot(mealsRef, (snapshot) => {
      setMeals(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any)));
    }, (error) => handleFirestoreError(error, OperationType.LIST, `users/${userId}/meals`));

    // Exercises listener
    const exercisesRef = collection(db, `users/${userId}/exercises`);
    const unsubExercises = onSnapshot(exercisesRef, (snapshot) => {
      setExercises(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any)));
    }, (error) => handleFirestoreError(error, OperationType.LIST, `users/${userId}/exercises`));

    // Groceries listener
    const groceriesRef = collection(db, `users/${userId}/groceries`);
    const unsubGroceries = onSnapshot(groceriesRef, (snapshot) => {
      setGroceries(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any)));
    }, (error) => handleFirestoreError(error, OperationType.LIST, `users/${userId}/groceries`));

    // Pantry listener
    const pantryRef = collection(db, `users/${userId}/pantry`);
    const unsubPantry = onSnapshot(pantryRef, (snapshot) => {
      setPantry(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any)));
    }, (error) => handleFirestoreError(error, OperationType.LIST, `users/${userId}/pantry`));

    return () => {
      unsubProfile();
      unsubMeals();
      unsubExercises();
      unsubGroceries();
      unsubPantry();
    };
  }, [user]);

  const addMeal = async (meal: Partial<Meal>) => {
    if (!user) return;
    const path = `users/${user.uid}/meals`;
    try {
      await addDoc(collection(db, path), { ...meal, userId: user.uid, createdAt: serverTimestamp() });
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, path);
    }
  };

  const updateMeal = async (id: string, updates: Partial<Meal>) => {
    if (!user) return;
    const path = `users/${user.uid}/meals/${id}`;
    try {
      await updateDoc(doc(db, path), updates);
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, path);
    }
  };

  const updateProfile = async (updates: any) => {
    if (!user) return;
    const path = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, path), { ...updates, updatedAt: serverTimestamp() });
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, path);
    }
  };

  return {
    meals,
    exercises,
    groceries,
    pantry,
    profile,
    loading,
    addMeal,
    updateMeal,
    updateProfile
  };
}
