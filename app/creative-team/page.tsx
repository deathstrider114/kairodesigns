import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
import TeamDirectory from "../components/TeamDirectory";

export default function CreativeTeam() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Design team</h1>
        <p className="page-intro">Meet the designers who work on our graphics and visual projects.</p>
      </section>
      <TeamDirectory view="creative" />
      <section className="route-cta">
        <div><h2>Need something designed?</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
