"use client";

import Link from "next/link";
import { useEffect, useRef, type FormEvent } from "react";
import { ArrowRight, ArrowUp, FileText, Mic, Paperclip, Search, Sparkles, Star } from "lucide-react";

const VIDEO_URL = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260329_050842_be71947f-f16e-4a14-810c-06e83d23ddb5.mp4";

export function VideoEntryHero({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<number | null>(null);
  const opacityRef = useRef(0);
  const fadingOutRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const setOpacity = (value: number) => {
      opacityRef.current = value;
      video.style.opacity = String(value);
    };

    const fadeTo = (target: number, duration = 250) => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      const startOpacity = opacityRef.current;
      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setOpacity(startOpacity + (target - startOpacity) * eased);
        if (progress < 1) frameRef.current = requestAnimationFrame(tick);
        else frameRef.current = null;
      };
      frameRef.current = requestAnimationFrame(tick);
    };

    const begin = () => {
      fadingOutRef.current = false;
      fadeTo(1);
    };
    const monitor = () => {
      if (!video.duration || fadingOutRef.current) return;
      if (video.duration - video.currentTime <= .55) {
        fadingOutRef.current = true;
        fadeTo(0);
      }
    };
    const replay = () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      setOpacity(0);
      window.setTimeout(() => {
        video.currentTime = 0;
        fadingOutRef.current = false;
        void video.play().then(begin).catch(() => undefined);
      }, 100);
    };

    video.addEventListener("loadeddata", begin);
    video.addEventListener("timeupdate", monitor);
    video.addEventListener("ended", replay);
    if (video.readyState >= 2) begin();

    return () => {
      video.removeEventListener("loadeddata", begin);
      video.removeEventListener("timeupdate", monitor);
      video.removeEventListener("ended", replay);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const submit = (event: FormEvent) => event.preventDefault();

  return <section ref={sectionRef} className="video-entry-hero" aria-labelledby="video-entry-title">
    <div className="video-entry-media" aria-hidden="true">
      <video ref={videoRef} autoPlay muted playsInline preload="auto" src={VIDEO_URL}/>
    </div>
    <div className="video-entry-content">
      <div className="video-entry-badge"><span><Star size={12} fill="currentColor"/> New</span><p>Care navigation, made operational</p></div>
      <header>
        <h1 id="video-entry-title">Turn every patient signal into the right next step.</h1>
        <p>TriaRoute helps European care teams structure intake, route demand and prepare a reviewable handoff before pressure reaches the clinician.</p>
      </header>
      <form className="pathway-prompt" onSubmit={submit}>
        <div className="pathway-prompt-meta">
          <span>One pathway at a time <Link href="/demo">Plan a pilot</Link></span>
          <span><Sparkles size={15}/> Powered by TriaRoute</span>
        </div>
        <div className="pathway-prompt-input">
          <label htmlFor="pathway-question">Describe the pathway under pressure</label>
          <div><input id="pathway-question" placeholder="Where does demand enter, and where does context get lost?" maxLength={3000}/><button type="submit" aria-label="Submit pathway question"><ArrowUp/></button></div>
          <footer>
            <div><button type="button"><Paperclip/> Attach</button><button type="button"><Mic/> Voice</button><button type="button"><Search/> Pathways</button></div>
            <span><FileText/> No patient-identifiable data</span>
          </footer>
        </div>
      </form>
      <a className="video-entry-scroll" href="#entry-progress">Explore the care signal <ArrowRight/></a>
    </div>
  </section>;
}
