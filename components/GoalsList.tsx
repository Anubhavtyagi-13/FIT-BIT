"use client";

import { Goal } from "@/types";
import { Target, Calendar } from "lucide-react";
import { format } from "date-fns";

interface GoalsListProps {
  goals: Goal[];
}

export default function GoalsList({ goals }: GoalsListProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Your Goals</h2>
        <Target className="w-6 h-6 text-gray-600" />
      </div>

      {goals.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No goals set yet. Create your first goal!</p>
      ) : (
        <div className="space-y-4">
          {goals.map((goal) => {
            const percentage = (goal.current / goal.target) * 100;
            const isAchieved = goal.current >= goal.target;

            return (
              <div
                key={goal.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 capitalize">
                    {goal.type} Goal
                  </h3>
                  <span className="text-sm text-gray-500">
                    {goal.current.toLocaleString()} / {goal.target.toLocaleString()} {goal.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isAchieved ? "bg-green-500" : "bg-primary-500"
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{percentage.toFixed(0)}% complete</span>
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    <span>{format(new Date(goal.deadline), "MMM d")}</span>
                  </div>
                </div>
                {isAchieved && (
                  <div className="mt-2 text-sm text-green-600 font-medium">
                    🎉 Goal achieved!
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <button className="w-full mt-4 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
        + Set New Goal
      </button>
    </div>
  );
}

