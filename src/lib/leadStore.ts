// Saves lead status and notes in data/lead-status.json.
// This works on a normal Node server or your own machine. On serverless hosting
// the disk is not kept, so swap this file for a database table before deploying there.
import { promises as fs } from "node:fs";
import path from "node:path";
import type { LeadStatus } from "./leads";

export type SavedLead = { status: LeadStatus; notes: string; updatedAt: string; name?: string };
type Store = Record<string, SavedLead>;

const FILE = path.join(process.cwd(), "data", "lead-status.json");

export async function readStore(): Promise<Store> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Store;
  } catch {
    return {};
  }
}

export async function saveLead(number: string, patch: Partial<SavedLead>): Promise<SavedLead> {
  const store = await readStore();
  const current = store[number] ?? { status: "new" as LeadStatus, notes: "", updatedAt: "" };
  const next: SavedLead = { ...current, ...patch, updatedAt: new Date().toISOString() };
  store[number] = next;
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(store, null, 2));
  await fs.rename(tmp, FILE);
  return next;
}
