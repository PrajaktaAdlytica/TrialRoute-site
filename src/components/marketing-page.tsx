"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import type { PageContent } from "@/lib/content";
import { Header, Footer } from "./site-shell";
import { HeroVisual, StoryVisual } from "./story-visuals";
import { AuthWorkspacePage, DemoContactPage } from "./conversion-pages";

export function MarketingPage({page}:{page:PageContent}) {
  if(page.heroVisual==="form") return <DemoContactPage page={page}/>;
  if(page.heroVisual==="auth") return <AuthWorkspacePage/>;
  return <StoryMarketingPage page={page}/>;
}

function StoryMarketingPage({page}:{page:PageContent}) {
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active=true; let cleanup=()=>{};
    Promise.all([import("gsap"),import("gsap/ScrollTrigger"),import("lenis")]).then(([g,s,l])=>{
      if(!active) return;
      const gsap=g.default; const ScrollTrigger=s.ScrollTrigger; const Lenis=l.default; gsap.registerPlugin(ScrollTrigger);
      const lenis=new Lenis({lerp:.09,smoothWheel:true}); let rafId=0; const raf=(t:number)=>{lenis.raf(t);rafId=requestAnimationFrame(raf)}; rafId=requestAnimationFrame(raf);
      const ctx=gsap.context(()=>{
        gsap.from(".hero-copy > *",{y:28,opacity:0,duration:.9,stagger:.11,ease:"power3.out"});
        gsap.from(".hero-art",{y:36,opacity:0,duration:1.15,delay:.18,ease:"power3.out"});

        const desktop=gsap.matchMedia();
        desktop.add("(min-width: 1021px)",()=>{
          const hero=document.querySelector<HTMLElement>(".page-hero-scroll.is-scroll");
          if(hero){
            const heroTl=gsap.timeline({scrollTrigger:{trigger:hero,start:"top top",end:"bottom bottom",scrub:1.15}});
            heroTl.to(".hero-copy",{y:-72,opacity:.12,ease:"none"},0)
              .to(".hero-art",{scale:1.035,y:-18,ease:"none"},0)
              .to(".hero-progress-fill",{scaleX:1,ease:"none"},0);
            heroSceneTimeline(gsap,heroTl,page.heroVisual);
          }

          gsap.utils.toArray<HTMLElement>(".story-section").forEach((section,index)=>{
            const text=section.querySelector(".story-copy");
            const visual=section.querySelector(".story-art");
            const progress=section.querySelector(".chapter-progress i");
            const tl=gsap.timeline({scrollTrigger:{trigger:section,start:"top top",end:"bottom bottom",scrub:1.05}});
            tl.fromTo(text,{y:54,opacity:.18},{y:0,opacity:1,duration:.24,ease:"power2.out"},0)
              .fromTo(visual,{x:section.classList.contains("reverse")?-42:42,scale:.965,opacity:.35},{x:0,scale:1,opacity:1,duration:.3,ease:"power2.out"},0)
              .to(progress,{scaleY:1,duration:1,ease:"none"},0)
              .to(text,{y:-46,opacity:.2,duration:.18,ease:"none"},.82);
            sceneTimeline(gsap,tl,section,section.dataset.visual||"",index);
          });
        });
        desktop.add("(max-width: 1020px)",()=>{
          gsap.utils.toArray<HTMLElement>(".story-section").forEach((section,index)=>{
            const text=section.querySelector(".story-copy");
            const visual=section.querySelector(".story-art");
            const tl=gsap.timeline({scrollTrigger:{trigger:section,start:"top 88%",end:"top 18%",scrub:.8}});
            tl.fromTo(text,{y:34,opacity:.3},{y:0,opacity:1,duration:.42},0)
              .fromTo(visual,{y:54,scale:.97,opacity:.28},{y:0,scale:1,opacity:1,duration:.55},.08);
            sceneTimeline(gsap,tl,section,section.dataset.visual||"",index);
          });
        });
      },root);
      cleanup=()=>{ctx.revert();cancelAnimationFrame(rafId);lenis.destroy()};
    }); return ()=>{active=false;cleanup()};
  },[page.key,page.heroVisual]);
  const isLegal=page.heroVisual==="legal"; const hasStory=page.sections.length>0&&!isLegal;
  return <div ref={root} className={`site-page accent-${page.accent}`}><Header/><main>
    <section className={`page-hero-scroll ${hasStory?"is-scroll":""}`} data-hero={page.heroVisual}><div className={`hero hero-${page.heroVisual}`}><div className="hero-copy"><p className="eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p className="lead">{page.lead}</p><div className="hero-actions"><Link className="button primary" href="/demo">{page.primary||"Request demo"}<ArrowRight size={18}/></Link>{(page.secondary||hasStory)&&<a className="button secondary" href="#story">{page.secondary||"Follow the story"}<ArrowDown size={18}/></a>}</div><p className="trust-note"><Check size={15}/> Human oversight · Global deployment · Auditable decisions</p></div><div className="hero-art"><HeroVisual type={page.heroVisual}/></div>{hasStory&&<div className="hero-story-meter"><span>SCROLL TO OPEN THE SYSTEM</span><i><b className="hero-progress-fill"/></i><strong>01 / {String(page.sections.length+1).padStart(2,"0")}</strong></div>}</div></section>
    {page.sections.length>0&&<div id="story" className="story-wrap">{page.sections.map((section,i)=><section key={`${section.title}-${i}`} data-visual={section.visual} className={`story-section tone-${section.tone||page.accent} ${i%2?"reverse":""}`}><div className="story-stage"><aside className="chapter-progress" aria-hidden="true"><span>{String(i+2).padStart(2,"0")}</span><b><i/></b><small>{String(page.sections.length+1).padStart(2,"0")}</small></aside><div className="story-copy"><p className="eyebrow">{section.eyebrow}</p><h2>{section.title}</h2><p>{section.body}</p>{section.bullets&&<ul>{section.bullets.map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul>}</div><div className="story-art"><StoryVisual type={section.visual}/></div></div></section>)}</div>}
    {page.quote&&<section className="quote-section"><blockquote>“{page.quote.text}”</blockquote><div><span>{page.quote.name}</span><small>{page.quote.role}</small></div><p>Fictional testimonial for demonstration</p></section>}
    {page.heroVisual!=="legal"&&<section className="final-cta"><div className="converge-lines"><i/><i/><i/></div><p className="eyebrow">A clearer next step</p><h2>{page.finalTitle||"Bring clarity to the front door of care."}</h2><p>Explore a focused TriaRoute workflow using the pathways, controls and operating constraints that matter to your team.</p><Link className="button inverse" href="/demo">Request demo <ArrowRight size={18}/></Link></section>}
  </main><Footer/></div>
}

type GsapEngine=typeof import("gsap")["default"];
type GsapTimeline=ReturnType<GsapEngine["timeline"]>;

function heroSceneTimeline(gsap:GsapEngine,tl:GsapTimeline,type:string){
  if(type==="atlas"){
    gsap.set(".atlas-path",{strokeDasharray:900,strokeDashoffset:900});
    tl.to(".atlas-zone",{scale:1.05,stagger:.06,duration:.3,ease:"sine.inOut"},.06)
      .to(".atlas-path",{strokeDashoffset:0,stagger:.06,duration:.6,ease:"none"},.08)
      .to(".atlas-token",{offsetDistance:"100%",duration:.78,ease:"none"},.12)
      .to(".atlas-decision",{opacity:1,y:0,duration:.18},.68);
  } else if(type==="papers"){
    tl.fromTo(".handoff-source",{y:-70,opacity:.15},{y:0,opacity:1,stagger:.08,duration:.38},.04)
      .to(".handoff-source",{y:110,scale:.84,opacity:.28,stagger:.05,duration:.32},.5)
      .fromTo(".handoff-result",{y:90,scale:.9},{y:0,scale:1,duration:.38,ease:"power2.out"},.5);
  } else if(type==="stack"){
    tl.fromTo(".operating-layer",{y:(i:number)=>i*34,rotateX:8},{y:0,rotateX:0,stagger:.06,duration:.45},.05)
      .to(".operating-layer",{x:(i:number)=>i%2?18:-12,stagger:.05,duration:.3},.6);
  } else if(type==="garden"){
    tl.to(".garden-art",{scale:1.09,x:-24,duration:1,ease:"none"},0)
      .fromTo(".garden-trace",{scaleX:0},{scaleX:1,duration:.72,ease:"none"},.1)
      .to(".garden-node",{scale:1.35,stagger:.08,duration:.25,yoyo:true,repeat:1},.55);
  } else {
    tl.to(".world-line",{scaleX:1.04,duration:.6,ease:"none"},.1)
      .to(".world-visual>svg",{y:-16,rotate:4,duration:.4},.25);
  }
}

function sceneTimeline(gsap:GsapEngine,tl:GsapTimeline,section:HTMLElement,type:string,index:number){
  const q=(selector:string)=>section.querySelectorAll(selector);
  if(type==="signals"){
    tl.fromTo(q(".signal-source"),{y:(i:number)=>i%2?-44:44,opacity:.2},{y:0,opacity:1,stagger:.05,duration:.32},.06)
      .fromTo(q(".signal-beam"),{strokeDasharray:500,strokeDashoffset:500},{strokeDashoffset:0,stagger:.05,duration:.4,ease:"none"},.3)
      .fromTo(q(".structured-record"),{scale:.82,opacity:.2},{scale:1,opacity:1,duration:.3},.55);
  } else if(type==="path"||type==="policy"||type==="relay"){
    gsap.set(q(".route-branch"),{strokeDasharray:900,strokeDashoffset:900});
    tl.to(q(".route-branch"),{strokeDashoffset:0,stagger:.06,duration:.5,ease:"none"},.12)
      .to(q(".decision-token"),{offsetDistance:"100%",duration:.68,ease:"none"},.18)
      .fromTo(q(".destination"),{scale:.86,opacity:.25},{scale:1,opacity:1,stagger:.05,duration:.3},.5);
  } else if(type==="summary"){
    tl.fromTo(q(".summary-source"),{y:-54,rotate:(i:number)=>i%2?-6:6,opacity:.2},{y:0,rotate:0,opacity:1,stagger:.06,duration:.36},.05)
      .fromTo(q(".summary-sheet"),{y:66,scale:.92},{y:0,scale:1,duration:.38},.42)
      .fromTo(q(".summary-row span"),{y:18,opacity:0},{y:0,opacity:1,stagger:.05,duration:.24},.62);
  } else if(type==="queue"){
    tl.fromTo(q(".queue-view>div"),{x:(i:number)=>i%2?42:-42,opacity:.18},{x:0,opacity:1,stagger:.07,duration:.36},.08)
      .to(q(".queue-view>div:first-of-type"),{backgroundColor:"#fff0eb",x:8,duration:.25},.62);
  } else if(type==="governance"){
    gsap.set(q(".trace-line"),{strokeDasharray:700,strokeDashoffset:700});
    tl.to(q(".trace-line"),{strokeDashoffset:0,stagger:.07,duration:.52,ease:"none"},.1)
      .fromTo(q(".trace-node"),{scale:0,transformOrigin:"center"},{scale:1,stagger:.06,duration:.25},.38)
      .fromTo(q(".governance-view aside"),{x:45,opacity:.15},{x:0,opacity:1,duration:.3},.55);
  } else if(type==="metrics"){
    tl.fromTo(q(".metrics-view i"),{scaleX:0,transformOrigin:"left"},{scaleX:1,stagger:.1,duration:.5},.15)
      .fromTo(q(".metrics-view strong"),{y:18,opacity:.2},{y:0,opacity:1,stagger:.08,duration:.3},.36);
  } else {
    tl.fromTo(q(".layer-view>div"),{y:(i:number)=>i*26,rotateX:7,opacity:.3},{y:0,rotateX:0,opacity:1,stagger:.07,duration:.42},.12)
      .to(q(".layer-view>div"),{x:(i:number)=>(i-1.5)*8,stagger:.04,duration:.25},.62);
  }
  tl.to(q(".story-art"),{y:index%2?-12:12,duration:.25,ease:"none"},.75);
}
