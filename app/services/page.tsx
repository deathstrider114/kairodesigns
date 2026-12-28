import Link from "next/link";
import { ArrowUpRight, MessageCircle, Gamepad2, Globe2 } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

const services = [
  {
    title: "Discord",
    description: "Set up a Discord server that's organised, easy to use and looks the part.",
    details: ["Server setup and channel layouts", "Roles and permissions", "Server graphics and visual assets", "Community setup and organisation"],
    icon: MessageCircle,
  },
  {
    title: "Roblox",
    description: "Graphics and visual assets for Roblox games, groups and communities.",
    details: ["Game and group graphics", "Group and game branding", "Graphics for Roblox experiences"],
    icon: Gamepad2,
  },
  {
    title: "Web",
    description: "Websites that look good, work properly and are easy to navigate.",
    details: ["Website design and development", "Landing pages and full websites", "Website updates and improvements"],
    icon: Globe2,
  },
];

export default function Services() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>What we do</h1>
        <p className="page-intro">We work on Discord, Roblox and website projects. Tell us what you're making and we'll work out what it needs.</p>
      </section>
      <section className="services-showcase">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article className="service-showcase-card" key={service.title}>
              <div className="service-showcase-top">
                <span className="service-showcase-icon"><Icon size={22} strokeWidth={1.7} /></span>
                <span className="service-showcase-label">{service.title}</span>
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
        <div><h2>Got a project for us?</h2></div>
        <Link href="/contact">Talk to us <ArrowUpRight size={17}/></Link>
      </section>
    </SiteFrame>
  );
}
