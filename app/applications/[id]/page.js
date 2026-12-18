"use client";
// Application details + AI Match Score + AI Interview Prep
import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useApplications } from "@/context/ApplicationsContext";
import { useProfile } from "@/context/ProfileContext";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Loader from "@/components/Loader";
import ErrorMessage from "@/components/ErrorMessage";
import EmptyState from "@/components/EmptyState";
import StatusBadge from "@/components/StatusBadge";
import SkillTags from "@/components/SkillTags";
import { STATUSES } from "@/lib/validate";

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export default function ApplicationDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { applications, loading, editApplication, removeApplication } = useApplications();
  const { profile } = useProfile();
  const app = applications.find((a) => a.id === id);

  const [match, setMatch] = useState(null);
  const [matchLoading, setMatchLoading] = useState(false);
  const [matchError, setMatchError] = useState("");

  const [questions, setQuestions] = useState([]);
  const [qLoading, setQLoading] = useState(false);
  const [qError, setQError] = useState("");
  const [openQ, setOpenQ] = useState(null);

  const [actionError, setActionError] = useState("");

  if (loading) return <Loader />;
  if (!app) {
    return <EmptyState title="Application not found" message="It may have been deleted." actionLabel="Back to list" actionHref="/applications" />;
  }

  const payload = {
    role: app.role,
    company: app.company,
    description: app.description,
    jobSkills: app.skills,
  };

  const runMatch = async () => {
    setMatchError("");
    setMatchLoading(true);
    try {
      setMatch(await postJSON("/api/ai/match", { ...payload, userSkills: profile.skills }));
    } catch (err) {
      setMatchError(err.message);
    } finally {
      setMatchLoading(false);
    }
  };

  const runInterview = async () => {
    setQError("");
    setQLoading(true);
    try {
      const data = await postJSON("/api/ai/interview", payload);
      setQuestions(data.questions || []);
    } catch (err) {
      setQError(err.message);
    } finally {
      setQLoading(false);
    }
  };

  const changeStatus = async (e) => {
    setActionError("");
    try {
      await editApplication(id, { status: e.target.value });
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this application? This cannot be undone.")) return;
    try {
      await removeApplication(id);
      router.push("/applications");
    } catch (err) {
      setActionError(err.message);
    }
  };

  const scoreColor = (s) => (s >= 70 ? "text-green-600" : s >= 40 ? "text-amber-600" : "text-red-600");

  return (
    <div className="flex flex-col gap-6">
      <Link href="/applications" className="text-sm text-indigo-600">← Back to applications</Link>

      {/* Header */}
      <Card className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold">{app.role}</h1>
            <StatusBadge status={app.status} />
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            {app.company} {app.location && `· ${app.location}`} · {app.jobType}
            {app.deadline && ` · Deadline ${new Date(app.deadline).toLocaleDateString("en-IN")}`}
          </p>
          {app.url && (
            <a href={app.url} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-600 underline">
              Open job posting ↗
            </a>
          )}
          <SkillTags skills={app.skills} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select value={app.status} onChange={changeStatus} className="input w-auto" aria-label="Change status">
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <Button variant="secondary" href={`/applications/${id}/edit`}>Edit</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </div>
      </Card>
      <ErrorMessage message={actionError} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* AI Match */}
        <Card className="flex flex-col gap-4">
          <div>
            <h2 className="font-semibold">🎯 AI Skill Match</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Compares your profile skills with this job and tells you what to work on.
            </p>
          </div>
          {!profile.skills.length ? (
            <p className="text-sm">
              Add your skills on the <Link href="/profile" className="font-semibold text-indigo-600 underline">Profile page</Link> first.
            </p>
          ) : (
            <Button variant="ai" onClick={runMatch} disabled={matchLoading}>
              {matchLoading ? "Analysing..." : match ? "Re-check match" : "Check my match"}
            </Button>
          )}
          <ErrorMessage message={matchError} />
          {matchLoading && <Loader text="Gemini is comparing skills..." />}
          {match && !matchLoading && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <p className={`text-5xl font-bold ${scoreColor(match.score)}`}>{match.score}%</p>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-indigo-600" style={{ width: `${Math.min(100, Math.max(0, match.score))}%` }} />
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">You have</p>
                <SkillTags skills={match.matchedSkills} tone="green" />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">Missing</p>
                <SkillTags skills={match.missingSkills} tone="red" />
              </div>
              {match.tips?.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-medium">Tips</p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
                    {match.tips.map((t, i) => <li key={i}>{t}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* AI Interview Prep */}
        <Card className="flex flex-col gap-4">
          <div>
            <h2 className="font-semibold">🧠 AI Interview Prep</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Likely interview questions for this role, with hints on how to answer.
            </p>
          </div>
          <Button variant="ai" onClick={runInterview} disabled={qLoading}>
            {qLoading ? "Generating..." : questions.length ? "Generate new questions" : "Generate questions"}
          </Button>
          <ErrorMessage message={qError} />
          {qLoading && <Loader text="Gemini is preparing questions..." />}
          {!qLoading && questions.length > 0 && (
            <ul className="flex flex-col gap-2">
              {questions.map((q, i) => (
                <li key={i} className="rounded-lg border border-slate-200 dark:border-slate-700">
                  <button onClick={() => setOpenQ(openQ === i ? null : i)} className="flex w-full items-start gap-3 p-3 text-left">
                    <span className="mt-0.5 rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold dark:bg-slate-700">{q.type}</span>
                    <span className="flex-1 text-sm">{q.question}</span>
                    <span className="text-slate-400">{openQ === i ? "−" : "+"}</span>
                  </button>
                  {openQ === i && (
                    <p className="border-t border-slate-200 p-3 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
                      💡 {q.hint}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {(app.description || app.notes) && (
        <div className="grid gap-6 lg:grid-cols-2">
          {app.description && (
            <Card>
              <h2 className="mb-2 font-semibold">Job description</h2>
              <p className="max-h-80 overflow-y-auto whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">{app.description}</p>
            </Card>
          )}
          {app.notes && (
            <Card>
              <h2 className="mb-2 font-semibold">Notes</h2>
              <p className="whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">{app.notes}</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
