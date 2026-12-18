import { NextResponse } from "next/server";
import { getApplication, updateApplication, deleteApplication } from "@/lib/db";
import { validateApplication, cleanApplication } from "@/lib/validate";

// GET /api/applications/:id -> one application (READ)
export async function GET(_request, { params }) {
  const { id } = await params;
  try {
    const item = await getApplication(id);
    if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: "Could not load application" }, { status: 500 });
  }
}

// PUT /api/applications/:id -> update (UPDATE)
export async function PUT(request, { params }) {
  const { id } = await params;
  try {
    const body = await request.json();
    const existing = await getApplication(id);
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const data = cleanApplication({ ...existing, ...body });
    const errors = validateApplication(data);
    if (Object.keys(errors).length) {
      return NextResponse.json({ error: "Validation failed", errors }, { status: 400 });
    }
    const updated = await updateApplication(id, data);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Could not update application" }, { status: 500 });
  }
}

// DELETE /api/applications/:id -> delete (DELETE)
export async function DELETE(_request, { params }) {
  const { id } = await params;
  try {
    const ok = await deleteApplication(id);
    if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Could not delete application" }, { status: 500 });
  }
}
