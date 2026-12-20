"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check, ChevronDown, CircleDot, Code2, Gamepad2, Layers3, Menu, MessageCircle, Palette, ShieldCheck, Sparkles, X } from "lucide-react";

const services = [
  { n: "01", icon: MessageCircle, title: "Discord design", desc: "Servers with a clear identity. From channel layouts and role systems to the little details that make a community feel put together.", tags: ["Server setup", "Branding", "Community systems"] },
  { n: "02", icon: Gamepad2, title: "Roblox design", desc: "Visual direction and interface design for Roblox experiences, built around the way players actually use them.", tags: ["UI design", "Game assets", "Experience polish"] },
  { n: "03", icon: Palette, title: "Creative work", desc: "A flexible design service for the pieces that bring a project together. Tell us what you have in mind.", tags: ["Graphic design", "Visual identity", "Custom requests"] }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const closeMenu = () => setMenuOpen(false);
  return <main>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="nav-wrap"><nav className="nav shell">
      <a className="brand" href="#top" aria-label="Kairo Designs home"><span className="brand-mark">K<span>D</span></span><span className="brand-name">KAIRO <b>DESIGNS</b></span></a>
      <div className="nav-links"><a href="#services">Services</a><a href="#work">Our work</a><a href="#about">About</a><a href="#faq">FAQ</a></div>
      <a className="nav-cta" href="https://discord.gg/zQgeGj2bwg" target="_blank" rel="noreferrer">Let’s talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </nav>{menuOpen && <div className="mobile-menu"><a onClick={closeMenu} href="#services">Services</a><a onClick={closeMenu} href="#work">Our work</a><a onClick={closeMenu} href="#about">About</a><a onClick={closeMenu} href="#faq">FAQ</a><a href="https://discord.gg/zQgeGj2bwg">Join our Discord <ArrowUpRight size={15}/></a></div>}</header>

    <section className="hero shell" id="top">
      <div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> INDEPENDENT CREATIVE STUDIO <span className="eyebrow-line"/></div>
        <h1>Good ideas.<br/><span>Better</span> design<span className="green-dot">.</span></h1>
        <p className="hero-sub">We make digital spaces feel like they belong to you. Design for Discord communities, Roblox experiences and everything in between.</p>
        <div className="hero-actions"><a className="button-primary" href="https://discord.gg/zQgeGj2bwg" target="_blank" rel="noreferrer">Start a project <ArrowUpRight size={17}/></a><a className="button-quiet" href="#services">Explore what we do <ArrowDown size={16}/></a></div>
        <div className="hero-foot"><span><i/> BUILT AROUND YOUR VISION</span><span>EST. 2026</span></div>
      </div>
      <div className="hero-art" aria-label="Kairo Designs visual identity"><div className="art-grid"/><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div><div className="art-stamp"><span>CREATIVE<br/>STUDIO</span><Asterisk size={22}/></div><div className="monogram"><span>K</span><span>D</span></div><div className="art-bottom"><span>DESIGN WITH INTENT</span><span>KD®</span></div><div className="art-side">KAIRO / VISUAL SYSTEMS / 001</div></div>
    </section>

    <div className="ticker"><div className="ticker-track">{Array.from({length:4}).map((_,i)=><span key={i}>DESIGN THAT CONNECTS <b>✳</b> BUILT TO BE REMEMBERED <b>✳</b> KAIRO DESIGNS <b>✳</b></span>)}</div></div>

    <section className="section shell" id="services"><div className="section-head"><div><div className="eyebrow"><span className="section-index">01</span> WHAT WE DO</div><h2>Made for the<br/><span>places you create.</span></h2></div><p className="section-intro">From the first impression to the smallest detail, we help your project look and feel more like itself.</p></div>
      <div className="service-list">{services.map((s)=><article className="service-row" key={s.n}><div className="service-number">{s.n}</div><div className="service-icon"><s.icon size={23}/></div><div className="service-main"><h3>{s.title}</h3><p>{s.desc}</p><div className="tag-list">{s.tags.map(t=><span key={t}>{t}</span>)}</div></div><a className="round-link" href="https://discord.gg/zQgeGj2bwg" target="_blank" rel="noreferrer" aria-label={`Ask about ${s.title}`}><ArrowUpRight size={20}/></a></article>)}</div>
    </section>

    <section className="work-section" id="work"><div className="shell work-inner"><div className="eyebrow"><span className="section-index">02</span> SELECTED WORK</div><div className="work-heading"><h2>Work speaks.<br/><span>We’ll let it.</span></h2><p>We’re putting our showcase together. Check back soon to see what we’ve been creating.</p></div><div className="work-empty"><div className="empty-mark"><Layers3 size={29}/><span>KD / ARCHIVE</span></div><div><span className="empty-kicker">THE SHOWCASE IS IN PROGRESS</span><h3>Something good<br/>is taking shape.</h3><p>Our latest projects will be featured here.</p></div><span className="empty-count">COMING<br/>SOON <ArrowUpRight size={18}/></span><div className="empty-corner">KAIRO DESIGNS · 2026</div></div></div></section>

    <section className="about-section shell" id="about"><div className="about-visual"><div className="about-logo">K<span>D</span></div><div className="about-caption">INDEPENDENT BY DESIGN <span>✳</span></div></div><div className="about-copy"><div className="eyebrow"><span className="section-index">03</span> A LITTLE ABOUT US</div><h2>Not just another<br/><span>design studio.</span></h2><p>Kairo Designs is a creative studio focused on helping online communities and game projects find their look. We care about the details, the experience and making sure the final result feels right for the people behind it.</p><p>No one-size-fits-all templates. Just thoughtful work shaped around your project.</p><a className="text-link" href="https://discord.gg/zQgeGj2bwg" target="_blank" rel="noreferrer">Get to know us <ArrowUpRight size={16}/></a></div></section>

    <section className="faq-section shell" id="faq"><div className="faq-title"><div className="eyebrow"><span className="section-index">04</span> GOOD TO KNOW</div><h2>Questions?<br/><span>We’ve got you.</span></h2></div><div className="faq-list">{[{q:"How do I get started?",a:"Join our Discord and tell us a little about your project. We’ll help work out what you need and what the next steps look like."},{q:"What do you design?",a:"Our focus is Discord communities, Roblox experiences and supporting creative work. If you have something a little different in mind, ask us."},{q:"Can I see previous work?",a:"We’re preparing the public showcase now. It’ll be updated with real project examples as they’re ready."},{q:"How do I contact the team?",a:"The easiest way is through our Discord server. You can reach the team and discuss your project there."}].map((f,i)=><div className={`faq-item ${faqOpen===i?"is-open":""}`} key={f.q}><button onClick={()=>setFaqOpen(faqOpen===i?null:i)}><span>{f.q}</span><ChevronDown size={18}/></button>{faqOpen===i&&<p>{f.a}</p>}</div>)}</div></section>

    <section className="closing shell"><div className="closing-top"><span className="eyebrow"><span className="live-dot"/> HAVE SOMETHING IN MIND?</span><span className="closing-id">KD / LET’S MAKE IT HAPPEN</span></div><h2>Let’s make<br/><span>it stand out.</span></h2><div className="closing-bottom"><p>Have a project in mind? We’d love to hear about it.</p><a className="button-primary" href="https://discord.gg/zQgeGj2bwg" target="_blank" rel="noreferrer">Join the Discord <ArrowUpRight size={17}/></a></div><div className="closing-watermark">KD</div></section>

    <footer className="footer shell"><a className="brand" href="#top"><span className="brand-mark">K<span>D</span></span><span className="brand-name">KAIRO <b>DESIGNS</b></span></a><span className="footer-note">DESIGNED WITH INTENT. MADE TO STAND OUT.</span><div className="footer-links"><a href="https://discord.gg/zQgeGj2bwg" target="_blank" rel="noreferrer">Discord <ArrowUpRight size={13}/></a><a href="#top">Back to top ↑</a></div><span className="copyright">© 2026 KAIRO DESIGNS</span></footer>
  </main>;
}
