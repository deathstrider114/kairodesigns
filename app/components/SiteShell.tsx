"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, House, Palette, FolderOpen, Info, MessageCircle, Users, Brush, Trophy } from "lucide-react";

const links = [
  { href: "/", label: "Home", Icon: House },
  { href: "/services", label: "Services", Icon: Palette },
  { href: "/work", label: "Work", Icon: FolderOpen },
  { href: "/team", label: "Our Team", Icon: Users },
  { href: "/creative-team", label: "Creative Team", Icon: Brush },
  { href: "/employee-of-the-month", label: "Employee of the Month", Icon: Trophy },
  { href: "/about", label: "About", Icon: Info },
  { href: "/contact", label: "Contact", Icon: MessageCircle },
];
const invite = "https://discord.gg/zQgeGj2bwg";
const logo = "https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const active = Math.max(0, links.findIndex((item) => item.href === pathname));
  if (pathname.startsWith("/dashboard")) return null;
  return (
    <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
      <Link className="brand" href="/" aria-label="Kairo Designs home"><img src={logo} alt="" /><span>Kairo Designs</span></Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X size={19} /> : <Menu size={19} />}</button>
      <nav className={`nav nav-app ${open ? "nav-open" : ""}`} aria-label="Main navigation" style={{ "--active-index": active, "--active-offset": `${active * 46}px` } as React.CSSProperties}>
        <span className="nav-highlight" aria-hidden="true" />
        {links.map((item) => { const selected = pathname === item.href; const Icon = item.Icon; return <Link key={item.href} className={`${selected ? "nav-active" : ""} ${item.href === "/employee-of-the-month" ? "nav-employee" : ""}`} href={item.href} aria-current={selected ? "page" : undefined} aria-label={item.label} onClick={() => setOpen(false)}><Icon size={16} strokeWidth={1.8} /><span>{item.label}</span></Link>; })}
      </nav>
      <div className="header-actions"><Link className="header-dashboard" href="/dashboard">Dashboard</Link><a className="header-link" href={invite} target="_blank" rel="noreferrer">Discord <ArrowUpRight size={15} /></a></div>
    </header>
  );
}

export function SiteFooter() {
  return <footer className="footer site-footer"><Link className="brand footer-brand" href="/"><img src={logo} alt="" /><span>Kairo Designs</span></Link><span>© 2026 KAIRO DESIGNS</span><Link href="/contact">GET IN TOUCH ↗</Link><a href={invite} target="_blank" rel="noreferrer">DISCORD ↗</a></footer>;
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return <main className="route-main"><div className="page">{children}<SiteFooter /></div></main>;
}
