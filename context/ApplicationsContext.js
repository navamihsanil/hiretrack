"use client";
// Shares the list of job applications (and CRUD actions) with every page,
// so we never have to pass them down through props (no prop drilling).
import { createContext, useContext, useEffect, useState, useCallback } from "react";

const ApplicationsContext = createContext(null);

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || "Something went wrong");
    err.fieldErrors = data.errors;
    throw err;
  }
  return data;
}

export function ApplicationsProvider({ children }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await request("/api/applications");
      setApplications(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const addApplication = async (data) => {
    const created = await request("/api/applications", {
      method: "POST",
      body: JSON.stringify(data),
    });
    setApplications((prev) => [created, ...prev]);
    return created;
  };

  const editApplication = async (id, data) => {
    const updated = await request(`/api/applications/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
    setApplications((prev) => prev.map((a) => (a.id === id ? updated : a)));
    return updated;
  };

  const removeApplication = async (id) => {
    await request(`/api/applications/${id}`, { method: "DELETE" });
    setApplications((prev) => prev.filter((a) => a.id !== id));
  };

  const value = {
    applications,
    loading,
    error,
    fetchApplications,
    addApplication,
    editApplication,
    removeApplication,
  };

  return <ApplicationsContext.Provider value={value}>{children}</ApplicationsContext.Provider>;
}

export function useApplications() {
  const ctx = useContext(ApplicationsContext);
  if (!ctx) throw new Error("useApplications must be used inside ApplicationsProvider");
  return ctx;
}
