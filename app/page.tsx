"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";

const notes = [
  { n: "01", tag: "PHYSICAL MATTERS", title: "The body has submitted another complaint", copy: "A mysterious ache. A back making its position known. A stomach choosing the least convenient possible moment. The committee acknowledges receipt of these concerns and recommends, for once, not pretending they are imaginary.", mark: "CASE OPEN" },
  { n: "02", tag: "EMOTIONAL ADMINISTRATION", title: "“I'm fine” remains the official statement", copy: "It is brief, efficient and requires no follow-up questions. It is also occasionally inaccurate. The department recognises that men may experience stress, loneliness, uncertainty and approximately seventeen things they have not found the words for.", mark: "UNDER REVIEW" },
  { n: "03", tag: "PUBLIC EXPECTATIONS", title: "Being the reliable one is a full-time position", copy: "Fix it. Carry it. Sort it out. Do not make it weird. The job description is extensive; the benefits package remains unclear. Even dependable people are permitted to have a difficult Tuesday.", mark: "NO CLEAR POLICY" },
];

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 5200);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, []);

  const closeIntro = () => setIntro(false);

  return (
    <main>
      <div className="scroll-progress" style={{ width: progress + "%" }} />
      <div className={intro ? "intro intro--visible" : "intro intro--gone"} aria-hidden={!intro}>
        <div className="intro-atmosphere"><i /><i /><i /></div>
        <div className="intro-top"><span>NOCRAMPS®</span><span>OFFICE OF EVERYDAY MALE DIFFICULTIES</span></div>
        <div className="intro-center">
          <span className="intro-kicker">A MATTER OF CONSIDERABLE IMPORTANCE</span>
          <h2 className="intro-statement"><span>HE SAID</span><em>“IT'S NOTHING.”</em><span>IT WAS SOMETHING.</span></h2>
          <div className="intro-subline"><span>THE RECORD WILL SHOW THAT HE WAS, IN FACT, NOT FINE.</span><b>FILE NO. 001</b></div>
        </div>
        <div className="intro-bottom"><span>PLEASE REMAIN COMPOSED. OR DON'T.</span><button onClick={closeIntro}>PROCEED WITH DIGNITY <ArrowUpRight size={13} /></button></div>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Nocramps home">NC<span>®</span></a>
        <nav className={menu ? "nav nav--open" : "nav"}>
          <a href="#reality" onClick={() => setMenu(false)}>THE SITUATION</a>
          <a href="#principles" onClick={() => setMenu(false)}>OFFICIAL POSITION</a>
          <a href="#experiences" onClick={() => setMenu(false)}>CASE FILES</a>
          <a href="#about" onClick={() => setMenu(false)}>THE PROJECT</a>
        </nav>
        <a className="header-cta" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">FUND THE PAPERWORK <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta"><span>NOCRAMPS® — EST. FOR REASONS</span><span>THE MALE CONDITION / A PRELIMINARY REPORT</span></div>
        <div className="hero-title-wrap">
          <p className="eyebrow hero-eyebrow"><span className="dot" /> AN ONGOING MATTER</p>
          <h1>MEN ARE<br /><em>NOT</em> <span className="outline-word">MAINTENANCE-FREE.</span></h1>
          <div className="hero-bottom">
            <p className="hero-deck">A serious-looking record of the aches, expectations and quiet negotiations involved in being a man. No conclusions have been reached. Several complaints have been filed.</p>
            <a href="#reality" className="round-link" aria-label="Scroll to the situation"><ArrowDownRight size={25} /></a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-grain" />
          <div className="hero-image-copy"><span>OBSERVATION / DOCUMENTATION / DENIAL</span><span>THE MATTER REMAINS UNRESOLVED</span></div>
          <div className="hero-image-stamp">UNDER<br />SERIOUS<br />CONSIDERATION</div>
        </div>
        <div className="hero-caption"><span>01 / A BRIEF HISTORY OF “I'M GOOD”</span><span>SCROLL TO CONTINUE ↓</span></div>
      </section>

      <div className="ticker" aria-label="Project statements"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>THE BODY HAS REQUESTED A MEETING <b>✳</b> THE MEETING HAS BEEN POSTPONED <b>✳</b></span>)}</div></div>

      <section className="dispatch section-pad" id="reality">
        <div className="section-label"><span>01 — THE SITUATION</span><span>PRELIMINARY FINDINGS / SUBJECT TO DENIAL</span></div>
        <div className="dispatch-grid">
          <div className="dispatch-aside"><span className="vertical-note">OFFICE OF GENERAL ENDURANCE</span><span className="big-index">01<span>.</span></span></div>
          <div className="dispatch-main">
            <p className="eyebrow">A PATTERN HAS BEEN OBSERVED</p>
            <h2>He was told<br />to <em>be strong.</em><br />So he became<br /><span className="serif-italic">very quiet.</span></h2>
            <div className="dispatch-copy">
              <p>There is a familiar expectation that men should be capable, calm, useful and largely unaffected by events. Ideally all at once. Preferably without requiring a calendar invitation to discuss how they are doing.</p>
              <p>Some men learn to minimise pain, hide uncertainty or turn every difficult conversation into a joke. Not every man lives this way, and no single explanation fits everyone. Still, the pressure to have everything handled can be real. The fact that someone is functioning does not mean nothing is going on.</p>
              <a href="#principles" className="text-link">VIEW THE OFFICIAL POSITION <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="principles">
        <div className="manifesto-top"><span>02 — OFFICIAL POSITION</span><span>ADOPTED AFTER EXTENSIVE THINKING</span></div>
        <div className="manifesto-content">
          <p className="eyebrow">A STATEMENT OF UNREASONABLE CLARITY</p>
          <h2>MEN ARE<br />PEOPLE.<br /><em>THIS IS NOT NEWS.</em></h2>
          <div className="manifesto-foot"><p>They get tired. They get worried. They need care, friendship and the occasional uninterrupted afternoon. Strength is useful. So is being able to say, “Actually, today has been a lot.”</p><div className="manifesto-seal"><span>NOTED</span><strong>NC</strong><span>MATTER<br />ACKNOWLEDGED</span></div></div>
        </div>
      </section>

      <section className="field-notes section-pad" id="experiences">
        <div className="section-label"><span>03 — CASE FILES</span><span>SELECTED INCIDENTS / NO FINAL VERDICT</span></div>
        <div className="field-heading"><h2>THE MATTER<br /><em>IS STILL ONGOING.</em></h2><p>Experiences vary. The paperwork, regrettably, does not. A few recurring entries from the unofficial record.</p></div>
        <div className="notes-list">{notes.map((note)=><article className="note" key={note.n}><span className="note-number">{note.n}</span><div className="note-body"><span className="eyebrow">{note.tag}</span><h3>{note.title}</h3><p>{note.copy}</p></div><div className="note-status"><span>{note.mark}</span><MoveUpRight size={19} /></div></article>)}</div>
        <p className="disclaimer">NOCRAMPS IS AN INDEPENDENT EDITORIAL PROJECT. IT IS NOT A MEDICAL SERVICE OR CHARITY. The humour is dry; the people and their experiences are real. Persistent pain or distress deserves proper attention.</p>
      </section>

      <section className="closing" id="about">
        <div className="closing-top"><span>NOCRAMPS® / THE OFFICE REMAINS OPEN</span><span>END OF REPORT / NOT THE END OF THE MATTER</span></div>
        <h2>PLEASE<br /><em>TAKE IT</em><br /><span>UP WITH YOURSELF.</span></h2>
        <div className="closing-bottom"><p>Take the body seriously.<br />Take the performance of being fine less seriously.</p><a href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer" className="back-top">SUPPORT THIS PROJECT <ArrowUpRight size={15} /></a></div>
      </section>

      <footer className="footer"><a href="#top" className="footer-mark">NC<span>®</span></a><span>© 2026 NOCRAMPS. AN INDEPENDENT EDITORIAL PROJECT.</span><span>THIS CONCLUDES THE REPORT. FOR NOW.</span><a className="footer-support" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">CONTRIBUTE ↗</a></footer>
    </main>
  );
}
