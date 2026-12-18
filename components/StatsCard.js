import Card from "./Card";

export default function StatsCard({ label, value, accent = "text-indigo-600" }) {
  return (
    <Card className="text-center">
      <p className={`text-3xl font-bold ${accent}`}>{value}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
    </Card>
  );
}
