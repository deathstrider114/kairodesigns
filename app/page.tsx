"use client";

import Link from "next/link";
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
  return (
    <div className="home-atmosphere">
      <SiteFrame>
        <section className="hero">
          <div className="hero-copy">
            <h1>Good ideas<br />deserve good<br /><span>design.</span></h1>
            <div className="hero-bottom">
              <p>We make graphics, build websites and help communities get their look together. From a first idea to the finished result, we make the process straightforward.</p>
              <Link className="hero-link" href="/services">Our services <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <div className="hero-logo"><img src={logo} alt="Kairo Designs" /></div>
        </section>

        <section className="home-links">
          <Link href="/services"><span><strong>Services</strong><small>What we can help with</small></span><ArrowUpRight /></Link>
          <Link href="/work"><span><strong>Work</strong><small>Recent projects</small></span><ArrowUpRight /></Link>
          <Link href="/about"><span><strong>About</strong><small>Who we are</small></span><ArrowUpRight /></Link>
        </section>

        <section className="home-section home-services">
          <div className="home-section-heading">
            <div><span>OUR SERVICES</span><h2>A bit of everything.<br />Done properly.</h2></div>
            <Link href="/services">See all services <ArrowUpRight size={16} /></Link>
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
            <div><span>RECENT PROJECTS</span><h2>Some of our<br />recent work.</h2></div>
            <Link href="/work">More projects <ArrowUpRight size={16} /></Link>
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
          <div><span>THE TEAM</span><h2>Meet the people<br />behind Kairo.</h2></div>
          <p>Get to know the people working across our creative, support and management teams.</p>
          <Link href="/team">See the team <ArrowUpRight size={17} /></Link>
        </section>

        <section className="contact home-contact"><div><h2>Need a hand with a project?</h2><p>Send us a message on Discord.</p></div><Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link></section>
      </SiteFrame>
    </div>
  );
}
