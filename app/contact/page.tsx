import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

const invite = "https://discord.gg/zQgeGj2bwg";

export default function Contact() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Contact</h1>
        <p className="page-intro">Got a question or want to start a project? Join our Discord and send the team a message.</p>
      </section>
      <a className="contact-card" href={invite} target="_blank" rel="noreferrer">
        <span className="contact-icon"><MessageCircle size={22}/></span>
        <span><strong>Join us on Discord</strong><small>Drop into the server and tell us what you need.</small></span>
        <ArrowUpRight size={20}/>
      </a>
    </SiteFrame>
  );
}
