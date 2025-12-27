"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Calendar, Ruler, Weight, Activity, LogOut, Edit2, Save } from "lucide-react";
import { userProfile } from "@/lib/data";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: userProfile.name,
    email: userProfile.email,
    age: userProfile.age,
    height: userProfile.height,
    weight: userProfile.weight,
    activityLevel: userProfile.activityLevel,
    phone: "+91 7310789100",
  });

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const handleSave = () => {
    // In a real app, save to backend
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const activityLevels = [
    { value: "sedentary", label: "Sedentary (little or no exercise)" },
    { value: "light", label: "Light (exercise 1-3 days/week)" },
    { value: "moderate", label: "Moderate (exercise 3-5 days/week)" },
    { value: "active", label: "Active (exercise 6-7 days/week)" },
    { value: "very-active", label: "Very Active (hard exercise daily)" },
  ];

  // Calculate BMI
  const heightInMeters = profileData.height / 100;
  const bmi = (profileData.weight / (heightInMeters * heightInMeters)).toFixed(1);
  const bmiCategory =
    parseFloat(bmi) < 18.5
      ? "Underweight"
      : parseFloat(bmi) < 25
      ? "Normal"
      : parseFloat(bmi) < 30
      ? "Overweight"
      : "Obese";

  // Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor Equation
  const bmr = Math.round(
    10 * profileData.weight + 6.25 * profileData.height - 5 * profileData.age + (profileData.name.includes("Abhinav") ? 5 : -161)
  );

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Profile</h1>
              <p className="text-gray-600">Manage your personal information and settings</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </button>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mr-4">
                  {profileData.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{profileData.name}</h2>
                  <p className="text-gray-600">{profileData.email}</p>
                </div>
              </div>
              <button
                onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center"
              >
                {isEditing ? (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Save
                  </>
                ) : (
                  <>
                    <Edit2 className="w-5 h-5 mr-2" />
                    Edit
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Phone
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Age
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={profileData.age}
                    onChange={(e) => setProfileData({ ...profileData, age: parseInt(e.target.value) })}
                    min="1"
                    max="120"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.age} years</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <Ruler className="w-4 h-4 mr-2" />
                  Height
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={profileData.height}
                    onChange={(e) => setProfileData({ ...profileData, height: parseInt(e.target.value) })}
                    min="100"
                    max="250"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.height} cm</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <Weight className="w-4 h-4 mr-2" />
                  Weight
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={profileData.weight}
                    onChange={(e) => setProfileData({ ...profileData, weight: parseInt(e.target.value) })}
                    min="30"
                    max="200"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.weight} kg</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <Activity className="w-4 h-4 mr-2" />
                  Activity Level
                </label>
                {isEditing ? (
                  <select
                    value={profileData.activityLevel}
                    onChange={(e) =>
                      setProfileData({ ...profileData, activityLevel: e.target.value as typeof profileData.activityLevel })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {activityLevels.map((level) => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="text-gray-900">
                    {activityLevels.find((l) => l.value === profileData.activityLevel)?.label}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Health Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Body Mass Index (BMI)</h3>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary-600 mb-2">{bmi}</div>
                <div className={`inline-block px-4 py-2 rounded-lg font-medium ${
                  bmiCategory === "Normal"
                    ? "bg-green-100 text-green-800"
                    : bmiCategory === "Overweight" || bmiCategory === "Obese"
                    ? "bg-red-100 text-red-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}>
                  {bmiCategory}
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Height: {profileData.height}cm | Weight: {profileData.weight}kg
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Basal Metabolic Rate (BMR)</h3>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary-600 mb-2">{bmr}</div>
                <p className="text-gray-600">calories/day</p>
                <p className="text-sm text-gray-500 mt-4">
                  Your body burns {bmr} calories at rest
                </p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Connect</h3>
            <div className="space-y-3">
              <a
                href="https://github.com/Abhinavtyagiji"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-700 hover:text-primary-600 transition-colors"
              >
                <span className="font-medium">GitHub:</span>
                <span className="ml-2 text-primary-600">github.com/Abhinavtyagiji</span>
              </a>
              <a
                href="https://www.linkedin.com/in/abhinav-tyagi-1380892a1/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-700 hover:text-primary-600 transition-colors"
              >
                <span className="font-medium">LinkedIn:</span>
                <span className="ml-2 text-primary-600">linkedin.com/in/abhinav-tyagi-1380892a1</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

