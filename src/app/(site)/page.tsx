import Link from "next/link";
import Icon from "@/components/Icon";
import FaqAccordion from "@/components/FaqAccordion";
import EnquiryForm from "@/components/EnquiryForm";
import MapCard from "@/components/MapCard";
import { site } from "@/lib/site";
import { audiences, keyDates, services, steps } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Hayes, West London</span>
            <h1>Accounting, tax and business advice that keeps you a step ahead</h1>
            <p className="lead">From your first set of books to year end accounts and tax planning, NKM Associates gives owners and individuals clear numbers, on time filing and a named adviser who picks up the phone.</p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-navy">Contact our team <Icon name="arrow" size={18} strokeWidth={2.5} /></Link>
              <Link href="/services" className="btn btn-outline">Explore services</Link>
            </div>
            <ul className="hero-points">
              <li><Icon name="check" size={18} strokeWidth={2.5} />Fixed monthly fees</li>
              <li><Icon name="check" size={18} strokeWidth={2.5} />Deadline reminders</li>
              <li><Icon name="check" size={18} strokeWidth={2.5} />Cloud software support</li>
            </ul>
          </div>
          <div className="hero-art">
            <img className="tilt" src="/images/hero.svg" alt="Illustration of financial reports, a tax checklist and a stack of coins" />
            <div className="coin" aria-hidden="true"><div className="coin-face">£</div></div>
            <div className="float-card">
              <span className="float-icon"><Icon name="calendar" size={22} /></span>
              <span><small>Next key date</small><strong>Self Assessment, 31 January</strong></span>
            </div>
          </div>
        </div>
      </section>

      <section className="facts">
        <div className="container facts-grid">
          <div><strong>Established 2022</strong><span>Incorporated in England and Wales</span></div>
          <div><strong>Company no. {site.companyNumber}</strong><span>Registered at Companies House</span></div>
          <div><strong>Hayes, UB3</strong><span>Serving West London and clients UK wide</span></div>
          <div><strong>{site.professionalBody}</strong><span>{site.firmNumber}</span></div>
        </div>
      </section>

      <section className="section" id="who">
        <div className="container stack-40">
          <div className="section-head">
            <span className="eyebrow">Who we help</span>
            <h2>Client focused support for every stage</h2>
            <p className="lead muted">Whatever success looks like for you, we shape the service around it.</p>
          </div>
          <div className="grid grid-250">
            {audiences.map((a) => (
              <Link key={a.title} href="/contact" className="card card-pad">
                <span className="icon-tile"><Icon name={a.icon} size={26} strokeWidth={1.8} /></span>
                <h3>{a.title}</h3>
                <p className="muted">{a.text}</p>
                <span className="card-link">Find out more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="services">
        <div className="container stack-40">
          <div className="section-head-row">
            <div className="section-head">
              <span className="eyebrow">Our services</span>
              <h2>Everything your finances need, under one roof</h2>
            </div>
            <Link href="/contact" className="text-link">Not sure what you need? Talk to us</Link>
          </div>
          <div className="grid grid-260">
            {services.map((s) => (
              <Link key={s.title} href="/services" className="card card-pad card-plain">
                <Icon name={s.icon} size={30} strokeWidth={1.8} className="accent" />
                <h3 className="h-sm">{s.title}</h3>
                <p className="muted small">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="process">
        <div className="container split">
          <div className="split-side">
            <span className="eyebrow">How we work</span>
            <h2>A clear path from first call to filed return</h2>
            <p className="lead muted">No jargon and no surprise invoices. You always know what happens next and who is doing it.</p>
            <Link href="/contact" className="btn btn-navy">Start with a free call</Link>
            <img className="side-img" src="/images/advice.svg" alt="Illustration of an adviser reviewing figures with a client" />
          </div>
          <div className="split-main grid grid-240">
            {steps.map((s) => (
              <div key={s.n} className="card card-pad card-line">
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p className="muted small">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mint" id="deadlines">
        <div className="container stack-40">
          <div className="section-head">
            <span className="eyebrow eyebrow-navy">Key UK tax dates</span>
            <h2>Deadlines we keep on your radar</h2>
            <p className="lead">Late filing means penalties. Our clients get reminders long before each of these.</p>
          </div>
          <div className="grid grid-250">
            {keyDates.map((d) => (
              <div key={d.title} className="card card-pad card-plain">
                <span className="date">{d.date}</span>
                <h3 className="h-sm">{d.title}</h3>
                <p className="muted small">{d.text}</p>
              </div>
            ))}
          </div>
          <p className="small">General guidance only. Your own dates depend on your circumstances, so please speak to us for advice.</p>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container quote">
          <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="currentColor" className="accent">
            <path d="M4 17v-5c0-4 2-6 6-7v3c-2 .5-3 1.5-3 3h3v6zm10 0v-5c0-4 2-6 6-7v3c-2 .5-3 1.5-3 3h3v6z" />
          </svg>
          <p className="quote-text">[CLIENT TESTIMONIAL: paste a genuine review from one of your clients here, two or three sentences]</p>
          <p className="muted">[CLIENT NAME], [ROLE AND BUSINESS]</p>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container split split-top">
          <div className="split-main stack-24">
            <div className="section-head">
              <span className="eyebrow">Questions</span>
              <h2>Frequently asked</h2>
            </div>
            <FaqAccordion />
          </div>
          <div className="split-form" id="contact">
            <EnquiryForm title="Book a free consultation" intro="Tell us a little about you and we will call you back within one working day." />
          </div>
        </div>
      </section>

      <section className="section section-flush">
        <div className="container">
          <div className="visit">
            <div className="visit-info">
              <h2 className="h-md">Visit our office</h2>
              <div className="info-row"><Icon name="pin" size={22} className="accent" /><p>{site.addressLines[0]}<br />{site.addressLines[1]}</p></div>
              <div className="info-row"><Icon name="phone" size={22} className="accent" /><p>{site.phone}</p></div>
              <div className="info-row"><Icon name="mail" size={22} className="accent" /><p>{site.email}</p></div>
              <div className="info-row"><Icon name="clock" size={22} className="accent" /><p>{site.hours}<br />{site.hoursNote}</p></div>
            </div>
            <MapCard className="visit-map" />
          </div>
        </div>
      </section>
    </>
  );
}
