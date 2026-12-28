import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
import TeamDirectory from "../components/TeamDirectory";

export default function EmployeeOfTheMonth() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <div className="eom-kicker"><Trophy size={15} /> Staff spotlight</div>
        <h1>Staff spotlight</h1>
        <p className="page-intro">A shout-out to a team member who's been doing great work.</p>
      </section>
      <TeamDirectory view="employee" />
      <section className="route-cta">
        <div><h2>Want to work with us?</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
