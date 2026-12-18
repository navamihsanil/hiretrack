const colors = {
  Wishlist: "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  Applied: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  Interview: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300",
  Offer: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
  Rejected: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[status] || colors.Wishlist}`}>
      {status}
    </span>
  );
}
