import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = window.localStorage.getItem("Konekt-auth");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem("Konekt-token");
    if (!token) {
      setLoading(false);
      return;
    }

    const hydrateSession = async () => {
      try {
        const { data } = await authApi.getProfile();
        const profile = data?.user || data;
        setUser(profile);
      } catch {
        window.localStorage.removeItem("Konekt-token");
        window.localStorage.removeItem("Konekt-auth");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    hydrateSession();
  }, []);

  useEffect(() => {
    if (user) window.localStorage.setItem("Konekt-auth", JSON.stringify(user));
    else window.localStorage.removeItem("Konekt-auth");
  }, [user]);

  const login = async ({ email, password }) => {
    if (!email || !password) throw new Error("Email and password are required.");

    setLoading(true);
    try {
      const { data } = await authApi.login({ email, password });
      const token = data?.accessToken;
      const profile = data?.user || data;

      if (token) window.localStorage.setItem("Konekt-token", token);
      setUser(profile);
      return profile;
    } catch (error) {
      const message = error?.response?.data?.message || error.message || "Login failed.";
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const register = async ({ name, email, password }) => {
    if (!name || !email || !password) throw new Error("All fields are required.");

    setLoading(true);
    try {
      const { data } = await authApi.register({
        name,
        email,
        username: name.toLowerCase().replace(/\s+/g, ""),
        password,
      });
      const token = data?.accessToken;
      const profile = data?.user || data;

      if (token) window.localStorage.setItem("Konekt-token", token);
      setUser(profile);
      return profile;
    } catch (error) {
      const message = error?.response?.data?.message || error.message || "Registration failed.";
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    window.localStorage.removeItem("Konekt-token");
    window.localStorage.removeItem("Konekt-auth");
    setUser(null);
  };

  const updateProfile = async (updates) => {
    const { data } = await authApi.updateProfile(updates);
    const nextUser = data?.user || data;
    setUser(nextUser);
    return nextUser;
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, loading, login, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
