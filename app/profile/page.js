"use client";
// Profile: name + skills (used by the AI match feature)
import { useState } from "react";
import { useProfile } from "@/context/ProfileContext";
import Card from "@/components/Card";
import Button from "@/components/Button";
import SkillTags from "@/components/SkillTags";

const SUGGESTED = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Python", "Java", "SQL", "Git", "Power BI", "Excel"];

export default function ProfilePage() {
  const { profile, updateProfile } = useProfile();
  const [skillInput, setSkillInput] = useState("");
  const [error, setError] = useState("");

  const addSkill = (raw) => {
    const skill = raw.trim();
    if (!skill) return;
    if (skill.length > 40) return setError("Skill name is too long");
    if (profile.skills.some((s) => s.toLowerCase() === skill.toLowerCase())) {
      return setError(`"${skill}" is already in your list`);
    }
    setError("");
    updateProfile({ skills: [...profile.skills, skill] });
  };

  // Add one or many comma-separated skills in a single state update
  const handleSubmit = (e) => {
    e.preventDefault();
    const parts = skillInput.split(",").map((s) => s.trim()).filter(Boolean);
    if (!parts.length) return;
    const list = [...profile.skills];
    const duplicates = [];
    for (const skill of parts) {
      if (skill.length > 40) return setError("Skill name is too long");
      if (list.some((s) => s.toLowerCase() === skill.toLowerCase())) duplicates.push(skill);
      else list.push(skill);
    }
    updateProfile({ skills: list });
    setError(duplicates.length ? `"${duplicates.join('", "')}" already in your list` : "");
    setSkillInput("");
  };

  const removeSkill = (skill) => updateProfile({ skills: profile.skills.filter((s) => s !== skill) });

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Your profile</h1>
        <p className="text-slate-500 dark:text-slate-400">Your skills power the AI match score. Saved in this browser.</p>
      </div>

      <Card className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">Name</span>
          <input value={profile.name} onChange={(e) => updateProfile({ name: e.target.value })} className="input" placeholder="Your name" />
        </label>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <span className="text-sm font-medium">Skills</span>
          <div className="flex gap-2">
            <input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              className="input"
              placeholder="Type a skill and press Add (comma for many)"
            />
            <Button type="submit">Add</Button>
          </div>
          {error && <span className="text-xs text-red-600">{error}</span>}
        </form>

        {profile.skills.length ? (
          <SkillTags skills={profile.skills} onRemove={removeSkill} />
        ) : (
          <p className="text-sm text-slate-500">No skills added yet.</p>
        )}

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">Quick add</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED.filter((s) => !profile.skills.includes(s)).map((s) => (
              <button
                key={s}
                onClick={() => addSkill(s)}
                className="rounded-md border border-dashed border-slate-300 px-2 py-1 text-xs text-slate-600 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-600 dark:text-slate-300"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
