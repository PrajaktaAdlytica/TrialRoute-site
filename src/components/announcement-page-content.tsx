"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Globe2, Layers3, WalletCards } from "lucide-react";
import { Footer, Header } from "./site-shell";
import { TIPHUB_ANNOUNCEMENT_URL } from "./portfolio-announcement";

const facts = [
  ["Company", "TriaRoute"],
  ["Sector", "Healthcare AI and care routing"],
  ["TipHub-announced allocation", "$525K"],
  ["Stage", "Early stage"],
  ["Scope", "Global"],
  ["Portfolio", "TipHub"],
];

export function AnnouncementPageContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("announcement-motion");
    const items = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef} className="announcement-page">
    <Header/>
    <main>
      <article className="announcement-article">
        <header className="announcement-hero" data-reveal>
          <div className="announcement-hero-topline">
            <Link href="/company"><ArrowLeft size={15}/> Company</Link>
            <span>TRIAROUTE · PORTFOLIO UPDATE</span>
          </div>
          <div className="announcement-hero-grid">
            <div>
              <p className="eyebrow">PORTFOLIO ANNOUNCEMENT</p>
              <h1>TipHub announces a <em>$525K allocation</em> to TriaRoute.</h1>
            </div>
            <div className="announcement-introduction">
              <span>01 / ANNOUNCEMENT</span>
              <p>TriaRoute is joining the TipHub portfolio following a $525K TipHub-announced allocation. The partnership supports the company’s work across healthcare AI and care routing.</p>
            </div>
          </div>
        </header>

        <section className="announcement-narrative" data-reveal>
          <div className="announcement-route-mark" aria-hidden="true"><i/><i/><i/><b/></div>
          <div>
            <p className="eyebrow">WHY THIS PARTNERSHIP</p>
            <h2>Building durable infrastructure for a clearer route into care.</h2>
          </div>
          <div className="announcement-body-copy">
            <p>We are building TriaRoute to address an important operating problem within healthcare AI and care routing. TipHub’s early-stage, global perspective aligns with our ambition to turn a focused insight into durable infrastructure.</p>
            <p>The relationship extends beyond capital to company-building support across product, market development, talent, and future growth.</p>
          </div>
        </section>

        <section className="announcement-facts" data-reveal aria-labelledby="announcement-facts-title">
          <header><p className="eyebrow">THE ANNOUNCEMENT AT A GLANCE</p><h2 id="announcement-facts-title">The facts, without the financing shorthand.</h2></header>
          <div className="announcement-fact-grid">
            {facts.map(([label, value], index) => <div key={label}><span>0{index + 1}</span><small>{label}</small><strong>{value}</strong></div>)}
          </div>
        </section>

        <section className="announcement-links" data-reveal>
          <div><p className="eyebrow">SOURCE AND COMPANY</p><h2>Continue with the original announcement or explore TriaRoute.</h2></div>
          <div>
            <a href={TIPHUB_ANNOUNCEMENT_URL} target="_blank" rel="noreferrer"><WalletCards/><span><small>Official source</small><strong>Visit TipHub announcement</strong></span><ArrowUpRight/></a>
            <a href="https://www.triaroute.com" target="_blank" rel="noreferrer"><Building2/><span><small>Company website</small><strong>Visit TriaRoute</strong></span><ArrowUpRight/></a>
          </div>
        </section>

        <aside className="announcement-disclosure" data-reveal>
          <Globe2/><div><span>DISCLOSURE</span><p>The allocation displayed is information supplied and announced by TipHub. It does not independently represent the company’s total financing and may be updated if an official company disclosure differs.</p></div><Layers3/>
        </aside>

        <section className="announcement-next" data-reveal>
          <p className="eyebrow">THE WORK CONTINUES</p>
          <h2>Build a clearer path from patient signal to reviewed next step.</h2>
          <Link className="button inverse" href="/demo">Explore TriaRoute <ArrowRight size={18}/></Link>
        </section>
      </article>
    </main>
    <Footer/>
  </div>;
}
