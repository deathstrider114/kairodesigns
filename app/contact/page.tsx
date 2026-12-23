import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

const invite = "https://discord.gg/zQgeGj2bwg";

export default function Contact() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Contact</h1>
        <p className="page-intro">The easiest way to reach us is through our Discord server. Tell us what you're working on and what you need.</p>
      </section>
      <a className="contact-card" href={invite} target="_blank" rel="noreferrer">
        <span className="contact-icon"><MessageCircle size={22}/></span>
        <span><strong>Kairo Designs on Discord</strong><small>Join the server and send us a message.</small></span>
        <ArrowUpRight size={20}/>
      </a>
    </SiteFrame>
  );
}
