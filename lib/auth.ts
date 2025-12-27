"use client";

// Simple authentication context (in production, use proper auth like NextAuth.js)
export interface User {
  email: string;
  name: string;
  id: string;
}

interface UserWithPassword extends User {
  password: string;
}

// Get users from localStorage or use default users
function getUsers(): UserWithPassword[] {
  if (typeof window !== "undefined") {
    const storedUsers = localStorage.getItem("fitbit_users");
    if (storedUsers) {
      return JSON.parse(storedUsers);
    }
  }
  // Default users for demo
  return [
    {
      id: "1",
      email: "abhinav.k.t56@gmail.com",
      name: "Abhinav Tyagi",
      password: "fitbit123",
    },
    {
      id: "2",
      email: "demo@fitbit.com",
      name: "Demo User",
      password: "fitbit123",
    },
  ];
}

// Save users to localStorage
function saveUsers(users: UserWithPassword[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("fitbit_users", JSON.stringify(users));
  }
}

export function signup(name: string, email: string, password: string): { success: boolean; error?: string } {
  const users = getUsers();
  
  // Check if user already exists
  if (users.find((u) => u.email === email)) {
    return { success: false, error: "User with this email already exists" };
  }

  // Validate password
  if (password.length < 6) {
    return { success: false, error: "Password must be at least 6 characters long" };
  }

  // Create new user
  const newUser: UserWithPassword = {
    id: `user-${Date.now()}`,
    email,
    name,
    password, // In production, hash this password
  };

  users.push(newUser);
  saveUsers(users);

  // Auto-login after signup
  const user: User = {
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
  };

  if (typeof window !== "undefined") {
    localStorage.setItem("fitbit_user", JSON.stringify(user));
    localStorage.setItem("fitbit_auth", "true");
  }

  return { success: true };
}

export function login(email: string, password: string): User | null {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  
  if (user) {
    // Store in localStorage
    if (typeof window !== "undefined") {
      const userData: User = {
        id: user.id,
        email: user.email,
        name: user.name,
      };
      localStorage.setItem("fitbit_user", JSON.stringify(userData));
      localStorage.setItem("fitbit_auth", "true");
      return userData;
    }
  }
  return null;
}

export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("fitbit_user");
    localStorage.removeItem("fitbit_auth");
  }
}

export function getCurrentUser(): User | null {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem("fitbit_user");
    if (userStr) {
      return JSON.parse(userStr);
    }
  }
  return null;
}

export function isAuthenticated(): boolean {
  if (typeof window !== "undefined") {
    return localStorage.getItem("fitbit_auth") === "true";
  }
  return false;
}


