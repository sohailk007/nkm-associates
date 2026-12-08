// Server only. Thin client for the Companies House public data API.
// Docs: https://developer-specs.company-information.service.gov.uk

const BASE = process.env.COMPANIES_HOUSE_API_URL ?? "https://api.company-information.service.gov.uk";

export class CompaniesHouseError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export type ChCompany = {
  company_name: string;
  company_number: string;
  company_status?: string;
  company_type?: string;
  date_of_creation?: string;
  sic_codes?: string[];
  registered_office_address?: {
    address_line_1?: string;
    address_line_2?: string;
    locality?: string;
    region?: string;
    postal_code?: string;
    country?: string;
  };
};

export type ChOfficer = { name: string; role: string; appointedOn?: string };

export function companiesHouseConfigured(): boolean {
  return Boolean(process.env.COMPANIES_HOUSE_API_KEY);
}

async function chFetch(path: string): Promise<Response> {
  const key = process.env.COMPANIES_HOUSE_API_KEY;
  if (!key) throw new CompaniesHouseError("COMPANIES_HOUSE_API_KEY is not set in .env.local", 503);
  // The API key is the Basic auth username and the password is left blank.
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:`).toString("base64")}`, Accept: "application/json" },
    cache: "no-store",
  });
  if (res.status === 401 || res.status === 403) throw new CompaniesHouseError("Companies House rejected the API key. Check COMPANIES_HOUSE_API_KEY.", 502);
  if (res.status === 429) throw new CompaniesHouseError("Companies House rate limit reached. Wait a few minutes and try again.", 429);
  return res;
}

export type SearchParams = {
  from: string; // YYYY-MM-DD
  to: string; // YYYY-MM-DD
  location?: string;
  sicCodes?: string[];
  companyType?: string;
  size?: number;
  startIndex?: number;
};

export async function searchNewCompanies(p: SearchParams): Promise<{ companies: ChCompany[]; hits: number }> {
  const q = new URLSearchParams({
    incorporated_from: p.from,
    incorporated_to: p.to,
    company_status: "active",
    size: String(Math.min(Math.max(p.size ?? 100, 1), 500)),
    start_index: String(p.startIndex ?? 0),
  });
  if (p.location) q.set("location", p.location);
  if (p.companyType) q.set("company_type", p.companyType);
  if (p.sicCodes?.length) q.set("sic_codes", p.sicCodes.join(","));

  const res = await chFetch(`/advanced-search/companies?${q.toString()}`);
  // The advanced search answers 404 when nothing matches.
  if (res.status === 404) return { companies: [], hits: 0 };
  if (!res.ok) throw new CompaniesHouseError(`Companies House search failed (${res.status})`, 502);
  const data = (await res.json()) as { items?: ChCompany[]; hits?: number };
  return { companies: data.items ?? [], hits: Number(data.hits ?? data.items?.length ?? 0) };
}

export async function getOfficers(companyNumber: string): Promise<ChOfficer[]> {
  const res = await chFetch(`/company/${encodeURIComponent(companyNumber)}/officers?items_per_page=20`);
  if (res.status === 404) return [];
  if (!res.ok) throw new CompaniesHouseError(`Companies House officers lookup failed (${res.status})`, 502);
  const data = (await res.json()) as { items?: { name?: string; officer_role?: string; appointed_on?: string; resigned_on?: string }[] };
  return (data.items ?? [])
    .filter((o) => !o.resigned_on)
    .map((o) => ({ name: o.name ?? "", role: o.officer_role ?? "", appointedOn: o.appointed_on }));
}
