"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

const UserContext = createContext(null);

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  const fetchUser = useCallback(async (showErrorToast = true) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${base_url}/auth/me`, {
        method: "GET",
        credentials: "include", // Important: include cookies
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage =
          errorData.detail ||
          errorData.message ||
          `Failed to fetch user: ${response.status} ${response.statusText}`;

        // Handle authentication errors (401, 403, or token-related errors) silently
        if (
          response.status === 401 ||
          response.status === 403 ||
          errorMessage.toLowerCase().includes("token") ||
          errorMessage.toLowerCase().includes("unauthorized") ||
          errorMessage.toLowerCase().includes("not authenticated") ||
          errorMessage.toLowerCase().includes("authentication")
        ) {
          // User is not authenticated - this is normal when not logged in
          setUser(null);
          setError(null);
          return null;
        }

        // For other errors, throw to be caught by the catch block
        throw new Error(errorMessage);
      }

      const userData = await response.json();
      setUser(userData);
      setError(null);
      return userData;
    } catch (err) {
      console.error("Error fetching user:", err);
      const errorMessage = err.message || "An unexpected error occurred";
      setError(errorMessage);
      setUser(null);

      // Only show error toast if it's not an authentication error or network error, and showErrorToast is true
      const isAuthError =
        errorMessage.toLowerCase().includes("token") ||
        errorMessage.toLowerCase().includes("unauthorized") ||
        errorMessage.toLowerCase().includes("not authenticated") ||
        errorMessage.toLowerCase().includes("authentication") ||
        errorMessage.includes("401") ||
        errorMessage.includes("403");

      if (
        showErrorToast &&
        !isAuthError &&
        !errorMessage.includes("Failed to fetch")
      ) {
        toast.error("Failed to load user data", {
          description: errorMessage,
          position: "bottom-right",
        });
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      // Clear user state
      setUser(null);
      setError(null);

      // Optionally call a logout endpoint if you have one
      // await fetch(`${base_url}/auth/logout`, {
      //   method: "POST",
      //   credentials: "include",
      // });

      // Redirect to sign-in page
      router.push("/auth/sign-in");
      toast.success("Logged out successfully", {
        position: "bottom-right",
      });
    } catch (err) {
      console.error("Error during logout:", err);
      toast.error("Error during logout", {
        description: err.message || "An unexpected error occurred.",
        position: "bottom-right",
      });
    }
  }, [router]);

  // Fetch user on mount
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const value = {
    user,
    loading,
    error,
    fetchUser,
    logout,
    isAuthenticated: !!user,
    isStudent: user?.role === "student",
    isAdmin: user?.role === "admin",
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

