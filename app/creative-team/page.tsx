import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

export default function CreativeTeam() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Creative Team</h1>
        <p className="page-intro">The designers and creatives behind the work at Kairo.</p>
      </section>
      <section className="team-intro">
        <h2>Making ideas into something real.</h2>
        <p>Our creative team focuses on the visual side of each project, from the first concept through to the finished design.</p>
      </section>
      <section className="team-roster">
        <h2>Creative members</h2>
        <p>Creative team profiles will be added here.</p>
      </section>
      <section className="route-cta">
        <div><h2>Have a project in mind?</h2></div>
        <Link href="/contact">Talk to Kairo <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
