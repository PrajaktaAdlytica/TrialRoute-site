"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarClock, Check, ClipboardCheck, Eye, EyeOff, FileText, LockKeyhole, Mail, MapPin, Phone, ShieldCheck, Users, Workflow } from "lucide-react";
import type { PageContent } from "@/lib/content";
import { DemoForm } from "./demo-form";
import { Footer, Header } from "./site-shell";

export function DemoContactPage({page}:{page:PageContent}){
  const root=useRef<HTMLDivElement>(null);
  const isContact=page.key==="contact";
  useEffect(()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active=true; let cleanup=()=>{};
    Promise.all([import("gsap"),import("gsap/ScrollTrigger")]).then(([g,s])=>{
      if(!active) return;
      const gsap=g.default; gsap.registerPlugin(s.ScrollTrigger);
      const ctx=gsap.context(()=>{
        gsap.from(".conversion-copy > *",{y:28,opacity:0,duration:.8,stagger:.1,ease:"power3.out"});
        gsap.from(".demo-process",{x:48,opacity:0,duration:1,delay:.18,ease:"power3.out"});
        gsap.from(".demo-process-step",{y:22,opacity:.48,duration:.52,stagger:.08,delay:.16,ease:"power2.out"});
        gsap.fromTo(".process-thread i",{scaleY:0},{scaleY:1,scrollTrigger:{trigger:".conversion-hero",start:"top top",end:"bottom 25%",scrub:1},transformOrigin:"top"});
        gsap.utils.toArray<HTMLElement>(".brief-reveal").forEach((section)=>gsap.from(section,{y:54,opacity:0,scrollTrigger:{trigger:section,start:"top 82%",end:"top 48%",scrub:.8}}));
        gsap.from(".prepare-row",{x:(i:number)=>i%2?-34:34,opacity:0,stagger:.08,scrollTrigger:{trigger:".prepare-list",start:"top 78%",end:"top 32%",scrub:1}});
      },root);
      cleanup=()=>ctx.revert();
    });
    return()=>{active=false;cleanup()};
  },[]);

  return <div ref={root} className="site-page conversion-page accent-mint"><Header/><main>
    <section className="conversion-hero">
      <div className="conversion-copy"><p className="eyebrow">{isContact?"START A CONVERSATION":"REQUEST A WORKING SESSION"}</p><h1>{isContact?"Bring us the pathway under pressure.":"Bring one overloaded pathway."}</h1><p>{isContact?"Tell us where demand enters, who owns the next decision and where context gets lost. We will shape the conversation around your operating reality.":"Tell us where demand enters, where context disappears and which operational outcome matters. We will arrive ready to map the workflow."}</p><div className="conversion-cta-stack"><a className="button primary" href="#pathway-brief">{isContact?"Send a pathway brief":"Prepare your working session"}<ArrowRight size={18}/></a><small><Check size={14}/> A focused response within two working days</small></div></div>
      <div className="demo-process" aria-label="What happens after submitting a pathway brief"><header><span>WHAT HAPPENS NEXT</span><b>ONE PATHWAY · THREE STEPS</b></header><div className="process-thread"><i/></div>
        <ProcessStep n="01" color="mint" title="30-minute fit call" detail="Confirm the care setting, pressure point and accountable owners." icon={<Users/>}/>
        <ProcessStep n="02" color="blue" title="90-minute pathway workshop" detail="Map Intake, Route, Summary and the governance boundary." icon={<Workflow/>}/>
        <ProcessStep n="03" color="lilac" title="A measurable pilot brief" detail="Define workflow scope, controls, implementation and outcomes." icon={<ClipboardCheck/>}/>
        <footer><CalendarClock/> No generic sales deck. We prepare around your pathway.</footer>
      </div>
    </section>

    <section id="pathway-brief" className="pathway-brief brief-reveal"><header><p className="eyebrow">YOUR PATHWAY BRIEF</p><h2>Enough context for a useful first conversation.</h2><p>About three minutes. Please do not include patient-identifiable or confidential clinical information.</p></header><div className="brief-layout"><DemoForm/><aside className="brief-contact"><header><span>TRIAROUTE · GOODVILLE</span><b>CONTACT</b></header><ContactLine icon={<Mail/>} label="Email" value="hello@triaroute.com"/><ContactLine icon={<MapPin/>} label="Office" value="PO Box 159, Goodville, Pennsylvania, PA 17528"/><ContactLine icon={<Phone/>} label="Phone" value="7174458292"/><ContactLine icon={<ShieldCheck/>} label="Handling" value="Business contact details only"/><footer>Fictional company and contact details for this demonstration.</footer></aside></div></section>

    <section className="prepare-section brief-reveal"><header><p className="eyebrow">PREPARE THE ROOM</p><h2>Bring the pathway, the pressure and the people who own it.</h2><p>The best working sessions begin with the real operating constraints, not a polished future-state diagram.</p></header><div className="prepare-list">{[
      ["01","Current intake form or referral","The entry point patients and partners use today."],
      ["02","Known clarification loops","Where teams repeatedly chase missing context."],
      ["03","Pathway or routing policy","The criteria that shape a safe next step."],
      ["04","Operational baseline","Demand, handoff time, queues and unresolved cases."],
      ["05","Clinical and governance owners","The people accountable for rules and exceptions."],
      ["06","Desired pilot boundary","One pathway narrow enough to learn from well."],
    ].map(([n,title,detail])=><article className="prepare-row" key={n}><span>{n}</span><FileText/><div><h3>{title}</h3><p>{detail}</p></div><ArrowRight/></article>)}</div></section>

    <section className="demo-privacy brief-reveal"><div><p className="eyebrow">SAFE FIRST CONTACT</p><h2>Describe the workflow. Leave patient data out.</h2><p>The public form is for organisational context only. Clinical examples, workflow exports and policy documents should move through an agreed secure channel after the first conversation.</p></div><ul><li><Check/> No patient names or identifiers</li><li><Check/> No live clinical records</li><li><Check/> No credentials or access keys</li><li><Check/> Secure exchange agreed separately</li></ul></section>
  </main><Footer/></div>
}

function ProcessStep({n,color,title,detail,icon}:{n:string;color:string;title:string;detail:string;icon:React.ReactNode}){return <article className={`demo-process-step process-${color}`}><span>{n}</span><i>{icon}</i><div><h3>{title}</h3><p>{detail}</p></div></article>}
function ContactLine({icon,label,value}:{icon:React.ReactNode;label:string;value:string}){return <div className="contact-line"><i>{icon}</i><span>{label}</span><strong>{value}</strong></div>}

export function AuthWorkspacePage(){
  const [visible,setVisible]=useState(false); const [notice,setNotice]=useState("");
  function submit(e:FormEvent){e.preventDefault();setNotice("This demonstration workspace is not connected to live authentication.")}
  return <div className="auth-workspace-page"><section className="auth-brand-field"><Link href="/" aria-label="TriaRoute home"><Image src="/brand/logo-reverse.svg" width={164} height={44} alt="TriaRoute" priority/></Link><div className="auth-brand-copy"><p>SECURE ORGANISATION WORKSPACE</p><h1>Return to the care pathway.</h1><span>Access queues, pathway decisions, governance controls and handoff records.</span></div><AuthRouteGraphic/><footer><ShieldCheck/> DEMO WORKSPACE · NO LIVE AUTHENTICATION</footer></section>
    <main className="auth-entry"><Link className="auth-back" href="/"><ArrowLeft/> Back to public site</Link><form onSubmit={submit}><header><p>ORGANISATION ACCESS</p><h2>Sign in</h2><span>Use your TriaRoute workspace credentials.</span></header><label>Work email<input required type="email" placeholder="name@organisation.pl" autoComplete="email"/></label><label>Password<div className="password-field"><input required type={visible?"text":"password"} placeholder="Enter your password" autoComplete="current-password"/><button type="button" onClick={()=>setVisible(!visible)} title={visible?"Hide password":"Show password"} aria-label={visible?"Hide password":"Show password"}>{visible?<EyeOff/>:<Eye/>}</button></div></label><div className="auth-options"><label><input type="checkbox"/> Remember this device</label><a href="#">Forgot password?</a></div><button className="button primary auth-submit" type="submit">Sign in <ArrowRight/></button><div className="auth-divider"><span>OR CONTINUE WITH</span></div><button className="sso-button" type="button"><LockKeyhole/> Organisation SSO</button>{notice&&<p className="auth-notice" role="status">{notice}</p>}<footer>Need access? <Link href="/contact">Contact your TriaRoute administrator</Link></footer></form><div className="auth-assurance"><span><ShieldCheck/> SSO and role controls</span><span><LockKeyhole/> Encrypted session</span></div></main>
  </div>
}

function AuthRouteGraphic(){return <div className="auth-route-graphic" aria-hidden="true"><svg viewBox="0 0 600 350"><path className="auth-path p1" d="M48 176 C160 176 150 72 270 72 L542 72"/><path className="auth-path p2" d="M48 176 L542 176"/><path className="auth-path p3" d="M48 176 C160 176 150 280 270 280 L542 280"/>{[[48,176,"origin"],[270,72,"mint"],[270,176,"blue"],[270,280,"lilac"],[542,176,"result"]].map(([cx,cy,c])=><circle className={`auth-node ${c}`} cx={cx as number} cy={cy as number} r={c==="origin"||c==="result"?13:10} key={String(c)}/>)}</svg><span className="auth-route-label l1">INTAKE</span><span className="auth-route-label l2">ROUTE</span><span className="auth-route-label l3">SUMMARY</span><b>ONE GOVERNED WORKSPACE</b></div>}
