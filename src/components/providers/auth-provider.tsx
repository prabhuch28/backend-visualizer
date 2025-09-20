"use client";

import { createContext, useEffect, useState } from "react";
import type { User as FirebaseUser } from "firebase/auth";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Loader } from "lucide-react";

// Mock user type
type User = {
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
} | null;


type AuthContextType = {
  user: User;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(false); // Set to false as we are not fetching a token

  // This is a mock implementation and we no longer need to check for a real user.
  // We can decide if we want to show a "logged in" or "logged out" state by default.
  // For now, it will default to a logged-out state. The login page will navigate
  // but won't create a persistent session.

  // If you wanted to simulate a logged-in state across the app for prototyping,
  // you could set a mock user here like this:
  //
  // useEffect(() => {
  //   setUser({
  //     email: "test@example.com",
  //     displayName: "Test User",
  //     photoURL: null
  //   });
  //   setLoading(false);
  // }, []);


  if (loading) {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <Loader className="h-16 w-16 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
