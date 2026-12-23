import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

const services = [
  { title: "Discord design", tag: "COMMUNITIES", body: "Server layouts, visual identity, role and channel organisation, and setup that makes sense for your community." },
  { title: "Roblox design", tag: "GAMES & GROUPS", body: "Branding and visual assets for Roblox groups, games and experiences." },
  { title: "Web design", tag: "WEBSITES", body: "Clean websites and interfaces for projects that need a proper home online." },
];
export default function Services() {
  return <SiteFrame><section className="page-heading"><p className="eyebrow"><span /> WHAT WE DO</p><h1>Our <em>services.</em></h1><p className="page-intro">Design work for communities, games and projects online.</p></section><section className="detail-list">{services.map((s) => <article className="detail-row" key={s.title}><div><h2>{s.title}</h2><p>{s.body}</p></div><span>{s.tag}</span></article>)}</section><section className="route-cta"><div><p className="contact-label">HAVE A PROJECT IN MIND?</p><h2>Let's make it happen.</h2></div><Link href="/contact">Talk to us <ArrowUpRight size={17}/></Link></section></SiteFrame>;
}