"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Workout } from "@/types";
import { initializeData, workouts } from "@/lib/data";
import { Plus, Dumbbell, Clock, Flame, Calendar, Edit, Trash2 } from "lucide-react";
import { format } from "date-fns";

const workoutTypes = [
  { value: "cardio", label: "Cardio", color: "bg-red-100 text-red-800" },
  { value: "strength", label: "Strength", color: "bg-blue-100 text-blue-800" },
  { value: "yoga", label: "Yoga", color: "bg-purple-100 text-purple-800" },
  { value: "cycling", label: "Cycling", color: "bg-green-100 text-green-800" },
  { value: "running", label: "Running", color: "bg-orange-100 text-orange-800" },
  { value: "other", label: "Other", color: "bg-gray-100 text-gray-800" },
];

export default function WorkoutsPage() {
  const [workoutsData, setWorkoutsData] = useState<Workout[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "cardio" as Workout["type"],
    duration: "",
    calories: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  useEffect(() => {
    initializeData();
    setWorkoutsData([...workouts].reverse());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newWorkout: Workout = {
      id: editingWorkout?.id || `workout-${Date.now()}`,
      name: formData.name,
      type: formData.type,
      duration: parseInt(formData.duration),
      calories: parseInt(formData.calories),
      date: formData.date,
      notes: formData.notes || undefined,
    };

    if (editingWorkout) {
      const index = workoutsData.findIndex((w) => w.id === editingWorkout.id);
      const updated = [...workoutsData];
      updated[index] = newWorkout;
      setWorkoutsData(updated);
      setEditingWorkout(null);
    } else {
      setWorkoutsData([newWorkout, ...workoutsData]);
    }

    setFormData({
      name: "",
      type: "cardio",
      duration: "",
      calories: "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setShowForm(false);
  };

  const handleEdit = (workout: Workout) => {
    setEditingWorkout(workout);
    setFormData({
      name: workout.name,
      type: workout.type,
      duration: workout.duration.toString(),
      calories: workout.calories.toString(),
      date: workout.date,
      notes: workout.notes || "",
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this workout?")) {
      setWorkoutsData(workoutsData.filter((w) => w.id !== id));
    }
  };

  const totalWorkouts = workoutsData.length;
  const totalCalories = workoutsData.reduce((sum, w) => sum + w.calories, 0);
  const totalMinutes = workoutsData.reduce((sum, w) => sum + w.duration, 0);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Workouts</h1>
              <p className="text-gray-600">Log and track your exercise sessions</p>
            </div>
            <button
              onClick={() => {
                setShowForm(!showForm);
                setEditingWorkout(null);
                setFormData({
                  name: "",
                  type: "cardio",
                  duration: "",
                  calories: "",
                  date: new Date().toISOString().split("T")[0],
                  notes: "",
                });
              }}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Workout
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Workouts</p>
                  <p className="text-3xl font-bold text-gray-900">{totalWorkouts}</p>
                </div>
                <Dumbbell className="w-10 h-10 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Calories</p>
                  <p className="text-3xl font-bold text-gray-900">{totalCalories}</p>
                </div>
                <Flame className="w-10 h-10 text-orange-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Minutes</p>
                  <p className="text-3xl font-bold text-gray-900">{totalMinutes}</p>
                </div>
                <Clock className="w-10 h-10 text-green-500" />
              </div>
            </div>
          </div>

          {/* Add/Edit Form */}
          {showForm && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {editingWorkout ? "Edit Workout" : "Add New Workout"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Workout Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="e.g., Morning Run"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Workout Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as Workout["type"] })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      {workoutTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration (minutes)
                    </label>
                    <input
                      type="number"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      required
                      min="1"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Calories Burned
                    </label>
                    <input
                      type="number"
                      value={formData.calories}
                      onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                      required
                      min="1"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes (optional)
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="How did it go?"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                  >
                    {editingWorkout ? "Update Workout" : "Add Workout"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingWorkout(null);
                    }}
                    className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Workouts List */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Workouts</h2>
            {workoutsData.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No workouts logged yet. Add your first workout!</p>
            ) : (
              <div className="space-y-4">
                {workoutsData.map((workout) => {
                  const typeInfo = workoutTypes.find((t) => t.value === workout.type) || workoutTypes[5];
                  return (
                    <div
                      key={workout.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900 text-lg">{workout.name}</h3>
                            <span className={`px-3 py-1 rounded text-xs font-medium ${typeInfo.color}`}>
                              {typeInfo.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-6 text-sm text-gray-600 mb-2">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              <span>{format(new Date(workout.date), "MMM d, yyyy")}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              <span>{workout.duration} minutes</span>
                            </div>
                            <div className="flex items-center">
                              <Flame className="w-4 h-4 mr-1" />
                              <span>{workout.calories} kcal</span>
                            </div>
                          </div>
                          {workout.notes && (
                            <p className="text-sm text-gray-500 italic">"{workout.notes}"</p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(workout)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(workout.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

