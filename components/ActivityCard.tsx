"use client";

import { Activity } from "@/types";
import { Calendar, Clock } from "lucide-react";
import { format } from "date-fns";

interface ActivityCardProps {
  activity: Activity | null;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  if (!activity) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Today's Activity</h2>
        <p className="text-gray-500">No activity data for today. Start moving to track your progress!</p>
      </div>
    );
  }

  const date = new Date(activity.date);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Today's Activity</h2>
        <div className="flex items-center text-gray-500">
          <Calendar className="w-4 h-4 mr-2" />
          <span>{format(date, "EEEE, MMMM d")}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-3xl font-bold text-blue-600">{activity.steps.toLocaleString()}</div>
          <div className="text-sm text-gray-600 mt-1">Steps</div>
        </div>
        <div className="text-center p-4 bg-orange-50 rounded-lg">
          <div className="text-3xl font-bold text-orange-600">{activity.calories}</div>
          <div className="text-sm text-gray-600 mt-1">Calories</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-lg">
          <div className="text-3xl font-bold text-green-600">{activity.distance.toFixed(1)}</div>
          <div className="text-sm text-gray-600 mt-1">km</div>
        </div>
        <div className="text-center p-4 bg-purple-50 rounded-lg">
          <div className="text-3xl font-bold text-purple-600">{activity.activeMinutes}</div>
          <div className="text-sm text-gray-600 mt-1">Active Min</div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center text-gray-600">
          <Clock className="w-4 h-4 mr-2" />
          <span className="text-sm">
            Last updated: {format(new Date(), "h:mm a")}
          </span>
        </div>
      </div>
    </div>
  );
}

