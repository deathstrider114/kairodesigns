import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

export default function Team() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Our Team</h1>
        <p className="page-intro">The people behind Kairo Designs.</p>
      </section>
      <section className="team-intro">
        <h2>Good work comes from good people.</h2>
        <p>Kairo is built around a team of people who care about the details, work well together and take each project seriously.</p>
      </section>
      <section className="team-roster">
        <h2>Team members</h2>
        <p>Team profiles will be added here.</p>
      </section>
      <section className="route-cta">
        <div><h2>Want to work with us?</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
