import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
import TeamDirectory from "../components/TeamDirectory";

export default function EmployeeOfTheMonth() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <div className="eom-kicker"><Trophy size={15} /> Team recognition</div>
        <h1>Employee of the Month</h1>
        <p className="page-intro">A thank-you to someone who's put in the extra effort.</p>
      </section>
      <TeamDirectory view="employee" />
      <section className="route-cta">
        <div><h2>Be part of the team.</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
