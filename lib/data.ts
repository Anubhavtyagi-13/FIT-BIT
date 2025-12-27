import { Activity, Workout, Goal, UserProfile } from "@/types";

// Mock data storage (in a real app, this would be a database)
export let activities: Activity[] = [];
export let workouts: Workout[] = [];
export let goals: Goal[] = [];

export const userProfile: UserProfile = {
  name: "Abhinav Tyagi",
  email: "abhinav.k.t56@gmail.com",
  age: 25,
  height: 175,
  weight: 70,
  activityLevel: "moderate",
};

// Initialize with some sample data
export function initializeData() {
  const today = new Date();
  
  // Generate last 7 days of activity
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    activities.push({
      id: `activity-${i}`,
      date: date.toISOString().split("T")[0],
      steps: Math.floor(Math.random() * 5000) + 5000,
      calories: Math.floor(Math.random() * 500) + 1500,
      distance: Math.floor(Math.random() * 5) + 3,
      activeMinutes: Math.floor(Math.random() * 60) + 30,
    });
  }

  // Sample workouts
  workouts = [
    {
      id: "workout-1",
      name: "Morning Run",
      type: "running",
      duration: 30,
      calories: 300,
      date: today.toISOString().split("T")[0],
      notes: "Great run in the park",
    },
    {
      id: "workout-2",
      name: "Gym Session",
      type: "strength",
      duration: 45,
      calories: 250,
      date: new Date(today.getTime() - 86400000).toISOString().split("T")[0],
    },
  ];

  // Sample goals
  goals = [
    {
      id: "goal-1",
      type: "steps",
      target: 10000,
      current: 7500,
      deadline: new Date(today.getTime() + 7 * 86400000).toISOString().split("T")[0],
      unit: "steps",
    },
    {
      id: "goal-2",
      type: "calories",
      target: 2000,
      current: 1800,
      deadline: new Date(today.getTime() + 7 * 86400000).toISOString().split("T")[0],
      unit: "kcal",
    },
  ];
}

// Initialize data on module load
if (typeof window === "undefined") {
  initializeData();
}

