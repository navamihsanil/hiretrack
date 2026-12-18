import { NextResponse } from "next/server";
import { askGeminiJSON } from "@/lib/gemini";

// AI feature 1: AI-assisted form filling.
// The user pastes a job description; Gemini pulls out the details.
export async function POST(request) {
  try {
    const { description } = await request.json();
    if (!description || description.trim().length < 30) {
      return NextResponse.json(
        { error: "Paste a longer job description (at least 30 characters)." },
        { status: 400 }
      );
    }

    const prompt = `You extract structured data from job postings.
Read the job description below and return ONLY JSON with these keys:
{
  "company": string ("" if unknown),
  "role": string,
  "location": string ("" if unknown),
  "jobType": one of "Internship" | "Full-time" | "Part-time" | "Contract",
  "deadline": "YYYY-MM-DD" or "" if no application deadline is mentioned,
  "skills": array of up to 10 short skill names,
  "summary": a 1-2 sentence plain summary of the role
}

Job description:
"""${description.slice(0, 8000)}"""`;

    const result = await askGeminiJSON(prompt);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
