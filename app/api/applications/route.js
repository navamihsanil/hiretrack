import { NextResponse } from "next/server";
import { listApplications, createApplication } from "@/lib/db";
import { validateApplication, cleanApplication } from "@/lib/validate";

// GET /api/applications  -> list all applications (READ)
export async function GET() {
  try {
    const items = await listApplications();
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ error: "Could not load applications" }, { status: 500 });
  }
}

// POST /api/applications -> create a new application (CREATE)
export async function POST(request) {
  try {
    const body = await request.json();
    const data = cleanApplication(body);
    const errors = validateApplication(data);
    if (Object.keys(errors).length) {
      return NextResponse.json({ error: "Validation failed", errors }, { status: 400 });
    }
    const created = await createApplication(data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Could not save application" }, { status: 500 });
  }
}
