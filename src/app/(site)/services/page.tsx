import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { packages, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Accounts, bookkeeping, Self Assessment, Corporation Tax, VAT, payroll, CIS and business advice from NKM Associates.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero crumb="Services" title="Accounting and tax services built around your business"
        intro="Pick a single service or hand us the whole finance function. Every engagement comes with a fixed fee and a named adviser."
        image="/images/advice.svg" imageAlt="Illustration of an adviser reviewing figures with a client" />

      <section className="section section-tint">
        <div className="container grid grid-320">
          {services.map((s) => (
            <div key={s.title} className="card card-pad-lg card-plain">
              <h2 className="h-card">{s.title}</h2>
              <p className="muted">{s.long}</p>
              <ul className="ticks">{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container stack-40">
          <div className="section-head">
            <span className="eyebrow">Fees</span>
            <h2>Simple monthly packages</h2>
            <p className="lead muted">One fixed fee agreed up front. No hourly billing and no charge for a quick question.</p>
          </div>
          <div className="grid grid-280">
            {packages.map((p) => (
              <div key={p.name} className={p.featured ? "card card-pad-lg price price-featured" : "card card-pad-lg card-line price"}>
                {p.featured && <span className="pill">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="price-figure">{p.price} <span>per month</span></p>
                <ul className="ticks">{p.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link href="/contact" className={p.featured ? "btn btn-navy btn-block" : "btn btn-outline btn-block"}>Get a quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-flush">
        <div className="container">
          <div className="banner">
            <div>
              <h2 className="h-md">Not sure which service you need?</h2>
              <p className="lead">Tell us about your situation and we will recommend the right fit, free of charge.</p>
            </div>
            <Link href="/contact" className="btn btn-navy">Book a free consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
