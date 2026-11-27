/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser =
        localStorage.getItem("campus_user") || localStorage.getItem("mit_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    () =>
      localStorage.getItem("campus_token") ||
      localStorage.getItem("mit_token") ||
      null
  );

  const updateUser = useCallback((newUserData) => {
    setUser((prev) => {
      const updated =
        typeof newUserData === "function" ? newUserData(prev) : { ...prev, ...newUserData };
      try {
        localStorage.setItem("campus_user", JSON.stringify(updated));
        localStorage.setItem("mit_user", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to sync user to localStorage:", e);
      }
      return updated;
    });
  }, []);

  const refreshProfile = useCallback(async () => {
    try {
      const response = await api.get("/users/me");
      if (response.data?.user) {
        updateUser(response.data.user);
        return response.data;
      }
    } catch (error) {
      console.error("Error refreshing user profile:", error);
      throw error;
    }
  }, [updateUser]);

  const register = async ({ name, email, password, studentId, department, year, hostel, phone }) => {
    const response = await api.post("/auth/register", {
      name,
      email,
      password,
      studentId,
      department,
      year,
      hostel,
      phone,
    });
    return response.data;
  };

  const login = async ({ email, password }) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const { token: newToken, user: loggedInUser } = response.data;

    localStorage.setItem("campus_token", newToken);
    localStorage.setItem("campus_user", JSON.stringify(loggedInUser));
    localStorage.setItem("mit_token", newToken);
    localStorage.setItem("mit_user", JSON.stringify(loggedInUser));

    setToken(newToken);
    setUser(loggedInUser);

    return loggedInUser;
  };

  const logout = () => {
    localStorage.removeItem("campus_token");
    localStorage.removeItem("campus_user");
    localStorage.removeItem("mit_token");
    localStorage.removeItem("mit_user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token && user),
        login,
        register,
        logout,
        updateUser,
        refreshProfile,
      }}
    >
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
