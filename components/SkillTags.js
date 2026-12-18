// Renders a list of skills as small tags
export default function SkillTags({ skills = [], tone = "indigo", onRemove }) {
  if (!skills.length) return null;
  const tones = {
    indigo: "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
    green: "bg-green-50 text-green-700 dark:bg-green-900/40 dark:text-green-300",
    red: "bg-red-50 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  };
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span key={skill} className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${tones[tone]}`}>
          {skill}
          {onRemove && (
            <button type="button" onClick={() => onRemove(skill)} aria-label={`Remove ${skill}`} className="ml-1 opacity-60 hover:opacity-100">
              ×
            </button>
          )}
        </span>
      ))}
    </div>
  );
}
