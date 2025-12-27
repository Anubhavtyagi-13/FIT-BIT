export interface Activity {
  id: string;
  date: string;
  steps: number;
  calories: number;
  distance: number; // in km
  activeMinutes: number;
}

export interface Workout {
  id: string;
  name: string;
  type: "cardio" | "strength" | "yoga" | "cycling" | "running" | "other";
  duration: number; // in minutes
  calories: number;
  date: string;
  notes?: string;
}

export interface Goal {
  id: string;
  type: "steps" | "calories" | "workouts" | "weight";
  target: number;
  current: number;
  deadline: string;
  unit?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
  activityLevel: "sedentary" | "light" | "moderate" | "active" | "very-active";
}

