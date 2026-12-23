import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

const services = [
  { title: "Discord", body: "Server layouts, channel and role structure, visual identity, and the details that make a community easier to use." },
  { title: "Roblox", body: "Visual identity and assets for games, groups and experiences." },
  { title: "Web", body: "Websites and interfaces designed around the project, its audience and what it needs to do." },
];

export default function Services() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>What we do</h1>
        <p className="page-intro">Three areas, one focus: making things work and look right.</p>
      </section>
      <section className="detail-list">
        {services.map((service, index) => (
          <article className="detail-row" key={service.title}>
            <div className="service-number">0{index + 1}</div>
            <div><h2>{service.title}</h2><p>{service.body}</p></div>
          </article>
        ))}
      </section>
      <section className="route-cta">
        <div><h2>Need a hand with a project?</h2></div>
        <Link href="/contact">Talk to us <ArrowUpRight size={17}/></Link>
      </section>
    </SiteFrame>
  );
}
