"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { currentUser, signOutUser, type AuthUser } from "@/lib/auth";
import { AuthModal } from "./AuthModal";

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  openAuth: () => void;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  openAuth: () => {},
  refresh: async () => {},
  signOut: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);

  const refresh = useCallback(async () => {
    const u = await currentUser();
    setUser(u);
    setLoading(false);
  }, []);

  useEffect(() => {
    let alive = true;
    currentUser().then((u) => {
      if (!alive) return;
      setUser(u);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  const signOut = useCallback(async () => {
    await signOutUser();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, openAuth: () => setAuthOpen(true), refresh, signOut }}
    >
      {children}
      {authOpen && (
        <AuthModal
          onClose={() => setAuthOpen(false)}
          onDone={async () => {
            await refresh();
            setAuthOpen(false);
          }}
        />
      )}
    </AuthContext.Provider>
  );
}
