"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
const invite = "https://discord.gg/zQgeGj2bwg";
const logo = "https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = Math.max(0, links.findIndex((item) => item.href === pathname));
  return (
    <header className="topbar">
      <Link className="brand" href="/" aria-label="Kairo Designs home"><img src={logo} alt="" /><span>Kairo Designs</span></Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X size={19} /> : <Menu size={19} />}</button>
      <nav className={`nav nav-app ${open ? "nav-open" : ""}`} aria-label="Main navigation" style={{ "--active-index": active } as React.CSSProperties}>
        <span className="nav-highlight" aria-hidden="true" />
        {links.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}
      </nav>
      <a className="header-link" href={invite} target="_blank" rel="noreferrer">Discord <ArrowUpRight size={15} /></a>
    </header>
  );
}

export function SiteFooter() {
  return <footer className="footer site-footer"><Link className="brand footer-brand" href="/"><img src={logo} alt="" /><span>Kairo Designs</span></Link><span>© 2026 KAIRO DESIGNS</span><Link href="/contact">GET IN TOUCH ↗</Link><a href={invite} target="_blank" rel="noreferrer">DISCORD ↗</a></footer>;
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return <><SiteHeader /><main className="route-main"><div className="page">{children}<SiteFooter /></div></main></>;
}
