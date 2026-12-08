import type { Metadata } from "next";
import Icon, { type IconName } from "@/components/Icon";
import EnquiryForm from "@/components/EnquiryForm";
import MapCard from "@/components/MapCard";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free consultation with NKM Associates in Hayes, West London.",
};

export default function ContactPage() {
  const rows: { icon: IconName; label: string; value: string; note?: string }[] = [
    { icon: "phone", label: "Phone", value: site.phone },
    { icon: "mail", label: "Email", value: site.email },
    { icon: "pin", label: "Office", value: site.addressOneLine },
    { icon: "clock", label: "Opening hours", value: site.hours, note: site.hoursNote },
  ];
  return (
    <>
      <PageHero crumb="Contact" title="Let us talk about your numbers"
        intro="Your first consultation is free and there is no obligation. Call, email or send the form and we will be in touch within one working day." />

      <section className="section">
        <div className="container split split-top">
          <div className="split-side stack-18">
            <h2 className="h-md">Get in touch</h2>
            {rows.map((r) => (
              <div key={r.label} className="card contact-row">
                <Icon name={r.icon} size={24} className="accent" />
                <div>
                  <p className="muted small">{r.label}</p>
                  <p className="contact-value">{r.value}</p>
                  {r.note && <p className="muted small">{r.note}</p>}
                </div>
              </div>
            ))}
          </div>
          <div className="split-form split-form-wide">
            <EnquiryForm title="Send us a message" full />
          </div>
        </div>
      </section>

      <section className="section section-flush">
        <div className="container">
          <MapCard className="map-wide" />
        </div>
      </section>
    </>
  );
}
