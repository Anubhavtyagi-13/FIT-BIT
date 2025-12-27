"use client";

import { Activity } from "@/types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format } from "date-fns";

interface ProgressChartProps {
  activities: Activity[];
}

export default function ProgressChart({ activities }: ProgressChartProps) {
  const chartData = activities
    .slice(-7)
    .map((activity) => ({
      date: format(new Date(activity.date), "MMM d"),
      steps: activity.steps,
      calories: activity.calories / 10, // Scale down for better visualization
      distance: activity.distance,
    }));

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">7-Day Progress</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="steps"
            stroke="#3b82f6"
            strokeWidth={2}
            name="Steps"
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="distance"
            stroke="#10b981"
            strokeWidth={2}
            name="Distance (km)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

