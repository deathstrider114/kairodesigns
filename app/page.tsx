"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { createAuroraBg } from "../lib/aurora-bg.js";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SiteFrame } from "./components/SiteShell";

const logo = "https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512";

export default function Home() {
  const atmosphereRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!atmosphereRef.current) return;
    const aurora = createAuroraBg(atmosphereRef.current, { variant: "aurora", color: "#60447C", color2: "#9278AC", accent: "#70578B", intensity: 0.82, grain: 0.035, speed: 0.65, scale: 0.55, fps: 30 });
    return () => aurora.destroy();
  }, []);

  return (
    <div className="home-atmosphere" ref={atmosphereRef}>
      <SiteFrame>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> KAIRO DESIGNS <span className="eyebrow-muted">CREATIVE STUDIO</span></p>
            <h1>Good design.<br /><span>Good presence.</span></h1>
            <div className="hero-bottom"><p>Design for Discord communities, Roblox projects and the people building them.</p><Link className="hero-link" href="/services">Explore services <ArrowDownRight size={17} /></Link></div>
          </div>
          <div className="hero-logo"><img src={logo} alt="Kairo Designs" /></div>
          <div className="hero-foot"><span>DISCORD · ROBLOX · WEB</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="home-links">
          <Link href="/services"><span><strong>Services</strong><small>What we can help with</small></span><ArrowUpRight /></Link>
          <Link href="/work"><span><strong>Selected work</strong><small>Projects and design work</small></span><ArrowUpRight /></Link>
          <Link href="/about"><span><strong>About Kairo</strong><small>Meet the studio</small></span><ArrowUpRight /></Link>
        </section>
        <section className="contact home-contact"><div><span className="contact-label">GOT SOMETHING IN MIND?</span><h2>Let's talk.</h2></div><Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link></section>
      </SiteFrame>
    </div>
  );
}
