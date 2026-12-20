"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Code2, Command, Gamepad2, Layers3, Menu, X } from "lucide-react";

const invite = "https://discord.gg/zQgeGj2bwg";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return <main>
    <div className="pixel-field" aria-hidden="true" />
    <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label="Kairo Designs home"><span className="brand-mark"><span>K</span><i>D</i></span><span className="brand-name">KAIRO<span>.</span></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
      <nav className={`nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        <a href="#services" onClick={closeMenu}>Services</a><a href="#work" onClick={closeMenu}>Selected work</a><a href="#studio" onClick={closeMenu}>Studio</a>
      </nav>
      <a className="nav-cta" href={invite} target="_blank" rel="noreferrer">Join the Discord <ArrowUpRight size={14} /></a>
    </header>

    <div className="site-shell" id="top">
      <section className="hero">
        <div className="hero-topline"><span><i className="status-dot" /> INDEPENDENT CREATIVE STUDIO</span><span className="hero-location">DISCORD · ROBLOX · DIGITAL</span></div>
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> GOOD IDEAS, BUILT PROPERLY</p>
            <h1>Make it<br /><em>mean</em> something<span className="hero-period">.</span></h1>
            <p className="hero-description">Kairo Designs brings ideas to life through thoughtful design, useful systems and digital experiences that feel right.</p>
            <div className="hero-actions"><a className="button button-primary" href={invite} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={15} /></a><a className="text-link" href="#services">Explore what we do <ArrowDown size={14} /></a></div>
          </div>
          <div className="hero-art" aria-label="Kairo Designs visual identity">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-cross cross-one" /><div className="art-cross cross-two" />
            <div className="art-core"><span className="core-k">K</span><span className="core-d">D</span><span className="core-caption">KAIRO DESIGNS</span></div>
            <span className="art-index">KD / 001</span><span className="art-side-note">BUILT WITH INTENT</span><span className="art-spark spark-one" /><span className="art-spark spark-two" />
          </div>
        </div>
        <div className="hero-bottom"><span>DESIGN WITH A REASON. DETAIL WITH PURPOSE.</span><span>SCROLL TO EXPLORE <i className="scroll-mark" /></span></div>
      </section>

      <section className="intro-strip" data-reveal><span className="strip-index">01 / THE APPROACH</span><p>Not just another studio page. We care about the small details, the way things move, and how the finished work feels to use.</p><span className="strip-accent">LESS NOISE. MORE INTENT.</span></section>

      <section className="content-section" id="services">
        <div className="section-heading" data-reveal><div><span className="section-index">02</span><span className="section-kicker">WHAT WE DO</span></div><p>Focused work across the places communities spend their time.</p></div>
        <div className="service-list">
          <article className="service-row" data-reveal><div className="service-icon"><Command size={21} strokeWidth={1.5} /></div><div className="service-copy"><h2>Discord design</h2><p>Server identity, layouts and considered community experiences. From the first impression to the everyday details.</p></div><span className="service-number">01</span><ArrowUpRight className="service-arrow" size={18} /></article>
          <article className="service-row" data-reveal><div className="service-icon"><Gamepad2 size={21} strokeWidth={1.5} /></div><div className="service-copy"><h2>Roblox design</h2><p>Visual direction and in-game experiences built to feel cohesive, clear and memorable.</p></div><span className="service-number">02</span><ArrowUpRight className="service-arrow" size={18} /></article>
          <article className="service-row" data-reveal><div className="service-icon"><Layers3 size={21} strokeWidth={1.5} /></div><div className="service-copy"><h2>Digital experiences</h2><p>Websites, interfaces and supporting systems that bring a project together.</p></div><span className="service-number">03</span><ArrowUpRight className="service-arrow" size={18} /></article>
        </div>
      </section>

      <section className="content-section work-section" id="work">
        <div className="section-heading" data-reveal><div><span className="section-index">03</span><span className="section-kicker">SELECTED WORK</span></div><p>A place for the work to speak for itself.</p></div>
        <div className="work-empty" data-reveal><div className="work-empty-mark"><Code2 size={22} strokeWidth={1.4} /></div><div><span className="work-label">THE NEXT THING IS TAKING SHAPE</span><h2>Work in progress.</h2><p>We’re putting together a few things worth showing. Check back soon.</p></div><span className="work-empty-index">KD / WORK</span></div>
      </section>

      <section className="studio-section" id="studio" data-reveal>
        <div className="studio-top"><span className="section-index">04</span><span className="section-kicker">A LITTLE ABOUT KAIRO</span></div>
        <div className="studio-content"><h2>Good work should<br />feel <em>effortless.</em></h2><div className="studio-copy"><p>Kairo is a creative studio focused on the details that make digital spaces feel considered. We work across Discord, Roblox and the web, bringing a clear direction to every project.</p><a href={invite} target="_blank" rel="noreferrer" className="text-link">Meet us on Discord <ArrowUpRight size={14} /></a></div></div>
        <div className="studio-rule"><span>INDEPENDENT BY DESIGN</span><span>MADE TO BE USED, NOT JUST LOOKED AT</span></div>
      </section>

      <section className="contact-section" data-reveal><span className="contact-overline">HAVE SOMETHING IN MIND?</span><h2>Let’s make it<br /><em>happen.</em></h2><a href={invite} target="_blank" rel="noreferrer" className="contact-button">Find us on Discord <ArrowUpRight size={16} /></a><div className="contact-glow" aria-hidden="true" /></section>

      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><span>K</span><i>D</i></span><span className="brand-name">KAIRO<span>.</span></span></a><span>© 2026 KAIRO DESIGNS</span><a href={invite} target="_blank" rel="noreferrer">DISCORD <ArrowUpRight size={12} /></a><a className="back-top" href="#top">BACK TO TOP ↑</a></footer>
    </div>
  </main>;
}
