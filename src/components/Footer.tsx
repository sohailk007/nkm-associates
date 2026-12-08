import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/lib/site";
import { services } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-col">
            <span className="footer-brand"><Logo variant="white" />{site.name}</span>
            <p>Chartered certified accountants and business advisers based in Hayes, West London.</p>
          </div>
          <div className="footer-col">
            <span className="footer-head">Services</span>
            {services.slice(0, 5).map((s) => (
              <Link key={s.title} href="/services">{s.title}</Link>
            ))}
          </div>
          <div className="footer-col">
            <span className="footer-head">Firm</span>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <span className="footer-head">Legal</span>
            <Link href="/">Privacy policy</Link>
            <Link href="/">Cookie policy</Link>
            <Link href="/">Terms of business</Link>
            <Link href="/">Complaints procedure</Link>
          </div>
        </div>
        <div className="footer-legal">
          <p>{site.legalName} is registered in England and Wales, company number {site.companyNumber}. Registered office: {site.addressOneLine}.</p>
          <p>© {new Date().getFullYear()} {site.legalName} · <Link href="/admin/login">Admin</Link></p>
        </div>
      </div>
    </footer>
  );
}
