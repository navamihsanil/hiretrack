"use client";
// All applications with search + status filter
import { useMemo, useState } from "react";
import { useApplications } from "@/context/ApplicationsContext";
import ApplicationCard from "@/components/ApplicationCard";
import FilterBar from "@/components/FilterBar";
import Button from "@/components/Button";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import EmptyState from "@/components/EmptyState";
import { STATUSES } from "@/lib/validate";

export default function ApplicationsPage() {
  const { applications, loading, error, fetchApplications, removeApplication } = useApplications();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [deleteError, setDeleteError] = useState("");

  const counts = useMemo(() => {
    const c = { All: applications.length };
    STATUSES.forEach((s) => (c[s] = applications.filter((a) => a.status === s).length));
    return c;
  }, [applications]);

  const filtered = applications.filter((a) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      a.company.toLowerCase().includes(q) ||
      a.role.toLowerCase().includes(q) ||
      (a.skills || []).some((s) => s.toLowerCase().includes(q));
    const matchesStatus = status === "All" || a.status === status;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = async (id) => {
    if (!confirm("Delete this application? This cannot be undone.")) return;
    setDeleteError("");
    try {
      await removeApplication(id);
    } catch (err) {
      setDeleteError(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold">My applications</h1>
        <Button href="/applications/new">+ Add application</Button>
      </div>

      <FilterBar search={search} onSearchChange={setSearch} status={status} onStatusChange={setStatus} counts={counts} />
      <ErrorMessage message={deleteError} />

      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchApplications} />
      ) : filtered.length === 0 ? (
        applications.length === 0 ? (
          <EmptyState title="No applications yet" message="Start by adding one." actionLabel="Add application" actionHref="/applications/new" />
        ) : (
          <EmptyState title="No matches" message="Try a different search or status." />
        )
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((app) => (
            <ApplicationCard key={app.id} application={app} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
