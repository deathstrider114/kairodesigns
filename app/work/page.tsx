import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

const projects = [
  {
    title: "PDP Infraction",
    category: "Graphic design",
    image: "https://i.postimg.cc/htq03K7Y/pdpinfraction.png",
    alt: "PDP Infraction graphic",
  },
  {
    title: "Seshy V2",
    category: "Brand graphics",
    image: "https://i.postimg.cc/wTNVV13V/seshyv2.png",
    alt: "Seshy V2 graphic",
  },
  {
    title: "Seshy Support",
    category: "Community graphics",
    image: "https://i.postimg.cc/hvd9pY4B/seshysupport.png",
    alt: "Seshy Support graphic",
  },
];

export default function Work() {
  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Work</h1>
        <p className="page-intro">A selection of graphics and creative work from Kairo.</p>
      </section>

      <section className="work-gallery" aria-label="Selected projects">
        {projects.map((project, index) => (
          <article className="work-project" key={project.title}>
            <div className="work-project-image">
              <img src={project.image} alt={project.alt} loading={index === 0 ? "eager" : "lazy"} />
            </div>
            <div className="work-project-meta">
              <div>
                <h2>{project.title}</h2>
                <p>{project.category}</p>
              </div>
              <span className="work-project-index">0{index + 1}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="route-cta">
        <div><h2>Have something in mind?</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17}/></Link>
      </section>
    </SiteFrame>
  );
}
