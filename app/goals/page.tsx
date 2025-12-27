"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Goal } from "@/types";
import { initializeData, goals } from "@/lib/data";
import { Target, Plus, Calendar, TrendingUp, Edit, Trash2, CheckCircle } from "lucide-react";
import { format } from "date-fns";

const goalTypes = [
  { value: "steps", label: "Daily Steps", unit: "steps", icon: "👣" },
  { value: "calories", label: "Daily Calories", unit: "kcal", icon: "🔥" },
  { value: "workouts", label: "Weekly Workouts", unit: "workouts", icon: "💪" },
  { value: "weight", label: "Weight Goal", unit: "kg", icon: "⚖️" },
];

export default function GoalsPage() {
  const [goalsData, setGoalsData] = useState<Goal[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [formData, setFormData] = useState({
    type: "steps" as Goal["type"],
    target: "",
    current: "",
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  });

  useEffect(() => {
    initializeData();
    setGoalsData([...goals]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newGoal: Goal = {
      id: editingGoal?.id || `goal-${Date.now()}`,
      type: formData.type,
      target: parseInt(formData.target),
      current: parseInt(formData.current) || 0,
      deadline: formData.deadline,
      unit: goalTypes.find((t) => t.value === formData.type)?.unit,
    };

    if (editingGoal) {
      const index = goalsData.findIndex((g) => g.id === editingGoal.id);
      const updated = [...goalsData];
      updated[index] = newGoal;
      setGoalsData(updated);
      setEditingGoal(null);
    } else {
      setGoalsData([...goalsData, newGoal]);
    }

    setFormData({
      type: "steps",
      target: "",
      current: "",
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    });
    setShowForm(false);
  };

  const handleEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setFormData({
      type: goal.type,
      target: goal.target.toString(),
      current: goal.current.toString(),
      deadline: goal.deadline,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this goal?")) {
      setGoalsData(goalsData.filter((g) => g.id !== id));
    }
  };

  const updateProgress = (id: string, newCurrent: number) => {
    const updated = goalsData.map((g) =>
      g.id === id ? { ...g, current: Math.min(newCurrent, g.target) } : g
    );
    setGoalsData(updated);
  };

  const activeGoals = goalsData.filter((g) => g.current < g.target);
  const achievedGoals = goalsData.filter((g) => g.current >= g.target);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Goals</h1>
              <p className="text-gray-600">Set and track your fitness goals</p>
            </div>
            <button
              onClick={() => {
                setShowForm(!showForm);
                setEditingGoal(null);
                setFormData({
                  type: "steps",
                  target: "",
                  current: "",
                  deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
                });
              }}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Set New Goal
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Goals</p>
                  <p className="text-3xl font-bold text-gray-900">{goalsData.length}</p>
                </div>
                <Target className="w-10 h-10 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Active Goals</p>
                  <p className="text-3xl font-bold text-gray-900">{activeGoals.length}</p>
                </div>
                <TrendingUp className="w-10 h-10 text-orange-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Achieved</p>
                  <p className="text-3xl font-bold text-gray-900">{achievedGoals.length}</p>
                </div>
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
            </div>
          </div>

          {/* Add/Edit Form */}
          {showForm && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {editingGoal ? "Edit Goal" : "Set New Goal"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Goal Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as Goal["type"] })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      {goalTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.icon} {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target {goalTypes.find((t) => t.value === formData.type)?.unit}
                    </label>
                    <input
                      type="number"
                      value={formData.target}
                      onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                      required
                      min="1"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Progress {goalTypes.find((t) => t.value === formData.type)?.unit}
                    </label>
                    <input
                      type="number"
                      value={formData.current}
                      onChange={(e) => setFormData({ ...formData, current: e.target.value })}
                      min="0"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Deadline
                    </label>
                    <input
                      type="date"
                      value={formData.deadline}
                      onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                  >
                    {editingGoal ? "Update Goal" : "Set Goal"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingGoal(null);
                    }}
                    className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Active Goals */}
          {activeGoals.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Active Goals</h2>
              <div className="space-y-4">
                {activeGoals.map((goal) => {
                  const percentage = (goal.current / goal.target) * 100;
                  const typeInfo = goalTypes.find((t) => t.value === goal.type) || goalTypes[0];
                  const daysLeft = Math.ceil(
                    (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                  );

                  return (
                    <div key={goal.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">{typeInfo.icon}</span>
                            <h3 className="font-semibold text-gray-900 capitalize text-lg">
                              {goal.type} Goal
                            </h3>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                            <span>
                              {goal.current.toLocaleString()} / {goal.target.toLocaleString()} {goal.unit}
                            </span>
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {daysLeft > 0 ? `${daysLeft} days left` : "Overdue"}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                            <div
                              className="bg-primary-500 h-3 rounded-full transition-all duration-300"
                              style={{ width: `${Math.min(percentage, 100)}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{percentage.toFixed(0)}% complete</span>
                            <span>{goal.target - goal.current} {goal.unit} remaining</span>
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => {
                              const newCurrent = prompt(
                                `Update current progress (${goal.unit}):`,
                                goal.current.toString()
                              );
                              if (newCurrent) {
                                updateProgress(goal.id, parseInt(newCurrent));
                              }
                            }}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Update Progress"
                          >
                            <TrendingUp className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleEdit(goal)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(goal.id)}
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
            </div>
          )}

          {/* Achieved Goals */}
          {achievedGoals.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
                Achieved Goals
              </h2>
              <div className="space-y-4">
                {achievedGoals.map((goal) => {
                  const typeInfo = goalTypes.find((t) => t.value === goal.type) || goalTypes[0];
                  return (
                    <div
                      key={goal.id}
                      className="border border-green-200 bg-green-50 rounded-lg p-4"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">{typeInfo.icon}</span>
                            <h3 className="font-semibold text-gray-900 capitalize text-lg">
                              {goal.type} Goal
                            </h3>
                            <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-medium">
                              Achieved! 🎉
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            {goal.current.toLocaleString()} / {goal.target.toLocaleString()} {goal.unit}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDelete(goal.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {goalsData.length === 0 && (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No goals set yet. Create your first goal to get started!</p>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}

