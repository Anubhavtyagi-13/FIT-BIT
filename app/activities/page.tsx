"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Activity, Calendar, TrendingUp } from "lucide-react";
import { Activity as ActivityType } from "@/types";
import { initializeData, activities } from "@/lib/data";
import { format } from "date-fns";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ActivitiesPage() {
  const [activitiesData, setActivitiesData] = useState<ActivityType[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<"7" | "30" | "all">("30");

  useEffect(() => {
    initializeData();
    let filtered = [...activities];
    
    if (selectedPeriod === "7") {
      filtered = activities.slice(-7);
    } else if (selectedPeriod === "30") {
      filtered = activities.slice(-30);
    }
    
    setActivitiesData(filtered.reverse());
  }, [selectedPeriod]);

  const totalSteps = activitiesData.reduce((sum, a) => sum + a.steps, 0);
  const totalCalories = activitiesData.reduce((sum, a) => sum + a.calories, 0);
  const totalDistance = activitiesData.reduce((sum, a) => sum + a.distance, 0);
  const avgActiveMinutes = activitiesData.length > 0 
    ? Math.round(activitiesData.reduce((sum, a) => sum + a.activeMinutes, 0) / activitiesData.length)
    : 0;

  const chartData = activitiesData.map((activity) => ({
    date: format(new Date(activity.date), "MMM d"),
    steps: activity.steps,
    calories: activity.calories,
    distance: activity.distance,
  }));

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Activities</h1>
            <p className="text-gray-600">Track your daily activities and progress</p>
          </div>

          {/* Period Filter */}
          <div className="mb-6 flex gap-2">
            <button
              onClick={() => setSelectedPeriod("7")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedPeriod === "7"
                  ? "bg-primary-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Last 7 Days
            </button>
            <button
              onClick={() => setSelectedPeriod("30")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedPeriod === "30"
                  ? "bg-primary-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Last 30 Days
            </button>
            <button
              onClick={() => setSelectedPeriod("all")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedPeriod === "all"
                  ? "bg-primary-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              All Time
            </button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Steps</p>
                  <p className="text-3xl font-bold text-gray-900">{totalSteps.toLocaleString()}</p>
                </div>
                <Activity className="w-10 h-10 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Calories</p>
                  <p className="text-3xl font-bold text-gray-900">{totalCalories.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-10 h-10 text-orange-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Distance</p>
                  <p className="text-3xl font-bold text-gray-900">{totalDistance.toFixed(1)} km</p>
                </div>
                <Calendar className="w-10 h-10 text-green-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Avg Active Min</p>
                  <p className="text-3xl font-bold text-gray-900">{avgActiveMinutes}</p>
                </div>
                <TrendingUp className="w-10 h-10 text-purple-500" />
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Steps & Distance</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="steps" stroke="#3b82f6" strokeWidth={2} name="Steps" />
                  <Line type="monotone" dataKey="distance" stroke="#10b981" strokeWidth={2} name="Distance (km)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Calories Burned</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="calories" fill="#f97316" name="Calories" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Activity List */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Activity History</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Steps</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Calories</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Distance</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Active Minutes</th>
                  </tr>
                </thead>
                <tbody>
                  {activitiesData.map((activity) => (
                    <tr key={activity.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        {format(new Date(activity.date), "MMM d, yyyy")}
                      </td>
                      <td className="py-3 px-4 font-medium">{activity.steps.toLocaleString()}</td>
                      <td className="py-3 px-4">{activity.calories}</td>
                      <td className="py-3 px-4">{activity.distance.toFixed(1)} km</td>
                      <td className="py-3 px-4">{activity.activeMinutes} min</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

