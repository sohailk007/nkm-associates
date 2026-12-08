"use client";

import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { statusLabels, type Lead, type LeadStatus } from "@/lib/leads";
import { site } from "@/lib/site";

type Officer = { name: string; role: string; appointedOn?: string };
type Filters = { from: string; to: string; location: string; sic: string; type: string; size: string };

const iso = (d: Date) => d.toISOString().slice(0, 10);
const daysAgo = (n: number) => iso(new Date(Date.now() - n * 86400000));
const ukDate = (s: string) => (s ? new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");
const chUrl = (n: string) => `https://find-and-update.company-information.service.gov.uk/company/${n}`;

function letterFor(lead: Lead): string {
  return [
    `The Directors`, lead.name, lead.address, ``,
    `Dear Directors,`, ``,
    `Congratulations on setting up ${lead.name}.`, ``,
    `A new company has several early deadlines, including registering for Corporation Tax within three months of starting to trade and filing a first confirmation statement and accounts. ${site.name} is a local firm in Hayes that looks after these for new businesses.`, ``,
    `Based on your type of business, the areas where we usually help first are: ${lead.services.slice(0, 4).join(", ")}.`, ``,
    `We offer a free first consultation with no obligation. You can reach us on ${site.phone} or ${site.email}.`, ``,
    `Yours faithfully,`, ``, site.legalName, site.addressOneLine,
  ].join("\n");
}

export default function LeadsDashboard({ apiKeyMissing }: { apiKeyMissing: boolean }) {
  const [filters, setFilters] = useState<Filters>({ from: "", to: "", location: "Hayes", sic: "", type: "ltd", size: "100" });
  const [leads, setLeads] = useState<Lead[]>([]);
  const [hits, setHits] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [officers, setOfficers] = useState<Record<string, Officer[] | "loading" | "error">>({});
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  const [fitFilter, setFitFilter] = useState<"all" | Lead["fit"]>("all");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState("");

  const search = useCallback(async (f: Filters, append = false, start = 0) => {
    setLoading(true);
    setError("");
    try {
      const q = new URLSearchParams({ ...f, start: String(start) });
      const res = await fetch(`/api/admin/leads?${q.toString()}`);
      const data = await res.json();
      if (res.status === 401) { window.location.href = "/admin/login"; return; }
      if (!res.ok) throw new Error(data.error ?? "Search failed");
      setHits(data.hits);
      setLeads((prev) => (append ? [...prev, ...data.leads] : data.leads));
      setSearched(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }, []);

  // Dates are set in the browser so the server and client render the same HTML.
  useEffect(() => {
    const initial = { from: daysAgo(7), to: iso(new Date()), location: "Hayes", sic: "", type: "ltd", size: "100" };
    setFilters(initial);
    if (!apiKeyMissing) search(initial);
  }, [apiKeyMissing, search]);

  const set = (k: keyof Filters, v: string) => setFilters((f) => ({ ...f, [k]: v }));
  const preset = (n: number) => {
    const next = { ...filters, from: daysAgo(n), to: iso(new Date()) };
    setFilters(next);
    search(next);
  };

  async function update(lead: Lead, patch: { status?: LeadStatus; notes?: string }) {
    setLeads((ls) => ls.map((l) => (l.number === lead.number ? { ...l, ...patch } : l)));
    const res = await fetch(`/api/admin/leads/${lead.number}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...patch, name: lead.name }),
    });
    if (!res.ok) setError("Could not save the change. Please try again.");
  }

  async function loadOfficers(number: string) {
    setOfficers((o) => ({ ...o, [number]: "loading" }));
    try {
      const res = await fetch(`/api/admin/leads/${number}/officers`);
      const data = await res.json();
      if (!res.ok) throw new Error();
      setOfficers((o) => ({ ...o, [number]: data.officers }));
    } catch {
      setOfficers((o) => ({ ...o, [number]: "error" }));
    }
  }

  async function copyLetter(lead: Lead) {
    try {
      await navigator.clipboard.writeText(letterFor(lead));
      setCopied(lead.number);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setError("Copy was blocked by the browser. Select the letter text and copy it manually.");
    }
  }

  const visible = useMemo(() => {
    const t = text.trim().toLowerCase();
    return leads.filter((l) =>
      (statusFilter === "all" || l.status === statusFilter) &&
      (fitFilter === "all" || l.fit === fitFilter) &&
      (!t || `${l.name} ${l.number} ${l.postcode} ${l.locality}`.toLowerCase().includes(t)));
  }, [leads, statusFilter, fitFilter, text]);

  const count = (fn: (l: Lead) => boolean) => leads.filter(fn).length;

  function exportCsv() {
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = [
      ["Company", "Number", "Incorporated", "Type", "Address", "Postcode", "SIC codes", "Fit", "Score", "Suggested services", "Status", "Notes", "Companies House link"],
      ...visible.map((l) => [l.name, l.number, l.incorporated, l.type, l.address, l.postcode, l.sicCodes.join(" "), l.fit, l.score, l.services.join("; "), statusLabels[l.status], l.notes, chUrl(l.number)]),
    ];
    const blob = new Blob(["﻿" + rows.map((r) => r.map(esc).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `nkm-leads-${filters.from}-to-${filters.to}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="admin-stack">
      <div className="admin-head">
        <div>
          <h1>New company leads</h1>
          <p className="muted">Companies newly registered at Companies House, ranked by how well they fit the firm.</p>
        </div>
        <button type="button" className="admin-btn" onClick={exportCsv} disabled={!visible.length}>Export CSV</button>
      </div>

      {apiKeyMissing && (
        <div className="admin-alert">
          <strong>Companies House API key needed.</strong> Add <code>COMPANIES_HOUSE_API_KEY=your-key</code> to <code>.env.local</code> and restart the server.
        </div>
      )}
      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}

      <form className="admin-card admin-filters" onSubmit={(e) => { e.preventDefault(); search(filters); }}>
        <label>Registered from<input type="date" value={filters.from} onChange={(e) => set("from", e.target.value)} required /></label>
        <label>Registered to<input type="date" value={filters.to} onChange={(e) => set("to", e.target.value)} required /></label>
        <label>Location<input value={filters.location} onChange={(e) => set("location", e.target.value)} placeholder="Town or postcode, blank for all UK" /></label>
        <label>SIC codes<input value={filters.sic} onChange={(e) => set("sic", e.target.value)} placeholder="e.g. 41202, 62012" /></label>
        <label>Company type
          <select value={filters.type} onChange={(e) => set("type", e.target.value)}>
            <option value="ltd">Private limited</option><option value="llp">LLP</option><option value="">All types</option>
          </select>
        </label>
        <label>Results
          <select value={filters.size} onChange={(e) => set("size", e.target.value)}>
            <option>50</option><option>100</option><option>250</option><option>500</option>
          </select>
        </label>
        <div className="admin-filter-actions">
          <button type="submit" className="btn btn-navy btn-sm" disabled={loading || apiKeyMissing}>{loading ? "Searching..." : "Find leads"}</button>
          <button type="button" className="admin-btn" onClick={() => preset(7)} disabled={loading || apiKeyMissing}>Last 7 days</button>
          <button type="button" className="admin-btn" onClick={() => preset(30)} disabled={loading || apiKeyMissing}>Last 30 days</button>
          <button type="button" className="admin-btn" onClick={() => preset(90)} disabled={loading || apiKeyMissing}>Last 90 days</button>
        </div>
      </form>

      <div className="admin-stats">
        <div className="admin-card"><span>Matching at Companies House</span><strong>{hits.toLocaleString("en-GB")}</strong></div>
        <div className="admin-card"><span>Loaded</span><strong>{leads.length}</strong></div>
        <div className="admin-card"><span>Hot leads</span><strong>{count((l) => l.fit === "Hot")}</strong></div>
        <div className="admin-card"><span>Contacted</span><strong>{count((l) => l.status === "contacted" || l.status === "meeting")}</strong></div>
        <div className="admin-card"><span>Won</span><strong>{count((l) => l.status === "won")}</strong></div>
      </div>

      <div className="admin-card admin-table-card">
        <div className="admin-table-tools">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Filter by name, number or postcode" aria-label="Filter leads" />
          <select value={fitFilter} onChange={(e) => setFitFilter(e.target.value as typeof fitFilter)} aria-label="Fit">
            <option value="all">All fits</option><option>Hot</option><option>Warm</option><option>Cold</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)} aria-label="Status">
            <option value="all">All statuses</option>
            {Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <span className="muted small">{visible.length} shown</span>
        </div>
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr><th>Company</th><th>Registered</th><th>Location</th><th>Fit</th><th>Suggested services</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {visible.map((l) => (
                <Fragment key={l.number}>
                  <tr>
                    <td>
                      <a href={chUrl(l.number)} target="_blank" rel="noopener noreferrer" className="lead-name">{l.name}</a>
                      <span className="muted small">{l.number} · {l.type}</span>
                    </td>
                    <td><span>{ukDate(l.incorporated)}</span><span className="muted small">{l.daysOld === 0 ? "Today" : `${l.daysOld} days ago`}</span></td>
                    <td><span>{l.locality || "Unknown"}</span><span className="muted small">{l.postcode}</span></td>
                    <td><span className={`fit fit-${l.fit.toLowerCase()}`}>{l.fit}</span><span className="muted small">Score {l.score}</span></td>
                    <td className="lead-services">{l.services.slice(0, 3).join(", ")}</td>
                    <td>
                      <select className={`status status-${l.status}`} value={l.status} aria-label={`Status for ${l.name}`}
                        onChange={(e) => update(l, { status: e.target.value as LeadStatus })}>
                        {Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                      </select>
                    </td>
                    <td><button type="button" className="admin-btn" aria-expanded={open === l.number} onClick={() => setOpen(open === l.number ? null : l.number)}>{open === l.number ? "Close" : "Details"}</button></td>
                  </tr>
                  {open === l.number && (
                    <tr className="lead-detail">
                      <td colSpan={7}>
                        <div className="lead-detail-grid">
                          <div>
                            <h3>Company</h3>
                            <p>{l.address}</p>
                            <p className="muted small">SIC codes: {l.sicCodes.join(", ") || "none listed"}</p>
                            <h3>Why this score</h3>
                            <ul>{l.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
                            <h3>Directors</h3>
                            {officers[l.number] === undefined && <button type="button" className="admin-btn" onClick={() => loadOfficers(l.number)}>Load directors</button>}
                            {officers[l.number] === "loading" && <p className="muted small">Loading...</p>}
                            {officers[l.number] === "error" && <p className="form-error">Could not load directors.</p>}
                            {Array.isArray(officers[l.number]) && (
                              <ul>
                                {(officers[l.number] as Officer[]).map((o) => <li key={o.name + o.role}>{o.name} <span className="muted small">({o.role})</span></li>)}
                                {(officers[l.number] as Officer[]).length === 0 && <li className="muted">None listed</li>}
                              </ul>
                            )}
                          </div>
                          <div>
                            <h3>Notes</h3>
                            <textarea rows={4} defaultValue={l.notes} placeholder="Call notes, next step, who you spoke to"
                              onBlur={(e) => { if (e.target.value !== l.notes) update(l, { notes: e.target.value }); }} />
                            <p className="muted small">Notes save when you click outside the box.</p>
                          </div>
                          <div>
                            <h3>Intro letter</h3>
                            <textarea rows={9} readOnly value={letterFor(l)} />
                            <button type="button" className="admin-btn" onClick={() => copyLetter(l)}>{copied === l.number ? "Copied" : "Copy letter"}</button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
              {!visible.length && (
                <tr><td colSpan={7} className="admin-empty">
                  {loading ? "Searching Companies House..." : searched ? "No companies match. Try a wider date range or a different location." : "Choose a date range and select Find leads."}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
        {leads.length < hits && leads.length > 0 && (
          <div className="admin-more">
            <button type="button" className="admin-btn" disabled={loading} onClick={() => search(filters, true, leads.length)}>
              {loading ? "Loading..." : `Load more (${(hits - leads.length).toLocaleString("en-GB")} remaining)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
