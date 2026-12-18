"use client";
// Shares the user's profile (name, skills) and the light/dark theme across the app.
// Saved in the browser's localStorage so it survives page reloads.
import { createContext, useContext, useEffect, useState } from "react";

const ProfileContext = createContext(null);
const STORAGE_KEY = "hiretrack-profile";

const defaultProfile = { name: "", skills: [], theme: "light" };

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile);
  const [ready, setReady] = useState(false);

  // Load saved profile once on first render
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setProfile({ ...defaultProfile, ...JSON.parse(saved) });
    } catch {}
    setReady(true);
  }, []);

  // Save whenever it changes, and apply the theme
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {}
    document.documentElement.classList.toggle("dark", profile.theme === "dark");
  }, [profile, ready]);

  const updateProfile = (changes) => setProfile((prev) => ({ ...prev, ...changes }));
  const toggleTheme = () =>
    setProfile((prev) => ({ ...prev, theme: prev.theme === "dark" ? "light" : "dark" }));

  return (
    <ProfileContext.Provider value={{ profile, updateProfile, toggleTheme, ready }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used inside ProfileProvider");
  return ctx;
}
