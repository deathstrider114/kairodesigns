import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
import TeamDirectory from "../components/TeamDirectory";

export default function EmployeeOfTheMonth() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Employee of the Month</h1>
        <p className="page-intro">Recognising the people who make a difference at Kairo.</p>
      </section>
      <section className="team-intro">
        <h2>Good work deserves recognition.</h2>
        <p>This page updates automatically when the Employee of the Month role is assigned in the Kairo Discord server.</p>
      </section>
      <TeamDirectory view="employee" />
      <section className="route-cta">
        <div><h2>Be part of the team.</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
