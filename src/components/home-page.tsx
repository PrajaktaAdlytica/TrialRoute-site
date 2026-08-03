"use client";

import Image from "next/image";
import Link from "next/link";
import { forwardRef, useEffect, useRef, useState, type PointerEvent } from "react";
import {
  Activity, ArrowDown, ArrowRight, Building2, Check, ChevronDown,
  CircleUserRound, FileCheck2, HeartPulse, Hospital,
  MapPin, MessageSquareText, Phone, Stethoscope, Video,
} from "lucide-react";
import { Footer, Header } from "./site-shell";
import { EntryLandscape3D } from "./entry-landscape-3d";
import { VideoEntryHero } from "./video-entry-hero";
import { PortfolioAnnouncement } from "./portfolio-announcement";

const products = [
  { number: "01", name: "Intake", color: "mint", title: "Capture what matters.", copy: "Adaptive questions turn fragmented patient language into structured, reviewable context.", href: "/product/intake" },
  { number: "02", name: "Route", color: "blue", title: "Choose the right next step.", copy: "Local pathways, urgency, eligibility and capacity come together in one explainable route.", href: "/product/route" },
  { number: "03", name: "Summary", color: "lilac", title: "Prepare a clear handoff.", copy: "Source-linked context and route rationale become a concise record ready for human review.", href: "/product/summary" },
];

const faqs = [
  ["Does TriaRoute replace clinicians?", "No. TriaRoute structures context and proposes next steps inside configured pathways. Clinical teams retain review, approval and override authority."],
  ["How does human oversight work?", "Organisations define review gates, roles, escalation conditions and the evidence required for an override. Every action remains attached to the decision trace."],
  ["Can it integrate with EHR and HIS systems?", "The platform supports phased integration through FHIR resources, REST APIs, webhooks and configurable exports."],
  ["How does routing adapt to local pathways?", "Pathway owners configure eligibility, urgency, location and operational rules. Version history and scenario testing support controlled change."],
  ["What data is stored and for how long?", "Retention is configured by the deploying organisation. Production terms and data-processing details are agreed during implementation."],
  ["What does implementation involve?", "A typical engagement maps one workflow, configures controls, validates outputs with clinical owners and measures the pilot before expansion."],
];

export function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  const entry = useRef<HTMLElement>(null);
  const videoEntry = useRef<HTMLElement>(null);
  const [entryActive, setEntryActive] = useState(true);
  const [videoEntryActive, setVideoEntryActive] = useState(true);
  useEffect(() => {
    const node = entry.current;
    if (!node) return;
    const observer = new IntersectionObserver(([item]) => setEntryActive(item.isIntersecting), { threshold: .08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const node = videoEntry.current;
    if (!node) return;
    const observer = new IntersectionObserver(([item]) => setVideoEntryActive(item.isIntersecting), { threshold: .08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dispose = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]).then(([g, s, l]) => {
      const gsap = g.default; const ScrollTrigger = s.ScrollTrigger; const Lenis = l.default;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.075, smoothWheel: true });
      let rafId = 0; const raf = (time: number) => { lenis.raf(time); rafId = requestAnimationFrame(raf); }; rafId = requestAnimationFrame(raf);
      const ctx = gsap.context(() => {
        const entryStory = gsap.timeline({ scrollTrigger: { trigger: ".entry-gate", start: "top top", end: "bottom bottom", scrub: 1 } });
        entryStory.to(".entry-intro", { y: -35, opacity: 0, duration: .65 }, .55)
          .to(".entry-signal-node", { opacity: 1, y: 0, stagger: .1, duration: .5 }, .75)
          .fromTo(".entry-chapter[data-entry-stage='1']", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .55 }, .85)
          .to(".entry-route-path", { strokeDashoffset: 0, stagger: .1, duration: 1.4 }, 1)
          .to(".entry-chapter[data-entry-stage='1']", { y: -24, opacity: 0, duration: .4 }, 2.05)
          .fromTo(".entry-chapter[data-entry-stage='2']", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .55 }, 2.25)
          .to(".entry-signal-node", { x: (_, el) => Number((el as HTMLElement).dataset.x || 0), y: (_, el) => Number((el as HTMLElement).dataset.y || 0), scale: .76, opacity: .2, stagger: .08, duration: 1.1 }, 2.3)
          .to(".entry-chapter[data-entry-stage='2']", { y: -24, opacity: 0, duration: .4 }, 3.45)
          .fromTo(".entry-chapter[data-entry-stage='3']", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .55 }, 3.65)
          .fromTo(".entry-review", { scale: .8, opacity: 0, rotate: 2 }, { scale: 1, opacity: 1, rotate: 0, duration: .65 }, 3.85)
          .to(".entry-progress-fill", { scaleX: 1, duration: 4.6 }, 0)
          .to(".entry-aperture", { scaleY: 1, duration: .8 }, 4.3);
        gsap.to(".entry-landscape", { scale: 1.1, yPercent: -2.5, scrollTrigger: { trigger: ".entry-gate", start: "top top", end: "bottom bottom", scrub: 1 } });
        gsap.to(".entry-foreground", { scale: 1.18, yPercent: -7, scrollTrigger: { trigger: ".entry-gate", start: "top top", end: "bottom bottom", scrub: 1 } });
        const hero = gsap.timeline({ scrollTrigger: { trigger: ".story-hero", start: "top top", end: "bottom bottom", scrub: 1 } });
        hero.fromTo(".hero-signal", { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 1 })
          .to(".hero-stage-copy[data-stage='intake']", { opacity: 1, y: 0, duration: .5 }, "<")
          .to(".hero-ribbon.intake", { scaleX: 1, duration: 1 }, ">")
          .to(".hero-stage-copy[data-stage='intake']", { opacity: .28, duration: .35 })
          .to(".hero-stage-copy[data-stage='route']", { opacity: 1, y: 0, duration: .5 }, "<")
          .to(".hero-route-dot", { left: "64%", duration: 1.2 }, "<")
          .to(".hero-stage-copy[data-stage='route']", { opacity: .28, duration: .35 })
          .to(".hero-stage-copy[data-stage='summary']", { opacity: 1, y: 0, duration: .5 }, "<")
          .fromTo(".hero-handoff", { y: 40, opacity: 0, rotate: 3 }, { y: 0, opacity: 1, rotate: -1, duration: 1 })
          .to(".hero-progress-fill", { scaleX: 1, duration: 4 }, 0);
        const intake = gsap.timeline({ scrollTrigger: { trigger: ".signal-intake-story", start: "top top", end: "bottom bottom", scrub: 1 } });
        intake.fromTo(".intake-source", { opacity: 0, scale: .82 }, { opacity: 1, scale: 1, stagger: .12, duration: .7 })
          .to(".intake-source", { x: (_, el) => Number((el as HTMLElement).dataset.x || 0), y: (_, el) => Number((el as HTMLElement).dataset.y || 0), opacity: .35, scale: .78, stagger: .08, duration: 1.2 })
          .fromTo(".request-window", { y: 45, opacity: .45 }, { y: 0, opacity: 1, duration: .8 }, "<.2")
          .fromTo(".request-field", { y: 16, opacity: .25 }, { y: 0, opacity: 1, stagger: .14, duration: .7 })
          .to(".intake-source", { opacity: 0, scale: .68, duration: .55 }, "<.25")
          .to(".request-progress i", { scaleX: 1, duration: 1 }, "<")
          .fromTo(".request-ready", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .65 });
        gsap.to(".current-image", { yPercent: -8, scrollTrigger: { trigger: ".care-current", start: "top bottom", end: "bottom top", scrub: 1 } });
        const product = gsap.timeline({ scrollTrigger: { trigger: ".home-product-story", start: "top top", end: "bottom bottom", scrub: 1 } });
        product.to(".product-progress-fill", { scaleX: 1, duration: 6 }, 0)
          .to(".composer-intake", { opacity: 0, y: -24, duration: .45 }, 1.35)
          .to(".product-step[data-product-step='0']", { opacity: .3, duration: .3 }, 1.35)
          .fromTo(".composer-route", { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: .55 }, 1.65)
          .to(".product-step[data-product-step='1']", { opacity: 1, duration: .3 }, 1.65)
          .fromTo(".route-trace", { strokeDashoffset: 420 }, { strokeDashoffset: 0, duration: 1.1 }, 1.75)
          .to(".composer-route", { opacity: 0, y: -24, duration: .45 }, 3.7)
          .to(".product-step[data-product-step='1']", { opacity: .3, duration: .3 }, 3.7)
          .fromTo(".composer-summary", { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: .55 }, 4)
          .to(".product-step[data-product-step='2']", { opacity: 1, duration: .3 }, 4)
          .fromTo(".summary-reveal", { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: .12, duration: .55 }, 4.2);
        gsap.from(".world", { y: 90, opacity: 0, stagger: .12, scrollTrigger: { trigger: ".care-worlds", start: "top 70%", end: "top 25%", scrub: 1 } });
        gsap.from(".workspace-shell", { y: 80, scale: .96, opacity: 0, scrollTrigger: { trigger: ".product-reality", start: "top 75%", end: "top 25%", scrub: 1 } });
        gsap.to(".garden-image", { scale: 1.07, scrollTrigger: { trigger: ".governance-scene", start: "top bottom", end: "bottom top", scrub: 1 } });
      }, root);
      dispose = () => { ctx.revert(); cancelAnimationFrame(rafId); lenis.destroy(); };
    });
    return () => dispose();
  }, []);

  return <div ref={root} className="home-page"><Header variant={entryActive || videoEntryActive ? "entry" : "default"}/><main>
    <VideoEntryHero sectionRef={videoEntry}/>
    <EntryGate ref={entry}/>
    <section id="care-story" className="story-hero">
      <div className="hero-sticky">
        <Image className="hero-theatre-image" src="/images/hero-care-theatre.png" alt="Pastel clinical pathways represented as a tactile care theatre" fill priority sizes="100vw"/>
        <div className="hero-wash"/>
        <div className="home-hero-copy"><p className="eyebrow">AI triage · routing · care navigation</p><h2 className="home-story-title">The care pathway opens as demand arrives.</h2><p>TriaRoute helps European care teams turn overloaded intake into clear, reviewable next steps without losing the human judgement each patient deserves.</p><div className="hero-actions"><Link className="button primary" href="/demo">Request demo <ArrowRight size={18}/></Link><a className="button secondary" href="#patient-signal">Follow a patient signal <ArrowDown size={18}/></a></div><small>Designed for human review, auditability and EU healthcare workflows.</small></div>
        <div className="hero-signal"><HeartPulse/><span>Patient signal</span><b>09:42</b></div>
        <div className="hero-ribbon intake"/><div className="hero-route-dot"/>
        <div className="hero-handoff"><small>REVIEWABLE HANDOFF</small><strong>Same-day clinic review</strong><span><Check size={14}/> Human review required</span></div>
        <div className="hero-stage-list">{products.map(p=><div key={p.name} className={`hero-stage-copy ${p.color}`} data-stage={p.name.toLowerCase()}><span>{p.number}</span><strong>{p.name}</strong></div>)}</div>
        <div className="hero-scroll-line"><span>SCROLL TO FOLLOW THE SIGNAL</span><i><b className="hero-progress-fill"/></i></div>
      </div>
    </section>

    <section id="patient-signal" className="signal-intake-story"><div className="signal-intake-sticky"><div className="intake-story-copy"><p className="eyebrow">01 · TriaRoute Intake</p><h2>Fragments become a care request teams can act on.</h2><p>Instead of asking staff to reconstruct the story, TriaRoute brings each source into a structured intake while preserving where every detail came from.</p><div className="source-ledger"><span><b>01</b> Patient form <small>symptoms + timing</small></span><span><b>02</b> Call centre <small>context + access</small></span><span><b>03</b> Partner feed <small>eligibility + referral</small></span></div><div className="scroll-count"><span>SIGNAL</span><i/><span>STRUCTURE</span></div></div>
      <div className="intake-stage-v2">
        <div className="intake-source source-portal" data-x="132" data-y="122"><MessageSquareText/><span>Patient portal</span><small>“Pain since Monday...”</small></div>
        <div className="intake-source source-phone" data-x="145" data-y="-6"><Phone/><span>Call centre</span><small>Fever reported</small></div>
        <div className="intake-source source-referral" data-x="-142" data-y="118"><FileCheck2/><span>Referral</span><small>PDF · 3 pages</small></div>
        <div className="intake-source source-cover" data-x="-125" data-y="-8"><Building2/><span>Coverage</span><small>Eligible pathway</small></div>
        <div className="request-window"><header><div><span>New care request</span><small>Case TR-2841 · 09:42</small></div><b>IN PROGRESS</b></header><div className="request-progress"><span>Context completeness</span><strong>82%</strong><em><i/></em></div><div className="request-form"><label className="request-field wide"><span>Primary concern</span><strong>Lower abdominal pain</strong><small>Patient supplied · portal</small></label><label className="request-field"><span>Onset</span><strong>3 days ago</strong></label><label className="request-field"><span>Change today</span><strong>Worsening</strong></label><label className="request-field wide risk"><span>Risk signals</span><div><b>Fever reported</b><b>Persistent pain</b><b>Urgent review</b></div></label><label className="request-field consent"><Check/><span><strong>Consent recorded</strong><small>Captured at 09:41 via patient portal</small></span></label></div><footer className="request-ready"><span><Activity/> Ready for routing review</span><button>Structure intake <ArrowRight/></button></footer></div>
      </div></div></section>

    <section className="care-current"><Image className="current-image" src="/images/care-current.png" alt="Watercolour care currents becoming clear pathways" fill sizes="100vw"/><div className="current-panel"><p className="eyebrow">Demand is rising faster than clarity</p><h2>Complexity does not arrive in neat rows.</h2><p>Clinical need, access rules, service capacity and patient circumstance move at once. TriaRoute makes the current visible, then brings it toward a governed next step.</p><div className="current-legend"><span><i/> Patient context</span><span><i/> Pathway fit</span><span><i/> Operational capacity</span></div></div><div className="current-caption">FROM SIGNAL NOISE TO A REVIEWABLE ROUTE</div></section>

    <section className="home-product-story"><div className="home-product-sticky"><div className="product-story-copy"><p className="eyebrow">One connected product system</p><h2>The decision evolves. Its context stays intact.</h2><p>Follow case TR-2841 as intake becomes a governed route and then a concise handoff for human review.</p><div className="product-steps">{products.map((p,i)=><Link href={p.href} key={p.name} className="product-step" data-product-step={i}><span>{p.number}</span><div><strong>{p.name}</strong><small>{p.title}</small></div><ArrowRight/></Link>)}</div><div className="product-progress"><i className="product-progress-fill"/></div></div><DecisionComposer/></div></section>

    <section className="care-worlds"><header><p className="eyebrow">Built for the front door</p><h2>One platform. Four operating realities.</h2><p>Shared governance, distinct workflows. Each setting gets a visual and operational world shaped around the pressure its teams actually carry.</p></header><div className="world-grid"><World icon={Stethoscope} label="Clinics" title="Waiting-room pulse" detail="Structure demand before it reaches the clinician." metric="18" unit="requests waiting" color="mint" href="/solutions/clinics"/><World icon={Hospital} label="Hospital OPDs" title="Referral control tower" detail="Direct referrals with clearer urgency and context." metric="07" unit="routes to review" color="blue" href="/solutions/hospital-opds"/><World icon={MapPin} label="Insurers" title="Coverage compass" detail="Guide members toward appropriate covered care." metric="92%" unit="pathway match" color="lemon" href="/solutions/insurers"/><World icon={Video} label="Telemedicine" title="Continuity relay" detail="Match cases to the right virtual or physical pathway." metric="04m" unit="to structured handoff" color="lilac" href="/solutions/telemedicine"/></div></section>

    <section className="product-reality"><div className="reality-heading"><div><p className="eyebrow">The product in practice</p><h2>Clinical judgement stays in the loop.</h2></div><p>TriaRoute organises the decision, shows its reasoning and makes escalation visible. Staff remain accountable for the action.</p></div><RoutingWorkspace/></section>

    <section className="governance-scene"><Image className="garden-image" src="/images/signal-garden.png" alt="Branching signal garden illustrating governed pathways" fill sizes="100vw"/><div className="governance-panel"><p className="eyebrow">Governance grows with the system</p><h2>A visible route is a governable route.</h2><p>Every recommendation is designed to be reviewable, traceable and bounded by the policies of the organisation using it.</p><ul><li><i className="mint"/><strong>Human review</strong><span>Approval and escalation remain explicit.</span></li><li><i className="blue"/><strong>Policy controls</strong><span>Routing logic reflects local pathways.</span></li><li><i className="lilac"/><strong>Audit trail</strong><span>Inputs, rationale and actions stay connected.</span></li></ul><Link className="button secondary" href="/governance">Explore governance <ArrowRight size={18}/></Link></div></section>

    <TrustRail/><PortfolioAnnouncement/><Testimonial/><HomePricing/><FAQ/>
    <section className="home-final"><div className="final-mark"><i/><i/><i/><b/></div><p className="eyebrow">The pathway converges</p><h2>Turn every patient signal into a safer next step.</h2><p>Explore a focused workflow using the pathways, controls and operating constraints that matter to your team.</p><Link className="button inverse" href="/demo">Request demo <ArrowRight size={18}/></Link></section>
  </main><Footer/></div>;
}

const EntryGate = forwardRef<HTMLElement>(function EntryGate(_, forwardedRef) {
  const moveDepth = (event: PointerEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${((event.clientX - bounds.left) / bounds.width - .5) * 14}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${((event.clientY - bounds.top) / bounds.height - .5) * 10}px`);
  };
  return <section ref={forwardedRef} className="entry-gate" aria-label="TriaRoute introduction" onPointerMove={moveDepth}>
    <div id="entry-progress" className="entry-progress-anchor"/>
    <div className="entry-sticky">
      <Image className="entry-landscape" src="/images/entry-care-landscape.png" alt="A tactile care landscape with branching pathways converging toward human review" fill priority sizes="100vw"/>
      <EntryLandscape3D/>
      <div className="entry-foreground" aria-hidden="true"/>
      <div className="entry-sky-wash"/>
      <svg className="entry-routes" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path className="entry-route-path route-one" pathLength="500" d="M20 760 C220 720 326 735 440 655 S675 615 812 560 S1060 480 1190 384 S1308 300 1410 285"/><path className="entry-route-path route-two" pathLength="500" d="M25 680 C235 650 390 640 512 600 S718 548 824 548 S1075 465 1190 384 S1320 312 1410 285"/><path className="entry-route-path route-three" pathLength="500" d="M90 845 C320 800 480 720 610 665 S795 595 900 535 S1080 458 1190 384 S1325 310 1410 285"/></svg>
      <div className="entry-signal-node entry-node-portal" data-x="300" data-y="-80"><MessageSquareText/><span>Patient portal</span><small>09:42</small></div>
      <div className="entry-signal-node entry-node-referral" data-x="110" data-y="-118"><FileCheck2/><span>Referral</span><small>3 pages</small></div>
      <div className="entry-signal-node entry-node-phone" data-x="-110" data-y="-25"><Phone/><span>Call centre</span><small>Context added</small></div>
      <div className="entry-intro"><p className="entry-kicker"><i/> AI triage · routing · care navigation</p><h1>A clearer way<br/>into <em>care.</em></h1><p>TriaRoute turns fragmented demand into governed, reviewable next steps for European care teams.</p><div className="entry-actions"><a className="entry-button" href="#entry-progress">Follow one care signal <ArrowDown/></a><Link href="/demo">Request a demo <ArrowRight/></Link></div></div>
      <div className="entry-chapters"><article data-entry-stage="1" className="entry-chapter"><span>01 · ARRIVAL</span><h2>Demand arrives from every direction.</h2><p>Patient language, calls, referrals and eligibility signals enter care in different shapes.</p></article><article data-entry-stage="2" className="entry-chapter"><span>02 · STRUCTURE</span><h2>Context begins to move together.</h2><p>TriaRoute preserves each source while forming one reviewable patient story.</p></article><article data-entry-stage="3" className="entry-chapter"><span>03 · ROUTE</span><h2>One governed route opens.</h2><p>Urgency, pathway rules and capacity lead toward a next step that remains under human review.</p></article></div>
      <div className="entry-review"><small>REVIEW DESTINATION</small><strong>Same-day clinic review</strong><span><Check/> Human approval required</span></div>
      <div className="entry-route-rail"><div><span>TRIAROUTE · EUROPE</span><b>CARE SIGNAL TR-2841</b></div><p><span>01 Arrival</span><span>02 Structure</span><span>03 Route</span><i><b className="entry-progress-fill"/></i></p><small>SCROLL TO OPEN THE ROUTE</small></div>
      <div className="entry-aperture"/>
    </div>
  </section>;
});

function DecisionComposer(){return <div className="decision-composer"><header><div><span>CASE TR-2841</span><strong>Anna Nowak</strong></div><p><i/> Live decision trace</p><b>09:42</b></header><div className="composer-body">
  <section className="composer-scene composer-intake"><div className="composer-kicker"><span>01 · INTAKE</span><b>Context complete</b></div><h3>Lower abdominal pain</h3><p>Patient-reported symptoms have been structured without losing their original source.</p><div className="composer-grid"><div><small>ONSET</small><strong>3 days</strong></div><div><small>CHANGE</small><strong>Worsening</strong></div><div><small>RISK SIGNAL</small><strong>Fever</strong></div><div><small>ACCESS</small><strong>Can travel</strong></div></div><footer><span><MessageSquareText/> Portal</span><span><Phone/> Call note</span><span><FileCheck2/> Referral</span></footer></section>
  <section className="composer-scene composer-route"><div className="composer-kicker"><span>02 · ROUTE</span><b>3 factors matched</b></div><div className="composer-map"><div className="map-origin"><CircleUserRound/><small>TR-2841</small></div><svg viewBox="0 0 640 280" preserveAspectRatio="none"><path className="route-muted" d="M72 143 C190 35 235 244 374 128 S520 50 586 75"/><path className="route-trace" pathLength="420" d="M72 143 C190 244 278 25 397 145 S521 244 586 202"/></svg><div className="map-destination"><MapPin/><strong>Same-day clinic</strong><small>09:42 · proposed</small></div><div className="route-factors-v2"><span>Urgency <b>High</b></span><span>Eligibility <b>Matched</b></span><span>Capacity <b>Available</b></span></div></div><footer><span>Alternative: Emergency department</span><strong>Why this route? <ArrowRight/></strong></footer></section>
  <section className="composer-scene composer-summary"><div className="composer-kicker summary-reveal"><span>03 · SUMMARY</span><b>Ready for review</b></div><h3 className="summary-reveal">Clinical handoff</h3><p className="summary-reveal">Progressive lower abdominal pain over three days, worsening today with fever reported. Relevant negative and access context remain source-linked.</p><div className="summary-sections summary-reveal"><span><small>PROPOSED NEXT STEP</small><strong>Urgent same-day clinic review</strong></span><span><small>REVIEW GATE</small><strong>Clinician approval required</strong></span></div><footer className="summary-reveal"><span><Check/> Sources and rationale attached</span><button>Open review <ArrowRight/></button></footer></section>
 </div><footer className="composer-trace"><span>Patient supplied</span><i/><span>Policy evaluated</span><i/><span>Human reviewed</span></footer></div>}

function World({icon:Icon,label,title,detail,metric,unit,color,href}:{icon:typeof Stethoscope;label:string;title:string;detail:string;metric:string;unit:string;color:string;href:string}) { return <Link href={href} className={`world world-${color}`}><div className="world-index"><span>{label}</span><ArrowRight/></div><div className="world-visual-v2"><Icon/><div className="world-metric"><strong>{metric}</strong><small>{unit}</small></div><div className="world-pulse"><i/><i/><i/><i/></div></div><div className="world-copy"><h3>{title}</h3><p>{detail}</p></div><div className="world-path"><i/><i/><i/></div></Link> }

function RoutingWorkspace(){return <div className="workspace-shell"><header><div className="workspace-logo">T</div><strong>Routing workspace</strong><span><i/> On shift</span><b>AK</b></header><div className="workspace-body"><aside><h3>Incoming queue <span>18 waiting</span></h3>{[["Now","A. Nowak","Abdominal pain","HIGH"],["4m","M. Kowalski","Breathing difficulty","HIGH"],["7m","E. Zielinska","Persistent headache","MED"],["11m","P. Wisniewski","Post-op question","LOW"]].map((r,i)=><div key={r[1]} className={i===0?"active":""}><small>{r[0]}</small><strong>{r[1]}</strong><span>{r[2]}</span><b className={r[3].toLowerCase()}>{r[3]}</b></div>)}</aside><main><div className="case-head"><div><h3>Anna Nowak</h3><p>Case TR-2841 · received 09:42 · Polish</p></div><span>HIGH URGENCY</span></div><section className="case-summary"><small>STRUCTURED SUMMARY</small><p>Lower abdominal pain for 3 days, worsening today. Fever reported. No pregnancy confirmed. Patient able to travel independently.</p></section><div className="decision-grid"><section><small>ROUTING RATIONALE</small><p><i>01</i> Worsening pain</p><p><i>02</i> Fever present</p><p><i>03</i> Duration &gt;48h</p></section><section className="proposed"><small>PROPOSED NEXT STEP</small><h3>Urgent same-day clinic review</h3><button>Approve route <ArrowRight/></button></section></div></main></div><footer><span>AUDIT TRAIL</span><p>Ruleset EU-OPD-04 · Model assist v2.6 · Reviewer required</p><a>Open log <ArrowRight/></a></footer></div>}

function TrustRail(){return <section className="trust-rail"><div><p className="eyebrow">Designed with European care settings in mind</p><h2>Built for teams that coordinate the front door.</h2></div><div className="logo-rail">{[["Vistula","Clinics"],["NordCare","Network"],["MediPort","OPD"],["Vela","Telemed"],["Aster","Health"]].map(([a,b])=><div key={a}><span>{a}</span><small>{b}</small></div>)}</div><p>Fictional demonstration organisations · replace with approved customer marks before launch</p></section>}

function Testimonial(){return <section className="home-evidence"><div className="evidence-quote"><p className="eyebrow">A clearer front door</p><blockquote>“We now review one coherent patient story, with the next step and its reasoning already visible.”</blockquote><div><strong>Dr. Zofia Nowak</strong><span>Medical Director · Kliniki Wisla</span><small>Fictional testimonial for demonstration</small></div></div><aside><p className="eyebrow">Illustrative pilot outcomes</p><h3>Less reconstruction. More time for review.</h3><div className="evidence-metrics"><span><b>31%</b><small>less intake handling time</small><i/></span><span><b>2.4×</b><small>more requests structured before review</small><i/></span><span><b>100%</b><small>route decisions retain a trace</small><i/></span></div><p>Demonstration figures only. Replace with validated customer evidence before publication.</p></aside></section>}

function HomePricing(){return <section className="home-pricing"><header><div><p className="eyebrow">Pricing · from pilot to platform</p><h2>Pricing that follows clinical adoption.</h2></div><p>Begin with one governed pathway, prove operational value, then expand across teams, sites and services. Every engagement is scoped around volume, complexity and deployment.</p></header><div className="pricing-paths"><Price name="Pilot" title="Validate one priority pathway" meta="From 8 weeks" color="mint" items={["One workflow","Structured evaluation","Implementation support"]}/><Price name="Platform" title="Operate across a care service" meta="Custom" color="blue" featured items={["Intake + Route + Summary","Governance workspace","Integration support"]}/><Price name="Enterprise" title="Coordinate across organisations" meta="Custom" color="lilac" items={["Multiple pathways and sites","Advanced controls","Dedicated success team"]}/></div></section>}
function Price({name,title,meta,color,featured,items}:{name:string;title:string;meta:string;color:string;featured?:boolean;items:string[]}){return <article className={`price-path price-${color} ${featured?"featured":""}`}><div className="price-line"/><div className="price-label"><span>{name}</span>{featured&&<b>MOST ADAPTABLE</b>}</div><h3>{title}</h3><strong>{meta}</strong><ul>{items.map(x=><li key={x}><i/>{x}</li>)}</ul><Link className={`button ${featured?"primary":"secondary"}`} href="/demo">{name==="Pilot"?"Plan a pilot":"Talk to sales"}<ArrowRight size={17}/></Link></article>}

function FAQ(){const [open,setOpen]=useState(0);return <section className="home-faq"><header><p className="eyebrow">Before the first workshop</p><h2>Questions care teams ask early.</h2></header><div>{faqs.map(([q,a],i)=><article key={q} className={open===i?"open":""}><button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}><span>0{i+1}</span><strong>{q}</strong><ChevronDown/></button><div className="faq-answer"><p>{a}</p></div></article>)}</div></section>}
