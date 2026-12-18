import Button from "./Button";

export default function EmptyState({ title, message, actionLabel, actionHref }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-300 py-12 text-center dark:border-slate-600">
      <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">{title}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{message}</p>
      {actionHref && (
        <Button href={actionHref} className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
