"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const productLinks = [
  ["Intake", "/product/intake", "Capture structured patient context"],
  ["Route", "/product/route", "Map demand to a care pathway"],
  ["Summary", "/product/summary", "Prepare a clinical handoff"],
  ["Platform overview", "/platform", "Connect, govern and monitor"],
];
const solutionLinks = [
  ["Clinics", "/solutions/clinics"], ["Hospital OPDs", "/solutions/hospital-opds"],
  ["Insurers", "/solutions/insurers"], ["Telemedicine", "/solutions/telemedicine"],
];

export function Header({ variant = "default" }: { variant?: "default" | "entry" }) {
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && (setMobile(false), setOpen(null));
    window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close);
  }, []);

  return <header className={`site-header ${variant === "entry" ? "site-header-entry" : ""}`} onClick={(event) => { if ((event.target as HTMLElement).closest("a")) { setMobile(false); setOpen(null); } }}>
    <div className="nav-wrap">
      <Link href="/" className="brand" aria-label="TriaRoute home"><Image src="/brand/logo.svg" width={150} height={40} alt="TriaRoute" priority /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-menu"><button aria-expanded={open === "product"} onClick={() => setOpen(open === "product" ? null : "product")}>Product <ChevronDown size={15}/></button>
          {open === "product" && <div className="dropdown product-dropdown">{productLinks.map(([name, href, desc]) => <Link key={href} href={href}><span>{name}</span><small>{desc}</small></Link>)}</div>}
        </div>
        <div className="nav-menu"><button aria-expanded={open === "solutions"} onClick={() => setOpen(open === "solutions" ? null : "solutions")}>Solutions <ChevronDown size={15}/></button>
          {open === "solutions" && <div className="dropdown">{solutionLinks.map(([name, href]) => <Link key={href} href={href}>{name}<ArrowRight size={15}/></Link>)}</div>}
        </div>
        <Link href="/platform">Platform</Link><Link href="/pricing">Pricing</Link><Link href="/company">Company</Link><Link href="/news/tiphub-allocation">Announcement</Link><Link href="/contact">Contact</Link>
      </nav>
      <div className="nav-actions"><Link className="signin" href="/sign-in">Sign in</Link><Link className="button primary small" href="/demo">Request demo <ArrowRight size={17}/></Link></div>
      <button className="mobile-toggle" onClick={() => setMobile(!mobile)} aria-label={mobile ? "Close menu" : "Open menu"}>{mobile ? <X/> : <Menu/>}</button>
    </div>
    {mobile && <div className="mobile-sheet"><div className="mobile-links"><span>Product</span>{productLinks.map(([n,h])=><Link href={h} key={h}>{n}</Link>)}<span>Solutions</span>{solutionLinks.map(([n,h])=><Link href={h} key={h}>{n}</Link>)}<Link href="/platform">Platform</Link><Link href="/pricing">Pricing</Link><Link href="/company">Company</Link><Link href="/news/tiphub-allocation">Announcement</Link><Link href="/contact">Contact</Link><Link href="/sign-in">Sign in</Link></div><Link className="button primary" href="/demo">Request demo <ArrowRight size={18}/></Link></div>}
  </header>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-top"><div className="footer-brand"><Image src="/brand/logo-reverse.svg" width={180} height={48} alt="TriaRoute"/><p>AI triage, routing and care navigation for global healthcare systems.</p><small>Fictional demonstration company</small></div>
    <FooterColumn title="Product" links={[["Intake","/product/intake"],["Route","/product/route"],["Summary","/product/summary"],["Platform","/platform"]]}/>
    <FooterColumn title="Solutions" links={solutionLinks.map(([n,h])=>[n,h])}/>
    <FooterColumn title="Company" links={[["About","/company"],["TipHub announcement","/news/tiphub-allocation"],["Governance","/governance"],["Pricing","/pricing"],["Contact","/contact"]]}/>
    <FooterColumn title="Legal" links={[["Privacy","/privacy"],["Security","/security"],["Accessibility","/accessibility"],["Terms","/terms"]]}/>
  </div><div className="footer-bottom"><span>© 2026 TriaRoute. Demonstration website.</span><span>Goodville, PA · Pennsylvania · 17528 · 7174458292 · hello@triaroute.com</span></div></footer>;
}
function FooterColumn({title,links}:{title:string;links:string[][]}) { return <div className="footer-col"><strong>{title}</strong>{links.map(([n,h])=><Link key={h} href={h}>{n}</Link>)}</div> }
