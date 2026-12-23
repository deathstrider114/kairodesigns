import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
export default function About() {
  return <SiteFrame><section className="page-heading"><p className="eyebrow"><span /> ABOUT THE STUDIO</p><h1>Meet <em>Kairo.</em></h1><p className="page-intro">A design studio working across Discord, Roblox and the web.</p></section><section className="about-page-copy"><h2>Good work should feel <em>right.</em></h2><div><p>Kairo Designs works with communities, creators and project owners to give their ideas a clear visual identity.</p><p>From Discord server layouts to Roblox branding and websites, the focus is on thoughtful design, useful details and work that fits the project.</p></div></section><section className="route-cta"><div><p className="contact-label">HAVE A QUESTION?</p><h2>Say hello.</h2></div><Link href="/contact">Contact Kairo <ArrowUpRight size={17}/></Link></section></SiteFrame>;
}