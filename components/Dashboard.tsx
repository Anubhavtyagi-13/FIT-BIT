"use client";

import { useEffect, useState } from "react";
import { Activity, Workout, Goal } from "@/types";
import { initializeData, activities, workouts, goals, userProfile } from "@/lib/data";
import ActivityCard from "./ActivityCard";
import WorkoutList from "./WorkoutList";
import GoalsList from "./GoalsList";
import ProgressChart from "./ProgressChart";
import StatsOverview from "./StatsOverview";

export default function Dashboard() {
  const [todayActivity, setTodayActivity] = useState<Activity | null>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<Workout[]>([]);
  const [userGoals, setUserGoals] = useState<Goal[]>([]);

  useEffect(() => {
    // Initialize data
    initializeData();
    
    // Get today's activity
    const today = new Date().toISOString().split("T")[0];
    const todayData = activities.find((a) => a.date === today);
    setTodayActivity(todayData || null);

    // Get recent workouts (last 5)
    setRecentWorkouts(workouts.slice(0, 5));

    // Get goals
    setUserGoals(goals);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {userProfile.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-gray-600">Track your fitness journey and achieve your goals</p>
        </div>

        {/* Stats Overview */}
        <StatsOverview activity={todayActivity} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Left Column - Activity & Chart */}
          <div className="lg:col-span-2 space-y-6">
            <ActivityCard activity={todayActivity} />
            <ProgressChart activities={activities} />
          </div>

          {/* Right Column - Workouts & Goals */}
          <div className="space-y-6">
            <WorkoutList workouts={recentWorkouts} />
            <GoalsList goals={userGoals} />
          </div>
        </div>
      </div>
    </div>
  );
}

