"use client";
// Controlled form used for both "Add" and "Edit".
// Includes the AI autofill feature: paste a job description -> Gemini fills the fields.
import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import ErrorMessage from "./ErrorMessage";
import { STATUSES, JOB_TYPES, validateApplication } from "@/lib/validate";

const emptyForm = {
  company: "",
  role: "",
  location: "",
  jobType: "Internship",
  status: "Applied",
  deadline: "",
  url: "",
  skills: [],
  description: "",
  notes: "",
};

export default function ApplicationForm({ initialData, onSubmit, submitLabel = "Save", isNew = true }) {
  const [form, setForm] = useState({ ...emptyForm, ...initialData });
  const [skillsText, setSkillsText] = useState((initialData?.skills || []).join(", "));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiSummary, setAiSummary] = useState("");

  // One change handler for all text/select inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const parseSkills = (text) =>
    text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  // ---- AI autofill ----
  const handleAutofill = async () => {
    setAiError("");
    setAiSummary("");
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: form.description }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI autofill failed");

      setForm((prev) => ({
        ...prev,
        company: data.company || prev.company,
        role: data.role || prev.role,
        location: data.location || prev.location,
        jobType: JOB_TYPES.includes(data.jobType) ? data.jobType : prev.jobType,
        deadline: data.deadline || prev.deadline,
      }));
      if (Array.isArray(data.skills) && data.skills.length) setSkillsText(data.skills.join(", "));
      setAiSummary(data.summary || "");
      setErrors({});
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  };

  // ---- Submit with validation ----
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    const data = { ...form, skills: parseSkills(skillsText) };
    const newErrors = validateApplication(data);

    // Extra rule for new applications: deadline cannot already be in the past
    if (isNew && data.deadline) {
      const today = new Date().toISOString().slice(0, 10);
      if (data.deadline < today) newErrors.deadline = "Deadline cannot be in the past";
    }

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setSaving(true);
    try {
      await onSubmit(data);
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors);
      setSubmitError(err.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-5" noValidate>
      {/* AI panel */}
      <Card className="flex flex-col gap-3 lg:col-span-2">
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">✨ AI Autofill</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Paste the job description from LinkedIn, Naukri or a company site. Gemini will fill in the form for you.
          </p>
        </div>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={12}
          placeholder="Paste the full job description here..."
          className="input"
        />
        <Button
          type="button"
          variant="ai"
          onClick={handleAutofill}
          disabled={aiLoading || form.description.trim().length < 30}
        >
          {aiLoading ? "Reading job description..." : "Autofill with AI"}
        </Button>
        <ErrorMessage message={aiError} />
        {aiSummary && (
          <p className="rounded-lg bg-violet-50 p-3 text-sm text-violet-800 dark:bg-violet-950/50 dark:text-violet-200">
            <strong>Summary:</strong> {aiSummary}
          </p>
        )}
      </Card>

      {/* Fields */}
      <Card className="flex flex-col gap-4 lg:col-span-3">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company *" error={errors.company}>
            <input name="company" value={form.company} onChange={handleChange} className="input" placeholder="e.g. Infosys" />
          </Field>
          <Field label="Role *" error={errors.role}>
            <input name="role" value={form.role} onChange={handleChange} className="input" placeholder="e.g. Frontend Intern" />
          </Field>
          <Field label="Location" error={errors.location}>
            <input name="location" value={form.location} onChange={handleChange} className="input" placeholder="e.g. Bengaluru / Remote" />
          </Field>
          <Field label="Job type" error={errors.jobType}>
            <select name="jobType" value={form.jobType} onChange={handleChange} className="input">
              {JOB_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field label="Status" error={errors.status}>
            <select name="status" value={form.status} onChange={handleChange} className="input">
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Application deadline" error={errors.deadline}>
            <input type="date" name="deadline" value={form.deadline} onChange={handleChange} className="input" />
          </Field>
        </div>

        <Field label="Job link" error={errors.url}>
          <input name="url" value={form.url} onChange={handleChange} className="input" placeholder="https://..." />
        </Field>

        <Field label="Required skills (comma separated)">
          <input
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            className="input"
            placeholder="React, JavaScript, SQL"
          />
        </Field>

        <Field label="Notes">
          <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} className="input" placeholder="Referral, recruiter name, next steps..." />
        </Field>

        <ErrorMessage message={submitError} />

        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => history.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : submitLabel}
          </Button>
        </div>
      </Card>
    </form>
  );
}

// Small labelled field wrapper (reusable)
function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
      {children}
      {error && <span className="text-xs text-red-600 dark:text-red-400">{error}</span>}
    </label>
  );
}
