import Link from "next/link";
import { ArrowUpRight, MessageCircle, Gamepad2, Globe2 } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

const services = [
  {
    title: "Discord",
    description: "Build a community that feels considered from the moment someone joins.",
    details: ["Server structure and channel layouts", "Roles, permissions and organisation", "Visual identity and server assets", "Community-focused design"],
    icon: MessageCircle,
  },
  {
    title: "Roblox",
    description: "Give games, groups and experiences a visual identity people recognise.",
    details: ["Game and group graphics", "Visual direction and branding", "Creative assets for experiences"],
    icon: Gamepad2,
  },
  {
    title: "Web",
    description: "Websites and interfaces that make a project feel complete and easy to use.",
    details: ["Website design and development", "Landing pages and project sites", "Interface design and refinement"],
    icon: Globe2,
  },
];

export default function Services() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>What we do</h1>
        <p className="page-intro">Creative work across Discord, Roblox and the web. Each project starts with what it needs, not a preset template.</p>
      </section>
      <section className="services-showcase">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article className="service-showcase-card" key={service.title}>
              <div className="service-showcase-top">
                <span className="service-showcase-icon"><Icon size={22} strokeWidth={1.7} /></span>
                <span className="service-showcase-label">KAIRO / {service.title.toUpperCase()}</span>
              </div>
              <h2>{service.title}</h2>
              <p className="service-showcase-description">{service.description}</p>
              <ul>{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <Link href="/contact">Talk to us <ArrowUpRight size={16} /></Link>
            </article>
          );
        })}
      </section>
      <section className="route-cta">
        <div><h2>Have a project in mind?</h2></div>
        <Link href="/contact">Talk to us <ArrowUpRight size={17}/></Link>
      </section>
    </SiteFrame>
  );
}
