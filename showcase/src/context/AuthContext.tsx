"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { User } from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";

const AUTH_HINT_KEY = "pb_auth_hint";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: false,
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const unsubRef = useRef<(() => void) | null>(null);

  const attachAuthListener = useCallback(async () => {
    if (!isFirebaseConfigured() || unsubRef.current) return;
    const [{ auth }, { onAuthStateChanged }] = await Promise.all([
      getFirebaseAuth(),
      import("firebase/auth"),
    ]);
    if (unsubRef.current) return;
    unsubRef.current = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      try {
        if (currentUser) {
          localStorage.setItem(AUTH_HINT_KEY, "1");
        } else {
          localStorage.removeItem(AUTH_HINT_KEY);
        }
      } catch {
        // Ignore storage restrictions
      }
    });
  }, []);

  useEffect(() => {
    let hasHint = false;
    try {
      hasHint = localStorage.getItem(AUTH_HINT_KEY) === "1";
    } catch {
      hasHint = false;
    }

    if (hasHint) {
      Promise.resolve().then(() => attachAuthListener()).catch(() => setLoading(false));
    }

    return () => {
      if (unsubRef.current) {
        unsubRef.current();
        unsubRef.current = null;
      }
    };
  }, [attachAuthListener]);

  const login = useCallback(async () => {
    if (!isFirebaseConfigured()) {
      console.warn("Sign-in unavailable: configure NEXT_PUBLIC_FIREBASE_* environment variables.");
      return;
    }
    try {
      setLoading(true);
      await attachAuthListener();
      const [{ auth, googleProvider }, { signInWithPopup }] = await Promise.all([
        getFirebaseAuth(),
        import("firebase/auth"),
      ]);
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        try {
          localStorage.setItem(AUTH_HINT_KEY, "1");
        } catch {
          // Ignore storage restrictions
        }
        setUser(result.user);
      }
    } catch (error) {
      console.error("Error signing in with Google", error);
    } finally {
      setLoading(false);
    }
  }, [attachAuthListener]);

  const logout = useCallback(async () => {
    if (!isFirebaseConfigured()) {
      setUser(null);
      return;
    }
    try {
      try {
        localStorage.removeItem(AUTH_HINT_KEY);
      } catch {
        // Ignore storage restrictions
      }
      const [{ auth }, { signOut }] = await Promise.all([
        getFirebaseAuth(),
        import("firebase/auth"),
      ]);
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Error signing out", error);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
