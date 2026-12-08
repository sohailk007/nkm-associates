"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export default function FaqAccordion() {
  const [open, setOpen] = useState<number>(0);
  return (
    <div className="faq">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="faq-item">
            <button type="button" className="faq-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{f.q}</span>
              <span className="faq-sign" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <p className="faq-a">{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
