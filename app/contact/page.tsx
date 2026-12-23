import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
const invite = "https://discord.gg/zQgeGj2bwg";
export default function Contact() {
  return <SiteFrame><section className="page-heading"><p className="eyebrow"><span /> CONTACT</p><h1>Let's <em>talk.</em></h1><p className="page-intro">Have a project, need a design or want to ask a question? Find us on Discord.</p></section><a className="contact-card" href={invite} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle size={24}/></span><span><strong>Join the Kairo Discord</strong><small>Message the team and tell us what you have in mind.</small></span><ArrowUpRight size={22}/></a></SiteFrame>;
}