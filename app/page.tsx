"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X, ArrowRight, MoveUpRight } from "lucide-react";

const notes = [
  { n: "01", tag: "THE LOWER ABDOMEN", title: "The emergency meeting", copy: "A stomach that chooses the worst possible moment to become a breaking-news event.", mark: "UNSCHEDULED" },
  { n: "02", tag: "THE GENERAL DISCOMFORT", title: "An itch without a plot", copy: "No explanation. No warning. Just a deeply inconvenient reminder that the body has opinions.", mark: "UNRESOLVED" },
  { n: "03", tag: "THE DAILY STRUGGLE", title: "The waistband dispute", copy: "A quiet conflict between fabric, weather and the human desire to simply get on with the day.", mark: "ONGOING" },
];

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 2500);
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
      <div className={`intro ${intro ? "intro--visible" : "intro--gone"}`} aria-hidden={!intro}>
        <div className="intro-top"><span>NOCRAMPS®</span><span>INDEPENDENT OBSERVATORY / 001</span></div>
        <div className="intro-center"><span className="intro-kicker">A PUBLIC SERVICE ANNOUNCEMENT</span><div className="intro-word">NO<span>CRAMPS</span><i>.</i></div><div className="intro-line" /></div>
        <div className="intro-bottom"><span>THE BODY HAS FILED A COMPLAINT.</span><button onClick={closeIntro}>SKIP INTRO ↗</button></div>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Nocramps home">NC<span>®</span></a>
        <nav className={menu ? "nav nav--open" : "nav"}>
          <a href="#dispatch" onClick={() => setMenu(false)}>THE DISPATCH</a>
          <a href="#manifesto" onClick={() => setMenu(false)}>MANIFESTO</a>
          <a href="#field-notes" onClick={() => setMenu(false)}>FIELD NOTES</a>
          <a href="#about" onClick={() => setMenu(false)}>ABOUT</a>
        </nav>
        <a className="header-cta" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">SUPPORT NOCRAMPS <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta"><span>VOL. 01 — THE HUMAN CONDITION</span><span>EST. ON A BAD DAY</span></div>
        <div className="hero-title-wrap">
          <p className="eyebrow hero-eyebrow"><span className="dot" /> A VERY UNOFFICIAL PUBLICATION</p>
          <h1>THE BODY<br /><em>HAS</em> <span className="outline-word">OPINIONS.</span></h1>
          <div className="hero-bottom">
            <p className="hero-deck">A field guide to the small, ridiculous, deeply inconvenient things that happen to being human.</p>
            <a href="#dispatch" className="round-link" aria-label="Scroll to dispatch"><ArrowDownRight size={25} /></a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-grain" />
          <div className="hero-image-copy"><span>FIG. 001</span><span>THE EVERYDAY MALE CONDITION</span></div>
          <div className="hero-image-stamp">NOT<br />A MEDICAL<br />JOURNAL</div>
        </div>
        <div className="hero-caption"><span>01 / A STUDY IN MINOR CATASTROPHES</span><span>SCROLL TO INVESTIGATE ↓</span></div>
      </section>

      <div className="ticker" aria-label="Movement motto"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>EQUAL RIGHTS FOR EVERYDAY DISCOMFORT <b>✳</b> THE BODY IS NOT A SILENT PARTNER <b>✳</b></span>)}</div></div>

      <section className="dispatch section-pad" id="dispatch">
        <div className="section-label"><span>01 — THE DISPATCH</span><span>READ THE ROOM / READ THE BODY</span></div>
        <div className="dispatch-grid">
          <div className="dispatch-aside"><span className="vertical-note">A NOTE FROM THE EDITORS — 30 NOV 2026</span><span className="big-index">01<span>.</span></span></div>
          <div className="dispatch-main">
            <p className="eyebrow">LET THE RECORD SHOW</p>
            <h2>Some days,<br />the <em>body</em> is<br />the main <span className="serif-italic">problem.</span></h2>
            <div className="dispatch-copy"><p>There are days when your stomach has its own agenda. Days when an itch appears with absolutely no regard for timing, location or social etiquette. Days when a perfectly ordinary afternoon becomes a full administrative incident.</p><p>We are not here to compare anyone's pain. We are here to give the small, absurd inconveniences of life the unnecessarily serious editorial treatment they deserve.</p><a href="#manifesto" className="text-link">READ OUR POSITION <ArrowUpRight size={15} /></a></div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="manifesto">
        <div className="manifesto-top"><span>02 — THE MANIFESTO</span><span>ADOPTED WITHOUT A QUORUM</span></div>
        <div className="manifesto-content">
          <p className="eyebrow">A MODEST DECLARATION</p>
          <h2>WE DEMAND<br /><span>THE RIGHT</span><br />TO BE <em>UNCOMFORTABLE.</em></h2>
          <div className="manifesto-foot"><p>Not every inconvenience needs a movement. But this one has excellent typography.</p><div className="manifesto-seal"><span>THE</span><strong>NC</strong><span>COMMITTEE<br />OF MINOR ISSUES</span></div></div>
        </div>
      </section>

      <section className="field-notes section-pad" id="field-notes">
        <div className="section-label"><span>03 — FIELD NOTES</span><span>OBSERVATIONS / NOT DIAGNOSES</span></div>
        <div className="field-heading"><h2>THE DAILY<br /><em>REPORT.</em></h2><p>Three recurring headlines from the front lines of being mildly inconvenienced.</p></div>
        <div className="notes-list">{notes.map((note)=><article className="note" key={note.n}><span className="note-number">{note.n}</span><div className="note-body"><span className="eyebrow">{note.tag}</span><h3>{note.title}</h3><p>{note.copy}</p></div><div className="note-status"><span>{note.mark}</span><MoveUpRight size={19} /></div></article>)}</div>
        <p className="disclaimer">EDITORIAL DISCLAIMER: This is satire, not medical advice. Persistent, severe or concerning symptoms deserve proper medical attention.</p>
      </section>

      <section className="closing" id="about">
        <div className="closing-top"><span>NOCRAMPS® / AN INDEPENDENT SATIRICAL PUBLICATION</span><span>ISSUE 001 — THE BODY FILES BACK</span></div>
        <h2>IT'S NOT<br /><em>THAT DEEP.</em><br /><span>UNTIL IT IS.</span></h2>
        <div className="closing-bottom"><p>Take the discomfort seriously.<br />Take the publication less seriously.</p><a href="#top" className="back-top">BACK TO TOP <ArrowUpRight size={15} /></a></div>
      </section>

      <footer className="footer"><a href="#top" className="footer-mark">NC<span>®</span></a><span>© 2026 NOCRAMPS. ALL RIGHTS RESERVED. NONE OF THIS IS A MEDICAL OPINION.</span><span>MADE FOR THE MILDLY INCONVENIENCED.</span><a className="footer-support" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">DONATE ↗</a></footer>
    </main>
  );
}
