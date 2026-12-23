"use client";

import { useEffect, useRef, useState } from "react";
import { createAuroraBg } from "../lib/aurora-bg.js";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";

const invite = "https://discord.gg/zQgeGj2bwg";
const logo = "https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512";

export default function Home() {
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!atmosphereRef.current) return;
    const aurora = createAuroraBg(atmosphereRef.current, { variant: "aurora", color: "#8B5CF6", color2: "#A78BFA", accent: "#b8ed69", intensity: 0.82, grain: 0.035, speed: 0.65, scale: 0.55, fps: 30 });
    return () => aurora.destroy();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="top">
      <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="Kairo Designs home">
          <img src={logo} alt="Kairo Designs" />
          <span>Kairo Designs</span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav className={`nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Our work</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </nav>
        <a className="header-link" href={invite} target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={15} /></a>
      </header>

      <div className="site-atmosphere" ref={atmosphereRef}>
      <div className="page">
        <section className="hero" ref={heroRef}>
          <div className="hero-copy">
            <p className="eyebrow"><span /> KAIRO DESIGNS <span className="eyebrow-muted">CREATIVE STUDIO</span></p>
            <h1>Good design.<br /><span>Good presence.</span></h1>
            <div className="hero-bottom">
              <p>We create designs and digital experiences for Discord communities, Roblox projects and the people behind them.</p>
              <a className="hero-link" href="#services">Explore our services <ArrowDownRight size={17} /></a>
            </div>
          </div>
          <div className="hero-logo"><img src={logo} alt="Kairo Designs animated logo" /></div>
          <div className="hero-foot"><span>DISCORD · ROBLOX · WEB</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="services section" id="services">
          <div className="section-top"><h2>Our services</h2><p>Creative work for the spaces people care about.</p></div>
          <div className="service-list">
            <article className="service"><div><h3>Discord design</h3><p>Server design, branding and community setups that feel like they belong to you.</p></div><span className="service-type">COMMUNITIES</span></article>
            <article className="service"><div><h3>Roblox design</h3><p>Visual design and creative direction for Roblox groups, games and experiences.</p></div><span className="service-type">GAMES AND GROUPS</span></article>
            <article className="service"><div><h3>Web and digital</h3><p>Websites and interfaces that bring a project together, without getting in its way.</p></div><span className="service-type">DIGITAL</span></article>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-top"><h2>Our work</h2><p>A look at what we create.</p></div>
          <div className="work-empty"><span className="work-mark">KD</span><div><h3>Work showcase coming soon.</h3><p>We’re preparing examples of our work. Get in touch if you have a project in mind.</p></div><a href={invite} target="_blank" rel="noreferrer" aria-label="Visit Kairo Designs Discord"><ArrowUpRight size={19} /></a></div>
        </section>

        <section className="about section" id="about">
          <div className="section-top"><h2>About Kairo</h2></div>
          <div className="about-content"><h3>A creative studio for<br /><span>online communities.</span></h3><div><p>Kairo Designs is a studio working across Discord, Roblox and the web. We bring design and practical thinking together to help projects look considered and feel easy to use.</p><a className="inline-link" href={invite} target="_blank" rel="noreferrer">Talk to the team <ArrowUpRight size={15} /></a></div></div>
        </section>

        <section className="contact">
          <div><span className="contact-label">HAVE A PROJECT IN MIND?</span><h2>Let's talk.</h2></div>
          <a href={invite} target="_blank" rel="noreferrer">Join our Discord <ArrowUpRight size={17} /></a>
        </section>

        <footer className="footer">
          <a className="brand footer-brand" href="#top"><img src={logo} alt="" /><span>Kairo Designs</span></a>
          <span>© 2026 KAIRO DESIGNS</span>
          <a href={invite} target="_blank" rel="noreferrer">DISCORD <ArrowUpRight size={13} /></a>
          <a href="#top">BACK TO TOP ↑</a>
        </footer>
      </div>
      </div>
    </main>
  );
}
