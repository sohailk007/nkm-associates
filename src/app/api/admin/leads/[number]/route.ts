import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { saveLead } from "@/lib/leadStore";
import { statusLabels, type LeadStatus } from "@/lib/leads";

export async function PATCH(request: Request, { params }: { params: Promise<{ number: string }> }) {
  if (!(await getSession())) return NextResponse.json({ ok: false, error: "Not signed in" }, { status: 401 });
  const { number } = await params;
  if (!/^[A-Z0-9]{6,10}$/i.test(number)) return NextResponse.json({ ok: false, error: "Invalid company number" }, { status: 422 });

  const body = (await request.json().catch(() => ({}))) as { status?: string; notes?: string; name?: string };
  const patch: { status?: LeadStatus; notes?: string; name?: string } = {};
  if (body.status !== undefined) {
    if (!(body.status in statusLabels)) return NextResponse.json({ ok: false, error: "Invalid status" }, { status: 422 });
    patch.status = body.status as LeadStatus;
  }
  if (body.notes !== undefined) patch.notes = String(body.notes).slice(0, 2000);
  if (body.name !== undefined) patch.name = String(body.name).slice(0, 200);

  const saved = await saveLead(number.toUpperCase(), patch);
  return NextResponse.json({ ok: true, saved });
}
