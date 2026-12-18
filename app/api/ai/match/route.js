import { NextResponse } from "next/server";
import { askGeminiJSON } from "@/lib/gemini";

// AI feature 2: AI-based analysis — how well do the user's skills match this job?
export async function POST(request) {
  try {
    const { role, company, description, jobSkills = [], userSkills = [] } = await request.json();
    if (!userSkills.length) {
      return NextResponse.json(
        { error: "Add your skills on the Profile page first." },
        { status: 400 }
      );
    }
    if (!description && !jobSkills.length) {
      return NextResponse.json(
        { error: "This application needs a job description or skills to compare." },
        { status: 400 }
      );
    }

    const prompt = `You are a career coach for students and freshers.
Compare the candidate's skills with the job and return ONLY JSON:
{
  "score": integer 0-100 (how well the candidate matches),
  "matchedSkills": array of skills the candidate already has that the job needs,
  "missingSkills": array of important skills the candidate is missing,
  "tips": array of 3 short, practical actions to improve the chances
}

Job: ${role} at ${company}
Job skills: ${jobSkills.join(", ") || "not listed"}
Job description: """${(description || "").slice(0, 6000)}"""
Candidate skills: ${userSkills.join(", ")}`;

    const result = await askGeminiJSON(prompt);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
