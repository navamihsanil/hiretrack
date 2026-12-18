import { NextResponse } from "next/server";
import { askGeminiJSON } from "@/lib/gemini";

// AI feature 3: AI-based content generation — interview prep questions for this job.
export async function POST(request) {
  try {
    const { role, company, description, jobSkills = [] } = await request.json();
    if (!role) {
      return NextResponse.json({ error: "Role is required." }, { status: 400 });
    }

    const prompt = `You help students prepare for job interviews.
Create interview preparation for the role below. Return ONLY JSON:
{
  "questions": [
    { "type": "Technical" | "HR" | "Behavioural", "question": string, "hint": short tip on how to answer }
  ]
}
Give 6 questions: 3 Technical, 2 HR, 1 Behavioural. Keep them realistic for a fresher.

Role: ${role}
Company: ${company || "unknown"}
Skills: ${jobSkills.join(", ") || "not listed"}
Description: """${(description || "").slice(0, 6000)}"""`;

    const result = await askGeminiJSON(prompt);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
