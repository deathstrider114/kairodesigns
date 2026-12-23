import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

export default function Work() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Work</h1>
        <p className="page-intro">A selection of projects and work from Kairo.</p>
      </section>
      <section className="work-empty work-page-empty">
        <div>
          <h2>We're getting the showcase ready.</h2>
          <p>We'd rather show finished work than fill this page with placeholders. Check back as projects are added.</p>
        </div>
      </section>
      <section className="route-cta">
        <div><h2>Have something in mind?</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17}/></Link>
      </section>
    </SiteFrame>
  );
}
