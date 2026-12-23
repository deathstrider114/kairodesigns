import Link from "next/link";
import { ArrowUpRight, Trophy, Sparkles } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";
import TeamDirectory from "../components/TeamDirectory";

export default function EmployeeOfTheMonth() {
  return (
    <SiteFrame>
      <section className="page-heading eom-page-heading">
        <div className="eom-kicker"><Trophy size={15} /> A KAIRO TEAM AWARD</div>
        <h1>Employee of the Month</h1>
        <p className="page-intro">A little recognition for someone who’s made a big difference.</p>
      </section>
      <section className="eom-intro">
        <div className="eom-intro-icon"><Sparkles size={22} /></div>
        <div>
          <h2>Good work deserves a moment.</h2>
          <p>Every month, we celebrate a team member who has gone above and beyond. This is their moment in the spotlight.</p>
        </div>
      </section>
      <TeamDirectory view="employee" />
      <section className="route-cta">
        <div><h2>Be part of the team.</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17} /></Link>
      </section>
    </SiteFrame>
  );
}
