"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getAdminMe, adminLogin as loginApi } from "@/lib/api-client";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (credentials: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const logout = useCallback(() => {
    localStorage.removeItem("sv_admin_token");
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const savedToken = localStorage.getItem("sv_admin_token");
    if (savedToken) {
      setToken(savedToken);
      getAdminMe()
        .then((res) => {
          if (res.success) setUser(res.user);
          else logout();
        })
        .catch(() => logout())
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [logout]);

  const login = async (credentials: any) => {
    const res = await loginApi(credentials);
    if (res.success && res.token) {
      localStorage.setItem("sv_admin_token", res.token);
      setToken(res.token);
      setUser(res.user);
    } else {
      throw new Error(res.message || "Login failed");
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
