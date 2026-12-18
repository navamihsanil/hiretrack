import { STATUSES } from "@/lib/validate";

// Controlled search + status filter. Parent owns the state (component communication via props).
export default function FilterBar({ search, onSearchChange, status, onStatusChange, counts }) {
  return (
    <div className="flex flex-col gap-3">
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by company, role or skill..."
        className="input"
      />
      <div className="flex flex-wrap gap-2">
        {["All", ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => onStatusChange(s)}
            className={`rounded-full px-3 py-1 text-sm font-medium transition ${
              status === s
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {s} {counts?.[s] !== undefined && <span className="opacity-70">({counts[s]})</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
