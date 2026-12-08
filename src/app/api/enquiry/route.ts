import { NextResponse } from "next/server";

// Receives enquiry form submissions.
// At the moment it validates the data and writes it to the server log.
// To deliver enquiries by email, call your mail provider where marked below.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();

  if (!name || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please fill in name, email and phone" }, { status: 422 });
  }

  const enquiry = {
    name, email, phone,
    clientType: String(body.clientType ?? ""),
    service: String(body.service ?? ""),
    message: String(body.message ?? "").slice(0, 4000),
    receivedAt: new Date().toISOString(),
  };

  // TODO: send the enquiry by email or save it to your database here.
  console.log("New enquiry", enquiry);

  return NextResponse.json({ ok: true });
}
