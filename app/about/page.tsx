import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

export default function About() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>About Kairo</h1>
        <p className="page-intro">A creative studio working across online communities, games and the web.</p>
      </section>
      <section className="about-page-copy">
        <h2>We like work that's thought through.</h2>
        <div>
          <p>Kairo Designs works with community owners, creators and project teams to shape how their projects look and feel.</p>
          <p>That can mean organising a Discord server, creating visuals for a Roblox project or building a website. The approach changes with the brief; the aim is always to make something clear, useful and well made.</p>
        </div>
      </section>
      <section className="route-cta">
        <div><h2>Have a question?</h2></div>
        <Link href="/contact">Contact Kairo <ArrowUpRight size={17}/></Link>
      </section>
    </SiteFrame>
  );
}
