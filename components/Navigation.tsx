"use client";

import { Activity, Home, Target, Calendar, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function Navigation() {
  const pathname = usePathname();
  const { user } = useAuth();
  
  const navItems = [
    { name: "Dashboard", icon: Home, href: "/" },
    { name: "Activities", icon: Activity, href: "/activities" },
    { name: "Workouts", icon: Calendar, href: "/workouts" },
    { name: "Goals", icon: Target, href: "/goals" },
    { name: "Profile", icon: User, href: "/profile" },
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <Activity className="w-8 h-8 text-primary-600 mr-2" />
            <span className="text-2xl font-bold text-gray-900">Fitbit</span>
          </Link>
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center transition-colors ${
                    isActive
                      ? "text-primary-600 font-semibold"
                      : "text-gray-600 hover:text-primary-600"
                  }`}
                >
                  <Icon className="w-5 h-5 mr-1" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
          {user && (
            <div className="hidden md:flex items-center">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-2">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="text-gray-700">{user.name.split(" ")[0]}</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

