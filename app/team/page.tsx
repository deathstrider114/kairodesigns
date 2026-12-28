import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
import TeamDirectory from "../components/TeamDirectory";

export default function Team() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Our team</h1>
        <p className="page-intro">Meet the people working behind the scenes at Kairo.</p>
      </section>
      <TeamDirectory view="team" />
      <section className="route-cta">
        <div><h2>Want to join the team?</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
