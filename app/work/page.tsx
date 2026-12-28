"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { SiteFrame } from "../components/SiteShell";

const projects = [
  {
    title: "PDP Infraction",
    category: "Graphics",
    image: "https://i.postimg.cc/htq03K7Y/pdpinfraction.png",
    alt: "PDP Infraction design",
  },
  {
    title: "Seshy V2",
    category: "Brand graphics",
    image: "https://i.postimg.cc/wTNVV13V/seshyv2.png",
    alt: "Seshy V2 design",
  },
  {
    title: "Seshy Support",
    category: "Discord graphics",
    image: "https://i.postimg.cc/hvd9pY4B/seshysupport.png",
    alt: "Seshy Support design",
  },
];

export default function Work() {
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <SiteFrame>
      <section className="page-heading">
        <h1>Work</h1>
        <p className="page-intro">A few projects we've worked on. Select one to see it in more detail.</p>
      </section>

      <section className="work-gallery" aria-label="Selected designs">
        {projects.map((project) => (
          <button
            className="work-project"
            key={project.title}
            type="button"
            onClick={() => setSelected(project)}
            aria-label={`View ${project.title} design`}
          >
            <span className="work-project-image">
              <img src={project.image} alt={project.alt} loading="lazy" />
              <span className="work-view-hint">View design <ArrowUpRight size={16} /></span>
            </span>
            <span className="work-project-meta">
              <span>
                <strong>{project.title}</strong>
                <small>{project.category}</small>
              </span>
              <ArrowUpRight className="work-card-arrow" size={18} />
            </span>
          </button>
        ))}
      </section>

      {selected && (
        <div className="work-lightbox" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}>
          <div className="work-lightbox-panel" role="dialog" aria-modal="true" aria-label={selected.title}>
            <div className="work-lightbox-top">
              <div>
                <strong>{selected.title}</strong>
                <span>{selected.category}</span>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close design preview">
                <X size={20} />
              </button>
            </div>
            <div className="work-lightbox-image">
              <img src={selected.image} alt={selected.alt} />
            </div>
          </div>
        </div>
      )}

      <section className="route-cta">
        <div><h2>Have a project for us?</h2></div>
        <Link href="/contact">Get in touch <ArrowUpRight size={17}/></Link>
      </section>
    </SiteFrame>
  );
}
