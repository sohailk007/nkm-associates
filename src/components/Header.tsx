"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";
import { navLinks, site } from "@/lib/site";
import { services } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="utility">
        <div className="container utility-inner">
          <div className="utility-group">
            <Link href="/contact" className="utility-link"><Icon name="user" size={16} />Client portal</Link>
            <span>{site.hoursShort}</span>
          </div>
          <div className="utility-group utility-right">
            <span>General enquiries <strong>{site.phone}</strong></span>
            <span>New clients <strong>{site.phone}</strong></span>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand">
            <Logo />
            <span className="brand-text">
              <span className="brand-name">{site.name}</span>
              <span className="brand-tag">{site.tagline}</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Main">
            {navLinks.map((l) =>
              l.href === "/services" ? (
                <div key={l.href} className="nav-drop" onMouseLeave={() => setServicesOpen(false)}>
                  <button type="button" className={pathname === l.href ? "nav-link active" : "nav-link"}
                    aria-expanded={servicesOpen} onClick={() => setServicesOpen((v) => !v)}>
                    Services <Icon name="chevron" size={14} strokeWidth={2.5} />
                  </button>
                  {servicesOpen && (
                    <div className="dropdown">
                      {services.map((s) => (
                        <Link key={s.title} href="/services">{s.title}</Link>
                      ))}
                      <Link href="/services" className="dropdown-all">View all services and fees</Link>
                    </div>
                  )}
                </div>
              ) : (
                <Link key={l.href} href={l.href} className={pathname === l.href ? "nav-link active" : "nav-link"}>{l.label}</Link>
              )
            )}
            <Link href="/contact" className="btn btn-mint btn-sm">Book a free consultation</Link>
          </nav>
          <button type="button" className="menu-btn" aria-label="Open menu" aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}>
            <Icon name="menu" size={22} />
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
            <Link href="/contact" className="btn btn-mint">Book a free consultation</Link>
          </nav>
        )}
      </header>
    </>
  );
}
