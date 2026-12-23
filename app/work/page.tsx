import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
export default function Work() {
  return <SiteFrame><section className="page-heading"><p className="eyebrow"><span /> PROJECTS</p><h1>Our <em>work.</em></h1><p className="page-intro">A place for the designs and projects made by Kairo.</p></section><section className="work-empty work-page-empty"><span className="work-mark">KD</span><div><h2>Showcase in progress.</h2><p>We’re putting together the work we can share. Check back soon for updates.</p></div></section><section className="route-cta"><div><p className="contact-label">WANT TO WORK TOGETHER?</p><h2>Start a project.</h2></div><Link href="/contact">Get in touch <ArrowUpRight size={17}/></Link></section></SiteFrame>;
}