import Image from "next/image";
import { Activity, ArrowRight, Check, CircleUserRound, Clock3, FileCheck2, GitBranch, HeartPulse, Hospital, LockKeyhole, MapPin, MessageSquareText, Network, Phone, ShieldCheck, Stethoscope, Video } from "lucide-react";

export function HeroVisual({ type }: { type: string }) {
  if (type === "atlas") return <CareAtlas/>;
  if (type === "papers") return <LivingHandoff/>;
  if (type === "stack") return <OperatingLayer/>;
  if (type === "garden") return <GovernanceGarden/>;
  if (["pulse","tower","compass","relay","portals"].includes(type)) return <div className={`world-visual ${type}`}><WorldIcon type={type}/><div className="world-line"><i/><i/><i/><i/></div><div className="world-labels"><span>Signal arrives</span><span>Context forms</span><span>Next step</span></div></div>;
  if (type === "pricing") return <div className="pricing-visual"><span>PATHWAY 01</span><div/><span>VALIDATE</span><div/><span>EXPAND</span></div>;
  if (type === "people") return <div className="people-visual"><CircleUserRound/><Stethoscope/><Network/><p>Product · Clinical · Operations</p></div>;
  if (type === "form") return <div className="form-preview"><span>YOUR CARE SETTING</span><div/><span>MONTHLY DEMAND</span><div/><span>FIRST PATHWAY</span><div className="large"/><button>Prepare conversation <ArrowRight size={16}/></button></div>;
  if (type === "auth") return <div className="auth-visual"><LockKeyhole/><h3>Organisation workspace</h3><p>Protected access for clinical and operational teams.</p><div><ShieldCheck size={17}/> SSO and role controls</div><div><Clock3 size={17}/> Session protection</div></div>;
  if (type === "legal") return <div className="legal-visual"><FileCheck2/><div><i/><i/><i/><i/></div><ShieldCheck/></div>;
  return <CareTheatre/>;
}

function CareAtlas(){return <div className="care-atlas">
  <header><span>LIVE CAPACITY · 09:54</span><b>POLICY SET PL-OPD-14</b></header>
  <div className="atlas-zone zone-clinic"><small>CLINIC</small><strong>4 same-day slots</strong></div>
  <div className="atlas-zone zone-telemed"><small>TELEMED</small><strong>12 min wait</strong></div>
  <div className="atlas-zone zone-emergency"><small>EMERGENCY</small><strong>Escalation open</strong></div>
  <div className="atlas-zone zone-home"><small>HOME</small><strong>Guidance ready</strong></div>
  <svg viewBox="0 0 700 720" aria-hidden="true">
    <path className="atlas-path atlas-a" d="M54 370 C150 360 156 164 276 170 C382 176 344 324 470 326 C576 328 565 168 654 156"/>
    <path className="atlas-path atlas-b" d="M54 370 C188 376 260 394 362 392 C474 390 508 520 650 514"/>
    <path className="atlas-path atlas-c" d="M54 370 C154 420 156 585 304 592 C442 598 510 646 650 634"/>
    <path className="atlas-path atlas-d" d="M362 392 C432 356 458 360 512 420"/>
  </svg>
  <div className="atlas-origin">REQUEST</div><div className="atlas-token"/><div className="atlas-decision">RECOMMENDED · SAME-DAY CLINIC</div>
  <footer><span>ALTERNATIVES STAY VISIBLE</span><b>HUMAN REVIEW REQUIRED</b></footer>
  </div>}

function LivingHandoff(){return <div className="living-handoff">
  <article className="handoff-source source-words"><small>PATIENT WORDS</small><p>“Dzis jest gorzej”</p></article>
  <article className="handoff-source source-intake"><small>INTAKE</small><p>Fever · 3 days · worsening</p></article>
  <article className="handoff-source source-route"><small>ROUTE</small><p>Same-day clinic · policy v4.2</p></article>
  <article className="handoff-result"><small>CARE HANDOFF</small><h3>Urgent same-day clinic review</h3><p>Worsening lower abdominal pain for 3 days. Fever reported. Patient can travel independently.</p><footer>4 source links · reviewer approved · 09:54</footer></article>
  </div>}

function OperatingLayer(){return <div className="operating-system">
  <header><span>CARE OPERATING LAYER</span><b>CONTEXT MOVES DOWN · ACCOUNTABILITY MOVES UP</b></header>
  {[{n:"01",k:"PATIENT + PARTNER CHANNELS",c:"coral"},{n:"02",k:"INTAKE · ROUTE · SUMMARY",c:"mint"},{n:"03",k:"POLICY · HUMAN REVIEW · AUDIT",c:"blue"},{n:"04",k:"DATA · INTEGRATIONS · DEPLOYMENT",c:"lilac"}].map(x=><div className={`operating-layer layer-${x.c}`} key={x.n}><small>{x.k}</small><span>{x.n}</span><i/></div>)}
  </div>}

function GovernanceGarden(){return <div className="governance-garden">
  <Image className="garden-art" src="/images/signal-garden.png" alt="A botanical care network connecting policy, review and audit signals" fill sizes="(max-width: 1020px) 100vw, 58vw" priority/>
  <div className="garden-overlay" aria-hidden="true"><i className="garden-trace"/><b className="garden-node n1"/><b className="garden-node n2"/><b className="garden-node n3"/></div>
  <span>VISIBLE POLICY · HUMAN REVIEW · SOURCE TRACE</span>
  </div>}

function CareTheatre() { return <div className="care-theatre"><div className="gateway g1"><span>INTAKE</span></div><div className="gateway g2"><span>ROUTE</span></div><div className="gateway g3"><span>SUMMARY</span></div><div className="patient-signal"><HeartPulse/><small>Patient signal</small></div><div className="review"><Check/><small>Human review</small></div></div> }
function WorldIcon({type}:{type:string}) { const C = type === "pulse" ? Activity : type === "tower" ? Hospital : type === "compass" ? MapPin : type === "relay" ? MessageSquareText : GitBranch; return <C/> }

export function StoryVisual({ type }: { type: string }) {
  if (type === "signals") return <SignalBoard/>;
  if (type === "path" || type === "policy" || type === "relay") return <DecisionAtlas type={type}/>;
  if (type === "summary") return <SummaryAssembly/>;
  if (type === "queue") return <div className="queue-view"><header><span>CARE QUEUE</span><span>18 OPEN · LIVE</span></header>{[["Escalate now","2 min","high"],["Review today","4 cases","medium"],["Routine pathway","7 cases","normal"],["Missing context","5 cases","missing"]].map(([x,v,c])=><div key={x} className={c}><i/><section><strong>{x}</strong><small>{c==="high"?"Red flag confirmed · clinician review":"Context and pathway state visible"}</small></section><span>{v}</span><ArrowRight/></div>)}</div>;
  if (type === "governance") return <GovernanceTrace/>;
  if (type === "metrics") return <div className="metrics-view"><header><span>PATHWAY CONTROL ROOM</span><b>LAST 30 DAYS</b></header><div><small>REQUESTS STRUCTURED</small><strong>94%</strong><i style={{width:"94%"}}/></div><div><small>REVIEW WITHIN TARGET</small><strong>87%</strong><i style={{width:"87%"}}/></div><div><small>ROUTES OVERRIDDEN</small><strong>6.2%</strong><i style={{width:"32%"}}/></div><p>Demo metrics · illustrative only</p></div>;
  return <div className="layer-view">{[["Patient experience","Messages · portal · voice"],["Care orchestration","Intake · Route · Summary"],["Clinical governance","Policy · review · audit"],["Integration layer","FHIR · API · deployment"]].map(([x,d],i)=><div key={x}><span>0{i+1}</span><section><strong>{x}</strong><small>{d}</small></section><Network/></div>)}</div>;
}

function SignalBoard(){const sources=[[MessageSquareText,"Portal","Patient language"],[Phone,"Phone","Triage notes"],[FileCheck2,"Referral","Clinical context"],[Hospital,"Provider","Care history"],[Video,"Telemed","Live symptoms"]] as const;return <div className="signal-board">
  {sources.map(([Icon,label,detail],i)=><div className={`signal-source source-${i+1}`} key={label}><Icon/><span>{label}</span><small>{detail}</small></div>)}
  <svg viewBox="0 0 700 520" aria-hidden="true">{["M105 90 C260 88 260 248 408 270","M95 230 C236 220 268 260 408 280","M110 400 C246 392 300 318 408 296","M310 80 C340 160 365 218 432 266","M610 118 C560 190 520 236 482 270"].map((d,i)=><path className="signal-beam" d={d} key={i}/>)}</svg>
  <article className="structured-record"><small>STRUCTURED CONTEXT · READY FOR REVIEW</small><h3>One patient story, with its sources still attached.</h3><div><span>Symptoms</span><span>Timeline</span><span>Risk</span><span>Consent</span></div><footer><Check size={15}/> 5 sources connected</footer></article>
  </div>}

function DecisionAtlas({type}:{type:string}){return <div className={`decision-atlas ${type}`}>
  <header><span>{type==="policy"?"POLICY-AWARE ROUTE":"ROUTE COMPARISON"}</span><b>LIVE · 09:54</b></header>
  <div className="decision-origin"><CircleUserRound/><span>Structured request</span><small>Symptoms · urgency · location</small></div>
  <svg viewBox="0 0 720 420" aria-hidden="true"><path className="route-branch branch-a" d="M124 210 C250 198 275 92 445 92"/><path className="route-branch branch-b" d="M124 210 C282 210 300 210 445 210"/><path className="route-branch branch-c" d="M124 210 C250 224 278 330 445 330"/></svg>
  <div className="decision-token"/>
  <div className="destination d1"><i/><section><strong>Same-day clinic</strong><small>Best fit · 4 slots</small></section><b>92%</b></div>
  <div className="destination d2"><i/><section><strong>Telemedicine</strong><small>Eligible · 12 min</small></section><b>74%</b></div>
  <div className="destination d3"><i/><section><strong>Emergency</strong><small>Available fallback</small></section><b>41%</b></div>
  <footer><span>Urgency</span><span>Eligibility</span><span>Capacity</span><span>Local rule</span></footer>
  </div>}

function SummaryAssembly(){return <div className="summary-assembly">
  <div className="summary-source ss1"><small>PATIENT WORDS</small><span>“Pain is worse today”</span></div><div className="summary-source ss2"><small>INTAKE</small><span>3 days · worsening</span></div><div className="summary-source ss3"><small>ROUTE</small><span>Policy v4.2 · same day</span></div>
  <article className="summary-sheet"><div className="sheet-head"><FileCheck2/><span>REVIEWABLE HANDOFF</span><small>v3 · reviewed</small></div><h3>Reason for care</h3><p>Progressive symptoms reported over three days with relevant negatives, current medication and route rationale attached.</p><div className="summary-row"><span>Context</span><span>Rationale</span><span>4 sources</span></div><footer><Check size={16}/> Human reviewed · ready to deliver</footer></article>
  </div>}

function GovernanceTrace(){return <div className="governance-view"><div className="trace-field"><svg viewBox="0 0 620 520" aria-hidden="true"><path className="trace-line" d="M70 92 C210 92 190 250 310 250 C430 250 418 118 548 118"/><path className="trace-line" d="M70 250 C188 250 205 250 310 250 C430 250 430 380 548 380"/><path className="trace-line" d="M70 410 C210 410 210 250 310 250"/>{[[70,92],[70,250],[70,410],[310,250],[548,118],[548,380]].map(([cx,cy],i)=><circle className="trace-node" cx={cx} cy={cy} r={i===3?13:9} key={i}/>)}</svg><span className="t1">Patient source</span><span className="t2">Policy v4.2</span><span className="t3">Capacity</span><span className="t4">Human review</span><span className="t5">Delivered</span></div><aside><small>DECISION TRACE</small><h3>Every step remains inspectable.</h3><p><b>Rule set</b> PL-OPD-14</p><p><b>Reviewer</b> A. Kowalska</p><p><b>Outcome</b> Delivered 10:42</p><footer><ShieldCheck size={16}/> Audit record complete</footer></aside></div>}
