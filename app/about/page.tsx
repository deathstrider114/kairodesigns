import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

export default function About() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>About Kairo</h1>
        <p className="page-intro">We make graphics, websites and community designs for people building things online.</p>
      </section>
      <section className="about-page-copy">
        <h2>A small team with a practical approach.</h2>
        <div>
          <p>Kairo is a creative team working across Discord, Roblox and the web. We help creators and communities bring their ideas to life.</p>
          <p>Some projects need graphics. Others need a website, a better Discord setup or a fresh look for a Roblox group. Whatever the job, we focus on the details and keep communication clear.</p>
        </div>
      </section>
      <section className="route-cta">
        <div><h2>Want to work with us?</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17}/></Link>
      </section>
    </SiteFrame>
  );
}
