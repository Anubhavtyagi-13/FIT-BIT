"use client";

import { Activity } from "@/types";
import { Activity as ActivityIcon, TrendingUp, Flame, MapPin } from "lucide-react";

interface StatsOverviewProps {
  activity: Activity | null;
}

export default function StatsOverview({ activity }: StatsOverviewProps) {
  const stats = [
    {
      label: "Steps",
      value: activity?.steps || 0,
      icon: ActivityIcon,
      color: "bg-blue-500",
      goal: 10000,
    },
    {
      label: "Calories",
      value: activity?.calories || 0,
      icon: Flame,
      color: "bg-orange-500",
      goal: 2000,
    },
    {
      label: "Distance",
      value: activity?.distance || 0,
      icon: MapPin,
      color: "bg-green-500",
      goal: 5,
      unit: "km",
    },
    {
      label: "Active Minutes",
      value: activity?.activeMinutes || 0,
      icon: TrendingUp,
      color: "bg-purple-500",
      goal: 60,
      unit: "min",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const percentage = stat.goal > 0 ? Math.min((stat.value / stat.goal) * 100, 100) : 0;

        return (
          <div
            key={stat.label}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
            <div className="mb-2">
              <span className="text-3xl font-bold text-gray-900">
                {stat.value.toLocaleString()}
              </span>
              {stat.unit && (
                <span className="text-lg text-gray-500 ml-1">{stat.unit}</span>
              )}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${stat.color} h-2 rounded-full transition-all duration-300`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {percentage.toFixed(0)}% of {stat.goal.toLocaleString()} goal
            </p>
          </div>
        );
      })}
    </div>
  );
}

