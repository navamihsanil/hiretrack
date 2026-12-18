import Link from "next/link";
import Card from "./Card";
import StatusBadge from "./StatusBadge";
import SkillTags from "./SkillTags";

export function daysLeft(deadline) {
  if (!deadline) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((new Date(deadline) - today) / 86400000);
}

export default function ApplicationCard({ application, onDelete }) {
  const { id, company, role, location, jobType, status, deadline, skills } = application;
  const left = daysLeft(deadline);

  return (
    <Card className="flex flex-col gap-3 transition hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">{role}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {company}
            {location && ` · ${location}`}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="rounded bg-slate-100 px-2 py-0.5 dark:bg-slate-700">{jobType}</span>
        {left !== null && (
          <span
            className={`rounded px-2 py-0.5 ${
              left < 0
                ? "bg-slate-100 dark:bg-slate-700"
                : left <= 3
                ? "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"
                : "bg-slate-100 dark:bg-slate-700"
            }`}
          >
            {left < 0 ? "Deadline passed" : left === 0 ? "Due today" : `${left} days left`}
          </span>
        )}
      </div>

      <SkillTags skills={skills?.slice(0, 4)} />

      <div className="mt-auto flex gap-2 pt-2">
        <Link
          href={`/applications/${id}`}
          className="flex-1 rounded-lg bg-indigo-50 py-2 text-center text-sm font-medium text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-900/40 dark:text-indigo-300"
        >
          View & AI tools
        </Link>
        <Link
          href={`/applications/${id}/edit`}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          Edit
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(id)}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-950"
          >
            Delete
          </button>
        )}
      </div>
    </Card>
  );
}
