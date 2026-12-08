import type { ChCompany } from "./companiesHouse";

export type LeadStatus = "new" | "contacted" | "meeting" | "won" | "not_interested";

export const statusLabels: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  meeting: "Meeting booked",
  won: "Won",
  not_interested: "Not interested",
};

export type Lead = {
  number: string;
  name: string;
  type: string;
  incorporated: string;
  daysOld: number;
  address: string;
  locality: string;
  postcode: string;
  sicCodes: string[];
  fit: "Hot" | "Warm" | "Cold";
  score: number;
  reasons: string[];
  services: string[];
  status: LeadStatus;
  notes: string;
  updatedAt?: string;
};

// Postcode areas the firm treats as local. Edit to suit.
export const LOCAL_POSTCODE_AREAS = ["UB", "HA", "TW", "SL", "W", "WD"];

const typeLabels: Record<string, string> = {
  ltd: "Private limited company",
  "private-limited-guarant-nsc": "Limited by guarantee",
  "private-limited-guarant-nsc-limited-exemption": "Limited by guarantee",
  llp: "Limited liability partnership",
  plc: "Public limited company",
  "private-unlimited": "Private unlimited company",
  "community-interest-company": "Community interest company",
};

function postcodeArea(postcode: string): string {
  const m = postcode.trim().toUpperCase().match(/^[A-Z]{1,2}/);
  return m ? m[0] : "";
}

function sicDivision(code: string): number {
  return Number(code.slice(0, 2));
}

// Rule based fit score and service suggestions. No AI involved, so it is predictable and free to run.
export function toLead(c: ChCompany, saved?: { status: LeadStatus; notes: string; updatedAt: string }): Lead {
  const incorporated = c.date_of_creation ?? "";
  const daysOld = incorporated ? Math.max(0, Math.floor((Date.now() - new Date(incorporated).getTime()) / 86400000)) : 9999;
  const a = c.registered_office_address ?? {};
  const postcode = a.postal_code ?? "";
  const sicCodes = c.sic_codes ?? [];
  const divisions = sicCodes.map(sicDivision);

  let score = 0;
  const reasons: string[] = [];
  if (daysOld <= 7) { score += 40; reasons.push("Registered this week"); }
  else if (daysOld <= 30) { score += 30; reasons.push("Registered this month"); }
  else if (daysOld <= 90) { score += 15; reasons.push("Registered in the last 3 months"); }
  if (LOCAL_POSTCODE_AREAS.includes(postcodeArea(postcode))) { score += 30; reasons.push("Local postcode"); }
  if (c.company_type === "ltd") { score += 15; reasons.push("Private limited company"); }
  if (sicCodes.length && !divisions.includes(99) && !sicCodes.includes("74990")) { score += 10; reasons.push("Trading activity declared"); }
  if (divisions.some((d) => d === 69)) { score -= 40; reasons.push("Accounting or legal firm, likely a competitor"); }

  // Sector specific services first, then the ones every new company needs.
  const services: string[] = [];
  if (divisions.some((d) => d >= 41 && d <= 43)) services.push("CIS returns");
  if (divisions.some((d) => (d >= 45 && d <= 47) || d === 55 || d === 56)) services.push("VAT registration", "Payroll");
  if (divisions.some((d) => d === 68)) services.push("Property tax advice");
  if (divisions.some((d) => d === 62 || d === 70 || d === 71)) services.push("Director salary and dividend planning");
  services.push("Corporation Tax registration", "Bookkeeping setup", "Year end accounts");
  if (!services.includes("Payroll")) services.push("Payroll when staff are hired");

  return {
    number: c.company_number,
    name: c.company_name,
    type: typeLabels[c.company_type ?? ""] ?? (c.company_type ?? "Unknown"),
    incorporated,
    daysOld,
    address: [a.address_line_1, a.address_line_2, a.locality, a.region, postcode].filter(Boolean).join(", "),
    locality: a.locality ?? "",
    postcode,
    sicCodes,
    score,
    fit: score >= 70 ? "Hot" : score >= 40 ? "Warm" : "Cold",
    reasons,
    services,
    status: saved?.status ?? "new",
    notes: saved?.notes ?? "",
    updatedAt: saved?.updatedAt,
  };
}
