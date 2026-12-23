"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { createAuroraBg } from "../lib/aurora-bg.js";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "./components/SiteShell";

const logo = "https://cdn.discordapp.com/icons/1577629240445116496/a_c930fef643aeb0765f05a433a0c885b8.gif?size=512";

const featuredWork = [
  { title: "PDP Infraction", type: "Discord design", image: "https://i.postimg.cc/htq03K7Y/pdpinfraction.png" },
  { title: "Seshy V2", type: "Brand and product design", image: "https://i.postimg.cc/wTNVV13V/seshyv2.png" },
  { title: "Seshy Support", type: "Community design", image: "https://i.postimg.cc/hvd9pY4B/seshysupport.png" },
];

const services = [
  { title: "Discord", description: "Communities, server structure and visual identity." },
  { title: "Roblox", description: "Creative work for games, groups and experiences." },
  { title: "Web", description: "Websites and interfaces made for the project." },
];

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

        <section className="home-section home-services">
          <div className="home-section-heading">
            <div><span>WHAT WE DO</span><h2>Different skills.<br />One creative team.</h2></div>
            <Link href="/services">Explore services <ArrowUpRight size={16} /></Link>
          </div>
          <div className="home-service-grid">
            {services.map((service) => (
              <Link className="home-service-card" href="/services" key={service.title}>
                <span>{service.title}</span>
                <p>{service.description}</p>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </div>
        </section>

        <section className="home-section home-featured-work">
          <div className="home-section-heading">
            <div><span>SELECTED WORK</span><h2>A few things<br />we've worked on.</h2></div>
            <Link href="/work">View all work <ArrowUpRight size={16} /></Link>
          </div>
          <div className="home-featured-grid">
            {featuredWork.map((project) => (
              <Link className="home-featured-card" href="/work" key={project.title}>
                <div className="home-featured-image"><img src={project.image} alt={project.title} loading="lazy" /></div>
                <div><strong>{project.title}</strong><span>{project.type}</span></div>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </div>
        </section>

        <section className="home-team-strip">
          <div><span>THE PEOPLE BEHIND THE WORK</span><h2>Good work comes<br />from good people.</h2></div>
          <p>Meet the people across Kairo's teams, from management and support to the creative team.</p>
          <Link href="/team">Meet the team <ArrowUpRight size={17} /></Link>
        </section>

        <section className="contact home-contact"><div><h2>Have something in mind?</h2><p>Come talk to us in Discord.</p></div><Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link></section>
      </SiteFrame>
    </div>
  );
}
