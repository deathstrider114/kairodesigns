import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
import TeamDirectory from "../components/TeamDirectory";

export default function CreativeTeam() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Creative team</h1>
        <p className="page-intro">The people behind Kairo's visual work.</p>
      </section>
      <TeamDirectory view="creative" />
      <section className="route-cta">
        <div><h2>Have a project in mind?</h2></div>
        <Link href="/contact">Talk to Kairo <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
