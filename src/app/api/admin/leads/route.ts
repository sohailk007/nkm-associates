import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { CompaniesHouseError, searchNewCompanies } from "@/lib/companiesHouse";
import { readStore } from "@/lib/leadStore";
import { toLead } from "@/lib/leads";

const isDate = (s: string | null): s is string => Boolean(s && /^\d{4}-\d{2}-\d{2}$/.test(s));

export async function GET(request: Request) {
  if (!(await getSession())) return NextResponse.json({ ok: false, error: "Not signed in" }, { status: 401 });

  const p = new URL(request.url).searchParams;
  const from = p.get("from");
  const to = p.get("to");
  if (!isDate(from) || !isDate(to) || from > to) {
    return NextResponse.json({ ok: false, error: "Choose a valid date range." }, { status: 422 });
  }
  const sicCodes = (p.get("sic") ?? "").split(/[\s,]+/).filter((s) => /^\d{4,5}$/.test(s));

  try {
    const [{ companies, hits }, store] = await Promise.all([
      searchNewCompanies({
        from, to,
        location: p.get("location")?.trim() || undefined,
        companyType: p.get("type") || undefined,
        sicCodes,
        size: Number(p.get("size") ?? 100),
        startIndex: Number(p.get("start") ?? 0),
      }),
      readStore(),
    ]);
    const leads = companies.map((c) => toLead(c, store[c.company_number])).sort((a, b) => b.score - a.score);
    return NextResponse.json({ ok: true, hits, leads });
  } catch (e) {
    const err = e instanceof CompaniesHouseError ? e : new CompaniesHouseError("Could not reach Companies House. Check your internet connection.", 502);
    return NextResponse.json({ ok: false, error: err.message }, { status: err.status });
  }
}
