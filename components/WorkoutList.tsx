"use client";

import { Workout } from "@/types";
import { Dumbbell, Clock, Flame } from "lucide-react";
import { format } from "date-fns";

interface WorkoutListProps {
  workouts: Workout[];
}

const workoutTypeColors: Record<string, string> = {
  cardio: "bg-red-100 text-red-800",
  strength: "bg-blue-100 text-blue-800",
  yoga: "bg-purple-100 text-purple-800",
  cycling: "bg-green-100 text-green-800",
  running: "bg-orange-100 text-orange-800",
  other: "bg-gray-100 text-gray-800",
};

export default function WorkoutList({ workouts }: WorkoutListProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Recent Workouts</h2>
        <Dumbbell className="w-6 h-6 text-gray-600" />
      </div>

      {workouts.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No workouts logged yet. Start your first workout!</p>
      ) : (
        <div className="space-y-4">
          {workouts.map((workout) => (
            <div
              key={workout.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{workout.name}</h3>
                  <span
                    className={`inline-block px-2 py-1 rounded text-xs font-medium mt-1 ${
                      workoutTypeColors[workout.type] || workoutTypeColors.other
                    }`}
                  >
                    {workout.type.charAt(0).toUpperCase() + workout.type.slice(1)}
                  </span>
                </div>
                <span className="text-sm text-gray-500">
                  {format(new Date(workout.date), "MMM d")}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{workout.duration} min</span>
                </div>
                <div className="flex items-center">
                  <Flame className="w-4 h-4 mr-1" />
                  <span>{workout.calories} kcal</span>
                </div>
              </div>
              {workout.notes && (
                <p className="text-sm text-gray-500 mt-2 italic">"{workout.notes}"</p>
              )}
            </div>
          ))}
        </div>
      )}

      <button className="w-full mt-4 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
        + Add Workout
      </button>
    </div>
  );
}

