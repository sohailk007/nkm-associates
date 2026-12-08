import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { CompaniesHouseError, getOfficers } from "@/lib/companiesHouse";

export async function GET(_request: Request, { params }: { params: Promise<{ number: string }> }) {
  if (!(await getSession())) return NextResponse.json({ ok: false, error: "Not signed in" }, { status: 401 });
  const { number } = await params;
  if (!/^[A-Z0-9]{6,10}$/i.test(number)) return NextResponse.json({ ok: false, error: "Invalid company number" }, { status: 422 });
  try {
    return NextResponse.json({ ok: true, officers: await getOfficers(number) });
  } catch (e) {
    const err = e instanceof CompaniesHouseError ? e : new CompaniesHouseError("Could not reach Companies House.", 502);
    return NextResponse.json({ ok: false, error: err.message }, { status: err.status });
  }
}
