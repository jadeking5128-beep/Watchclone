"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";

const notes = [
  { n: "001", tag: "CASE 001 / THE ITCH", title: "An itch has disrupted the entire operation.", copy: "The situation has been escalated. This itchy bullshit is now a matter of public record.", mark: "ITCH / UNACCEPTABLE" }, 
  { n: "002", tag: "CASE 002 / THE DISCOMFORT", title: "Comfort has become a national priority.", copy: "The committee demands a ceasefire. Nobody signed up for this itchy crap.", mark: "COMFORT / REQUIRED" }, 
  { n: "003", tag: "CASE 003 / THE COMPLAINT", title: "The complaint has been filed. Again.", copy: "The same damn issue. The same location. An absolutely stupid number of follow-up reports.", mark: "COMPLAINT / REOPENED" }, 
  { n: "004", tag: "CASE 004 / THE MISSION", title: "A world with less balls itch is possible. Fucking imagine that.", copy: "This office remains committed to the cause, the cause being a lot less itching and a lot more peace.", mark: "MISSION / ONGOING" }, 
];

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileCount, setFileCount] = useState(1);
  const [broadcast, setBroadcast] = useState(false);

  useEffect(() => {
    const introSeenKey = "nocramps-intro-seen";
    const hasSeenIntro = window.sessionStorage.getItem(introSeenKey) === "1";
    if (hasSeenIntro) {
      setIntro(false);
    } else {
      window.sessionStorage.setItem(introSeenKey, "1");
    }
    const timer = hasSeenIntro ? undefined : window.setTimeout(() => setIntro(false), 14000);
    const counterTimer = window.setInterval(() => setFileCount((n) => n >= 84 ? 1 : n + 1), 90);
    const page = document.querySelector<HTMLElement>(".nocramp-v2");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      page?.style.setProperty("--hero-parallax", `${Math.min(window.scrollY * 0.12, 72)}px`);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -7% 0px" });
    document.querySelectorAll(".reveal, .cinema-chapter").forEach((el) => observer.observe(el));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { if (timer !== undefined) window.clearTimeout(timer); window.clearInterval(counterTimer); window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  const closeIntro = () => setIntro(false);

  return (
    <main className="nocramp-v2">
      <div className="film-grain-overlay" aria-hidden="true" />
      <div className="film-gate-overlay" aria-hidden="true" />
      <div className="scroll-progress" style={{ width: progress + "%" }} />
      <div className={intro ? "intro intro--visible" : "intro intro--gone"} aria-hidden={!intro}>
        <div className="intro-atmosphere"><i /><i /><i /></div>
        <div className="intro-top"><span>NOCRAMPS® / FIELD OFFICE 001</span><span>THE OFFICIAL BALLS ITCH PREVENTION PROJECT</span></div>
        <div className="intro-film">
          <div className="intro-optics" aria-hidden="true"><i className="optics-cloud optics-cloud-a" /><i className="optics-cloud optics-cloud-b" /><i className="optics-streak" /><i className="optics-dust" /></div>
          <div className="intro-film-meta"><span>NOCRAMPS® ORIGINAL MOTION STATEMENT</span><span>PLAYBACK / 001—004</span></div>
          <div className="film-scene scene-one"><span className="scene-index">01 / THE NOTICE</span><h2>WE HAVE<br/><em>RECEIVED</em><br/><span>YOUR COMPLAINT.</span></h2><p>THIS ITCHY BULLSHIT HAS GONE TOO FAR.</p></div>
          <div className="film-scene scene-two"><span className="scene-index">02 / THE FINDING</span><h2>THIS IS<br/><em>SOME BULLSHIT.</em></h2><p>THE OFFICE DEMANDS AN IMMEDIATE END TO THE ITCH.</p></div>
          <div className="film-scene scene-three"><span className="scene-index">03 / THE EVIDENCE</span><h2>BALLS ITCH.<br/><em>ENOUGH IS ENOUGH.</em></h2><p>THE COMMITTEE DEMANDS LESS ITCH. NO MORE BULLSHIT.</p></div>
          <div className="film-scene scene-four"><span className="scene-index">04 / THE REQUEST</span><h2>THE ITCH<br/><em>WAS WARNED.</em></h2><p>THE COMPLAINT WAS FILED. THE MISSION CONTINUES.</p></div>
          <div className="intro-film-footer"><span>AN INDEPENDENT EDITORIAL PROJECT — NOT A CHARITY</span><a href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">SUPPORT NOCRAMPS <ArrowUpRight size={14}/></a></div>
        </div>
        <div className="intro-bottom"><span>THE FILM WILL END. THE MISSION WILL NOT.</span><button onClick={closeIntro}>SKIP INTRO <ArrowUpRight size={13} /></button></div>
        <span className="intro-index">NC—001</span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Nocramps home">NC<span>®</span></a>
        <nav className={menu ? "nav nav--open" : "nav"}>
          <a href="#reality" onClick={() => setMenu(false)}>THE RECORD</a>
          <a href="#principles" onClick={() => setMenu(false)}>THE MANIFESTO</a>
          <a href="#experiences" onClick={() => setMenu(false)}>CASE FILES</a>
          <a href="#about" onClick={() => setMenu(false)}>THE OFFICE</a>
        </nav>
        <button className="emergency-trigger" onClick={() => setBroadcast(true)}> <span className="emergency-light" /> EMERGENCY BROADCAST <ArrowUpRight size={13} /></button>
        <a className="header-cta" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">SUPPORT THE PROJECT <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </header>

      <section className="hero cinema-chapter" id="top">
        <div className="hero-meta"><span>NOCRAMPS® — THE ANTI-ITCH ADMINISTRATION</span><span>VOL. 01 / THE ANTI-ITCH AGENDA</span></div>
        <div className="hero-title-wrap">
          <p className="eyebrow hero-eyebrow"><span className="dot" /> GOVERNMENT-LEVEL SERIOUSNESS / ZERO ACTUAL AUTHORITY</p>
          <h1>BALLS<br /><em>ITCH.</em> <span className="outline-word">WE OBJECT.</span></h1>
          <div className="hero-bottom">
            <p className="hero-deck">NOCRAMPS exists for one reason: to make balls itch less of a daily nuisance. Because this crap has gone on long enough. We take the issue with completely unnecessary seriousness, document the complaints, and keep the mission moving. Less itch. More peace. That's the whole brief.</p>
            <a href="#reality" className="round-link" aria-label="Scroll to the record"><ArrowDownRight size={25} /></a>
          </div>
        </div>
        <div className="hero-image cinematic-image">
          <div className="hero-image-grain" />
          <div className="film-frame"><span>CAMERA 01</span><span>SUBJECT: STILL PRETENDING</span><span>00:00:01:24</span></div>
          <div className="hero-image-copy"><span>OBSERVE / ENDURE / DENY</span><span>THE BODY HAS FILED ANOTHER COMPLAINT</span></div>
          <div className="hero-image-stamp">NOT<br />FINE<br />ACTUALLY</div>
        </div>
        <div className="hero-caption"><span>01 / THE GREAT WAR AGAINST ITCH</span><span>SCROLL. THE RECORD IS LONG. ↓</span></div>
      </section>

      <section className="primary-support-bar cinema-chapter" aria-label="Support NOCRAMPS">
        <div><span>THE CAMPAIGN NEEDS BACKING</span><strong>KEEP THE ANTI-ITCH PROJECT RUNNING.</strong><p>Independent project. Reader-supported. Every contribution helps maintain the site and produce campaign work.</p></div>
        <a href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">CONTRIBUTE NOW <ArrowUpRight size={18}/></a>
      </section>

      <div className="ticker cinema-chapter" aria-label="Project statements"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>BALLS ITCH <b>✳</b> THIS IS SOME BULLSHIT <b>✳</b> LESS ITCH MORE PEACE <b>✳</b> </span>)}</div></div>

      <section className="propaganda-wall cinema-chapter" id="propaganda" aria-label="NOCRAMPS propaganda poster wall">
        <div className="propaganda-heading"><span>FIELD CAMPAIGN / PRINT DIVISION</span><span>POSTERS 001—003 / DISPLAY ACTIVE</span></div>
        <div className="poster-grid">
          <article className="campaign-poster poster-one"><span className="poster-topline">NOCRAMPS® / PUBLIC NOTICE 001</span><h2>ITCH<br/><em>IS NOT</em><br/>POLICY.</h2><div className="poster-bottom"><span>DEPARTMENT OF ITCH AFFAIRS</span><b>001</b></div><span className="poster-stamp">REJECTED</span></article>
          <article className="campaign-poster poster-two"><span className="poster-topline">OFFICIAL CAMPAIGN / 002</span><div className="poster-symbol">NC</div><h2>MAKE<br/>PEACE.<br/><em>NOT ITCH.</em></h2><div className="poster-bottom"><span>LESS ITCH. MORE PEACE.</span><b>002</b></div></article>
          <article className="campaign-poster poster-three"><span className="poster-topline">FIELD ORDER / 003 — URGENT</span><h2>THE<br/>ITCH<br/><em>ENDS<br/>HERE.</em></h2><div className="poster-bottom"><span>FILE YOUR OBJECTION</span><b>003</b></div><span className="poster-cross">×</span></article>
        </div>
        <p className="propaganda-footnote">THREE POSTERS. ONE OBJECTIVE. AN UNREASONABLE AMOUNT OF PRINTING.</p>
      </section>

      <section className="counter-strip cinema-chapter" aria-label="Decorative simulated complaint counter"><div><span className="eyebrow">OFFICE FILE REGISTER / SIMULATED COUNTER</span><strong>{String(fileCount).padStart(3, "0")}</strong><span className="counter-caption">COMPLAINT FILES IN THIS FICTIONAL DISPLAY</span></div><p>THE PAPERWORK IS RIDICULOUS.<br/><em>THE ITCH IS WORSE.</em></p></section>

      <section className="dispatch section-pad cinema-chapter" id="reality">
        <div className="section-label"><span>01 — THE RECORD</span><span>BALLS ITCH / THE OFFICIAL RECORD</span></div>
        <div className="dispatch-grid">
          <div className="dispatch-aside"><span className="vertical-note">OFFICE OF GENERAL ENDURANCE</span><span className="big-index">01<span>.</span></span></div>
          <div className="dispatch-main">
            <p className="eyebrow">LET THE RECORD ITCH LESS</p>
            <h2 className="reveal">THE ITCH<br />HAS BEEN<br /><em>REPORTED.</em><br /><span className="serif-italic">We demand relief.</span></h2>
            <div className="dispatch-copy reveal">
              <p>An itch should not require a full administrative response. Yet here we are, convening committees and documenting this deeply unnecessary itchy bullshit.</p>
              <p>Our position is simple: balls itch is the problem. NOCRAMPS is the unnecessarily formal response. This is an independent creative project, not a medical service and not a source of medical advice.</p>
              <a href="#principles" className="text-link">READ THE MISSION <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto manifesto-v2 cinema-chapter" id="principles">
        <div className="manifesto-top"><span>02 — THE MISSION</span><span>APPROVED BY THE ITCH COMMITTEE</span></div>
        <div className="manifesto-content">
          <p className="eyebrow">A VERY SPECIFIC DECLARATION</p>
          <h2 className="reveal">BALLS SHOULD<br />BE LEFT IN<br /><em>PEACE.</em></h2>
          <div className="manifesto-declarations">
            <p><b>I.</b> Balls itch. This office recognises the complaint.</p>
            <p><b>II.</b> Comfort is not a luxury. It is the damn point.</p>
            <p><b>III.</b> The itch is not the boss of anybody. Tell that annoying bastard to back off.</p>
            <p><b>IV.</b> The complaint deserves a proper hearing, not another useless fucking shrug.</p>
            <p><b>V.</b> Less itch. More peace. End of discussion.</p>
          </div>
          <div className="manifesto-foot"><p>NO GRAND THEORY. NO SIDE QUESTS. ONE MISSION: LESS BALLS ITCH. FUCKING FINALLY.</p><div className="manifesto-seal"><span>DECLARATION</span><strong>NC</strong><span>ARTICLE<br />001—005</span></div></div>
        </div>
      </section>

      <section className="support-section cinema-chapter" id="support">
        <div className="support-kicker"><span>03 — THE ITCH RELIEF FUND</span><span>INDEPENDENT / READER-SUPPORTED</span></div>
        <div className="support-grid">
          <div><p className="eyebrow">THE ANTI-ITCH WAR CHEST</p><h2>FUND THE<br/><em>FIGHT AGAINST ITCH.</em></h2></div>
          <div className="support-copy"><p>NOCRAMPS is an independent creative project with one mission: less balls itch. Contributions go toward maintaining this website and producing the campaign’s creative work, reports and updates. This is not a charity, medical service or tax-deductible donation programme.</p><p className="support-small">Support the project directly. No guilt. No pressure. Just backing for the anti-itch agenda.</p><a className="donate-button" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">MAKE A CONTRIBUTION <ArrowUpRight size={18}/></a></div>
        </div>
      </section>

      <section className="field-notes section-pad cinema-chapter" id="experiences">
        <div className="section-label"><span>04 — CASE FILES</span><span>SELECTED INCIDENTS / NAMES WITHHELD</span></div>
        <div className="field-heading reveal"><h2>THE ITCH<br /><em>FILES.</em></h2><p>Four official reports from the ongoing campaign against this persistent itchy crap.</p></div>
        <div className="notes-list">{notes.map((note)=><article className="note reveal" key={note.n}><span className="note-number">{note.n}</span><div className="note-body"><span className="eyebrow">{note.tag}</span><h3>{note.title}</h3><p>{note.copy}</p></div><div className="note-status"><span>{note.mark}</span><MoveUpRight size={19} /></div></article>)}</div>
        <p className="disclaimer">NOCRAMPS IS AN INDEPENDENT CREATIVE PROJECT, NOT A MEDICAL SERVICE OR CHARITY. Its anti-itch mission is comedic and does not make medical claims.</p>
      </section>

      <section className="final-bulletin cinema-chapter" aria-label="Final campaign bulletin"><span className="eyebrow">FINAL BULLETIN / NOCRAMPS FIELD OFFICE</span><div className="bulletin-lines"><p>THE ITCH WAS WARNED.</p><p>THE COMPLAINT WAS FILED.</p><p>THE MISSION CONTINUES.</p><p className="bulletin-last">FUCK THE ITCH.</p></div><span className="bulletin-stamp">FILE CLOSED<br/>MISSION ACTIVE</span></section>


      <section className="typography-sequence cinema-chapter" aria-label="Cinematic mission statements">
        <div className="sequence-meta"><span>NOCRAMPS® / THE STATEMENT</span><span>THREE FRAMES / ONE MISSION</span></div>
        <div className="sequence-frame sequence-frame-one"><span className="sequence-index">FRAME 01 — THE FACT</span><p className="sequence-line reveal">THE ITCH<br/><em>IS REAL.</em></p><span className="sequence-note">A FORMAL RECORD OF A VERY UNWELCOME DISTURBANCE.</span></div>
        <div className="sequence-frame sequence-frame-two"><span className="sequence-index">FRAME 02 — THE POSITION</span><p className="sequence-line reveal">COMFORT<br/><em>IS NON-NEGOTIABLE.</em></p><span className="sequence-note">NO MORE SHRUGS. NO MORE ITCH-RELATED NONSENSE.</span></div>
        <div className="sequence-frame sequence-frame-three"><span className="sequence-index">FRAME 03 — THE ORDER</span><p className="sequence-line reveal">LESS ITCH.<br/><em>MORE PEACE.</em></p><span className="sequence-note">THE OFFICE HAS MADE ITS POSITION CLEAR.</span></div>
        <div className="sequence-footer"><span>END OF STATEMENT / CONTINUE TO FINAL TRANSMISSION</span><span>NC—003</span></div>
      </section>
      <section className="closing cinema-chapter" id="about">
        <div className="closing-top"><span>NOCRAMPS® / THE ANTI-ITCH ADMINISTRATION</span><span>END OF REPORT / THE MISSION CONTINUES</span></div>
        <h2 className="reveal">LESS<br /><em>BALLS ITCH.</em><br /><span>MORE PEACE.</span></h2>
        <div className="closing-bottom"><p>ONE MISSION. ONE ENEMY.<br />THE ITCH CAN FUCK RIGHT OFF.</p><a href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer" className="back-top">MAKE A CONTRIBUTION <ArrowUpRight size={15} /></a></div>
      </section>

      {broadcast && <div className="broadcast-overlay" role="dialog" aria-modal="true" aria-labelledby="broadcast-title"><div className="broadcast-scanlines" /><div className="broadcast-top"><span><i className="broadcast-live-dot" /> NOCRAMPS EMERGENCY NETWORK</span><span>TRANSMISSION 001 / PRIORITY RED</span></div><div className="broadcast-content"><span className="broadcast-kicker">OFFICIAL INTERRUPTION / ALL FIELD UNITS</span><h2 id="broadcast-title">THIS IS<br/><em>NOT</em> A DRILL.</h2><div className="broadcast-rule" /><p className="broadcast-message">A BALLS-ITCH EVENT HAS BEEN REPORTED.</p><p className="broadcast-subcopy">Remain calm. Maintain your dignity. Direct all complaints to the Department of Itch Affairs. The situation is being treated with an entirely unnecessary level of seriousness.</p><strong className="broadcast-order">LESS ITCH. MORE PEACE. THAT IS THE ORDER.</strong></div><div className="broadcast-bottom"><span>NOCRAMPS® / INDEPENDENT CAMPAIGN ALERT</span><button onClick={() => setBroadcast(false)}>ACKNOWLEDGE &amp; DISMISS <X size={15}/></button></div></div>}


      <section className="end-credits cinema-chapter" aria-label="NOCRAMPS end credits">
        <div className="credits-header"><span>NOCRAMPS® ORIGINAL CAMPAIGN</span><span>END CREDITS / TRANSMISSION COMPLETE</span></div>
        <div className="credits-window"><div className="credits-roll">
          <p className="credits-overline">AN INDEPENDENT CREATIVE PROJECT</p>
          <h2>NOCRAMPS<span>®</span></h2>
          <p className="credits-tagline">THE ANTI-ITCH OFFICE</p>
          <div className="credits-rule" />
          <p className="credits-label">THE MISSION</p><p className="credits-large">LESS BALLS ITCH.<br/><em>MORE PEACE.</em></p>
          <p className="credits-label">THE RECORD</p><p>COMPLAINTS RECEIVED<br/>FILES MAINTAINED<br/>THE ITCH FORMALLY OBJECTED TO</p>
          <p className="credits-label">PRODUCED BY</p><p>THE NOCRAMPS FIELD OFFICE</p>
          <p className="credits-label">SUPPORTED BY</p><p>EVERYONE BACKING THE ANTI-ITCH PROJECT</p>
          <div className="credits-rule" />
          <p className="credits-final">THE ITCH WAS WARNED.<br/>THE MISSION CONTINUES.</p>
          <a className="credits-cta" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">KEEP THE PROJECT RUNNING <ArrowUpRight size={17}/></a>
          <p className="credits-small">NO CHARITY. NO MEDICAL CLAIMS. JUST ONE VERY SPECIFIC MISSION.</p>
          <p className="credits-endmark">NC—001 / END OF TRANSMISSION</p>
        </div></div>
      </section>
      <footer className="footer"><a href="#top" className="footer-mark">NC<span>®</span></a><span>© 2026 NOCRAMPS. INDEPENDENT ANTI-ITCH ADMINISTRATION.</span><span>PLEASE FILE ALL ITCH COMPLAINTS HERE.</span><a className="footer-support" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">CONTRIBUTE ↗</a></footer>
    </main>
  );
}
