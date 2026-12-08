"use client";

import { useState, type FormEvent } from "react";
import Icon from "./Icon";
import { enquiryServices } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error";

export default function EnquiryForm({ title, intro, full = false }: { title: string; intro?: string; full?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setFirstName(String(data.name ?? "").trim().split(" ")[0]);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-card form-done">
        <span className="done-badge"><Icon name="check" size={28} strokeWidth={2.5} /></span>
        <h2>Thank you, {firstName}</h2>
        <p>Your request has been received. A member of our team will call you within one working day.</p>
        <button type="button" className="btn btn-outline" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h2>{title}</h2>
      {intro && <p className="muted">{intro}</p>}
      <label>Full name<input name="name" required autoComplete="name" /></label>
      <div className="form-row">
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      {full && (
        <label>I am a
          <select name="clientType">
            <option>Sole trader</option><option>Limited company director</option>
            <option>Contractor or tradesperson</option><option>Landlord</option><option>Individual</option>
          </select>
        </label>
      )}
      <label>I need help with
        <select name="service">
          {enquiryServices.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>{full ? "Message" : "Message (optional)"}<textarea name="message" rows={full ? 4 : 3} required={full} /></label>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to NKM Associates contacting me about my enquiry, in line with the privacy policy.</span>
      </label>
      {status === "error" && <p className="form-error" role="alert">Sorry, something went wrong. Please try again or call us.</p>}
      <button type="submit" className="btn btn-mint btn-block" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : full ? "Send message" : "Request a callback"}
      </button>
    </form>
  );
}
