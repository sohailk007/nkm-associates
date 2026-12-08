import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { team, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "NKM Associates has supported business owners and individuals from our Hayes office since 2022.",
};

export default function AboutPage() {
  const info = [
    ["Registered name", site.legalName],
    ["Company number", site.companyNumber],
    ["Incorporated", site.incorporated],
    ["Registered office", site.addressOneLine],
    ["Professional body", `${site.professionalBody}, ${site.firmNumber}`],
    ["Anti money laundering supervisor", site.amlSupervisor],
  ];
  return (
    <>
      <PageHero crumb="About" title="A local firm that treats your numbers like our own"
        intro="NKM Associates has supported business owners and individuals from our Hayes office since 2022." />

      <section className="section">
        <div className="container split split-center">
          <img className="tilt story-img" src="/images/office.svg" alt="Illustration of an office building on a town street" />
          <div className="split-main stack-18">
            <span className="eyebrow">Our story</span>
            <h2>Straight answers and work done on time</h2>
            <p className="muted">[YOUR STORY: two or three sentences on who founded the firm, why, and the kind of clients you work with.]</p>
            <p className="muted">We keep our client list at a size where every client has a named adviser who knows their business, returns calls and explains things in plain English.</p>
            <Link href="/contact" className="btn btn-navy">Speak to an adviser</Link>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container stack-40">
          <h2>What you can expect from us</h2>
          <div className="grid grid-250">
            {values.map((v) => (
              <div key={v.title} className="card card-pad card-plain">
                <Icon name={v.icon} size={30} className="accent" />
                <h3>{v.title}</h3>
                <p className="muted small">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack-40">
          <div className="section-head">
            <span className="eyebrow">Our people</span>
            <h2>Meet the team</h2>
          </div>
          <div className="grid grid-260">
            {team.map((m, i) => (
              <div key={i} className="card card-line team">
                <div className="avatar">
                  <svg aria-hidden="true" width="190" height="200" viewBox="0 0 190 200">
                    <circle cx="95" cy="78" r="46" fill="#C3CAD8" />
                    <path d="M10 200c0-52 38-84 85-84s85 32 85 84z" fill="#C3CAD8" />
                  </svg>
                </div>
                <div className="team-body"><h3>{m.name}</h3><p className="muted">{m.role}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-flush">
        <div className="container">
          <div className="info-panel">
            <h2 className="h-md">Company information</h2>
            <dl className="info-grid">
              {info.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
