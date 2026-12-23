"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { createAuroraBg } from "../lib/aurora-bg.js";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "./components/SiteShell";

const logo = "https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512";

export default function Home() {
  const atmosphereRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!atmosphereRef.current) return;
    const aurora = createAuroraBg(atmosphereRef.current, {
      variant: "aurora",
      color: "#60447C",
      color2: "#9278AC",
      accent: "#70578B",
      intensity: 0.82,
      grain: 0.035,
      speed: 0.65,
      scale: 0.55,
      fps: 30,
    });
    return () => aurora.destroy();
  }, []);

  return (
    <div className="home-atmosphere" ref={atmosphereRef}>
      <SiteFrame>
        <section className="hero">
          <div className="hero-copy">
            <p className="home-location">Independent creative studio</p>
            <h1>Design for<br />people building<br /><span>something.</span></h1>
            <div className="hero-bottom">
              <p>Kairo works across Discord, Roblox and the web. We help turn rough ideas into considered, finished work.</p>
              <Link className="hero-link" href="/services">See what we do <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <div className="hero-logo"><img src={logo} alt="Kairo Designs" /></div>
        </section>
        <section className="home-links">
          <Link href="/services"><span><strong>Services</strong><small>Design and development</small></span><ArrowUpRight /></Link>
          <Link href="/work"><span><strong>Work</strong><small>A look at what we make</small></span><ArrowUpRight /></Link>
          <Link href="/about"><span><strong>About</strong><small>Who we are</small></span><ArrowUpRight /></Link>
        </section>
        <section className="contact home-contact"><div><h2>Have something in mind?</h2><p>Tell us a little about it.</p></div><Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link></section>
      </SiteFrame>
    </div>
  );
}
