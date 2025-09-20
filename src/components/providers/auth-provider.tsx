"use client";

import { createContext, useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { onAuthStateChanged, signInWithCustomToken } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Loader } from "lucide-react";
import { getCustomToken } from "@/lib/actions";

type AuthContextType = {
  user: User | null;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const signInWithServerToken = async () => {
        const token = await getCustomToken();
        if (token) {
            try {
                await signInWithCustomToken(auth, token);
            } catch (error) {
                console.error("Failed to sign in with custom token", error);
            }
        }
    };
    
    signInWithServerToken();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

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
