"use client";
// Dashboard: stats, upcoming deadlines and recent applications
import Link from "next/link";
import { useApplications } from "@/context/ApplicationsContext";
import { useProfile } from "@/context/ProfileContext";
import StatsCard from "@/components/StatsCard";
import ApplicationCard, { daysLeft } from "@/components/ApplicationCard";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import EmptyState from "@/components/EmptyState";
import StatusBadge from "@/components/StatusBadge";

export default function DashboardPage() {
  const { applications, loading, error, fetchApplications } = useApplications();
  const { profile } = useProfile();

  const count = (status) => applications.filter((a) => a.status === status).length;
  const upcoming = applications
    .filter((a) => {
      const d = daysLeft(a.deadline);
      return d !== null && d >= 0 && !["Offer", "Rejected"].includes(a.status);
    })
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Hi{profile.name ? `, ${profile.name}` : ""} 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Here is how your job hunt is going.</p>
        </div>
        <Button href="/applications/new">+ Add application</Button>
      </section>

      {!profile.skills.length && (
        <div className="rounded-lg border border-violet-200 bg-violet-50 px-4 py-3 text-sm text-violet-800 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200">
          Add your skills on the <Link href="/profile" className="font-semibold underline">Profile page</Link> to unlock the AI match score.
        </div>
      )}

      {loading ? (
        <Loader text="Loading your applications..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchApplications} />
      ) : (
        <>
          <section className="grid grid-cols-2 gap-4 md:grid-cols-5">
            <StatsCard label="Total" value={applications.length} />
            <StatsCard label="Applied" value={count("Applied")} accent="text-blue-600" />
            <StatsCard label="Interview" value={count("Interview")} accent="text-amber-600" />
            <StatsCard label="Offer" value={count("Offer")} accent="text-green-600" />
            <StatsCard label="Rejected" value={count("Rejected")} accent="text-red-600" />
          </section>

          {applications.length === 0 ? (
            <EmptyState
              title="No applications yet"
              message="Add your first job or internship to start tracking."
              actionLabel="Add application"
              actionHref="/applications/new"
            />
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              <section className="flex flex-col gap-4 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Recent applications</h2>
                  <Link href="/applications" className="text-sm font-medium text-indigo-600">
                    View all →
                  </Link>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {applications.slice(0, 4).map((app) => (
                    <ApplicationCard key={app.id} application={app} />
                  ))}
                </div>
              </section>

              <section className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Upcoming deadlines</h2>
                <Card className="flex flex-col divide-y divide-slate-100 p-0 dark:divide-slate-700">
                  {upcoming.length === 0 ? (
                    <p className="p-5 text-sm text-slate-500 dark:text-slate-400">No upcoming deadlines 🎉</p>
                  ) : (
                    upcoming.map((app) => {
                      const d = daysLeft(app.deadline);
                      return (
                        <Link key={app.id} href={`/applications/${app.id}`} className="flex items-center justify-between gap-2 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                          <div>
                            <p className="text-sm font-medium">{app.company}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{app.role}</p>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <StatusBadge status={app.status} />
                            <span className={`text-xs ${d <= 3 ? "font-semibold text-red-600" : "text-slate-500"}`}>
                              {d === 0 ? "Today" : `${d}d left`}
                            </span>
                          </div>
                        </Link>
                      );
                    })
                  )}
                </Card>
              </section>
            </div>
          )}
        </>
      )}
    </div>
  );
}
