"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const TIPHUB_ANNOUNCEMENT_URL = "https://tiphub-prototype-review.vercel.app/companies/triaroute";

export function PortfolioAnnouncement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.classList.add("announcement-motion");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: .2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return <section ref={sectionRef} className="portfolio-announcement" aria-labelledby="portfolio-announcement-title">
    <div className="portfolio-announcement-rail">
      <span>PORTFOLIO ANNOUNCEMENT</span>
      <b>TIPHUB / TRIAROUTE</b>
    </div>
    <div className="portfolio-announcement-copy">
      <p className="eyebrow">A new company-building partnership</p>
      <h2 id="portfolio-announcement-title">TipHub announces a <em>$525K allocation</em> to TriaRoute.</h2>
      <p>TriaRoute is joining the TipHub portfolio as it builds healthcare AI and care-routing infrastructure for overloaded European care systems.</p>
      <div className="portfolio-announcement-actions">
        <Link className="button inverse" href="/news/tiphub-allocation">Read the announcement <ArrowRight size={17}/></Link>
        <a href={TIPHUB_ANNOUNCEMENT_URL} target="_blank" rel="noreferrer">Visit TipHub <ArrowUpRight size={16}/></a>
      </div>
    </div>
    <aside className="portfolio-allocation" aria-label="TipHub-announced allocation">
      <span>TIPHUB-ANNOUNCED ALLOCATION</span>
      <strong>$525K</strong>
      <small>Early stage · Global</small>
      <i aria-hidden="true"/>
    </aside>
  </section>;
}
