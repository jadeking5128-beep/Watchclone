"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";

const notes = [
  { n: "01", tag: "THE BODY", title: "The pain you keep postponing", copy: "The back that aches after another long day. The headache you work through. The appointment you keep moving to next week. Not every ache is a crisis. But pretending nothing is happening should not be the price of getting through the day.", mark: "STILL WAITING" },
  { n: "02", tag: "THE EXPECTATION", title: "“I'm fine.” The national anthem.", copy: "A short answer that can mean anything: tired, worried, overwhelmed, lonely, or simply not ready to explain. Men are not all the same. But plenty learn that silence is easier than finding the words.", mark: "HARD TO SAY" },
  { n: "03", tag: "THE EVERYDAY", title: "The small things add up", copy: "The waistband that never sits right. The stomach that picks the worst moment. The discomfort you laugh off because explaining it feels more awkward than enduring it.", mark: "ONGOING" },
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
        <div className="intro-top"><span>NOCRAMPS®</span><span>AN OBSERVATION ON BEING HUMAN / 001</span></div>
        <div className="intro-center">
          <span className="intro-kicker">A NOTE ON THE THINGS MEN CARRY</span>
          <h2 className="intro-statement"><span>YOU SAID</span><em>“I'M FINE.”</em><span>WE HEARD YOU.</span></h2>
          <div className="intro-subline"><span>THE BODY REMEMBERS WHAT THE MOUTH DISMISSES.</span><b>NOCRAMPS / 001</b></div>
        </div>
        <div className="intro-bottom"><span>THIS IS NOT A TEST OF TOUGHNESS.</span><button onClick={closeIntro}>ENTER THE STORY <ArrowUpRight size={13} /></button></div>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Nocramps home">NC<span>®</span></a>
        <nav className={menu ? "nav nav--open" : "nav"}>
          <a href="#dispatch" onClick={() => setMenu(false)}>THE REALITY</a>
          <a href="#manifesto" onClick={() => setMenu(false)}>THE MANIFESTO</a>
          <a href="#field-notes" onClick={() => setMenu(false)}>FIELD NOTES</a>
          <a href="#about" onClick={() => setMenu(false)}>ABOUT</a>
        </nav>
        <a className="header-cta" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">SUPPORT THE PROJECT <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta"><span>VOL. 01 — THE HUMAN CONDITION</span><span>FOR THE ONES WHO SHRUG IT OFF</span></div>
        <div className="hero-title-wrap">
          <p className="eyebrow hero-eyebrow"><span className="dot" /> AN UNOFFICIAL RECORD OF EVERYDAY STRUGGLE</p>
          <h1>MEN ARE<br /><em>NOT</em> <span className="outline-word">MACHINES.</span></h1>
          <div className="hero-bottom">
            <p className="hero-deck">The aches. The pressure. The things brushed aside with two words: “I'm fine.” This is about making room for the truth.</p>
            <a href="#dispatch" className="round-link" aria-label="Scroll to the reality"><ArrowDownRight size={25} /></a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-grain" />
          <div className="hero-image-copy"><span>FIG. 001</span><span>NO AWARD FOR ENDURING EVERYTHING</span></div>
          <div className="hero-image-stamp">SEEN.<br />NOT ALWAYS<br />SAID.</div>
        </div>
        <div className="hero-caption"><span>01 / THE WEIGHT OF “IT'S NOTHING”</span><span>SCROLL TO READ ↓</span></div>
      </section>

      <div className="ticker" aria-label="Movement motto"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>YOU DO NOT HAVE TO EARN THE RIGHT TO REST <b>✳</b> DISCOMFORT IS NOT A PERSONALITY <b>✳</b></span>)}</div></div>

      <section className="dispatch section-pad" id="dispatch">
        <div className="section-label"><span>01 — THE REALITY</span><span>NOT A COMPETITION / NOT A DIAGNOSIS</span></div>
        <div className="dispatch-grid">
          <div className="dispatch-aside"><span className="vertical-note">A NOTE FROM THE EDITORS — ISSUE 001</span><span className="big-index">01<span>.</span></span></div>
          <div className="dispatch-main">
            <p className="eyebrow">LET'S STOP CALLING EVERYTHING “NOTHING”</p>
            <h2>He learned<br />to <em>take it.</em><br />Not to <span className="serif-italic">talk.</span></h2>
            <div className="dispatch-copy">
              <p>Somewhere along the way, a lot of men learn a strange rule: keep moving. Don't make a scene. Don't complain. If something hurts, wait it out. If life gets heavy, make a joke and change the subject.</p>
              <p>It can look like strength from the outside. Sometimes it is just a person who never got shown another way. The stomach trouble, the exhaustion, the anxiety, the quiet worry about being enough — none of it becomes less real because it goes unmentioned.</p>
              <a href="#manifesto" className="text-link">READ THE DECLARATION <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="manifesto">
        <div className="manifesto-top"><span>02 — THE MANIFESTO</span><span>ADOPTED WITHOUT A QUORUM</span></div>
        <div className="manifesto-content">
          <p className="eyebrow">A MODEST DECLARATION</p>
          <h2>YOU CAN BE<br /><span>STRONG</span><br />AND STILL <em>SAY IT HURTS.</em></h2>
          <div className="manifesto-foot"><p>Strength is not silence. Looking after yourself is not a failure of character. You are allowed to ask for help before everything becomes unbearable.</p><div className="manifesto-seal"><span>THE</span><strong>NC</strong><span>COMMITTEE<br />OF MINOR ISSUES</span></div></div>
        </div>
      </section>

      <section className="field-notes section-pad" id="field-notes">
        <div className="section-label"><span>03 — FIELD NOTES</span><span>OBSERVATIONS / HUMAN STORIES</span></div>
        <div className="field-heading"><h2>THE THINGS<br /><em>WE CARRY.</em></h2><p>Not every struggle is visible. Not every story sounds the same. These are a few places to start listening.</p></div>
        <div className="notes-list">{notes.map((note)=><article className="note" key={note.n}><span className="note-number">{note.n}</span><div className="note-body"><span className="eyebrow">{note.tag}</span><h3>{note.title}</h3><p>{note.copy}</p></div><div className="note-status"><span>{note.mark}</span><MoveUpRight size={19} /></div></article>)}</div>
        <p className="disclaimer">A SATIRICAL EDITORIAL PROJECT, NOT MEDICAL ADVICE. Persistent pain or distress deserves care from a qualified professional. Asking for help is not weakness.</p>
      </section>

      <section className="closing" id="about">
        <div className="closing-top"><span>NOCRAMPS® / AN INDEPENDENT SATIRICAL PUBLICATION</span><span>ISSUE 001 — THE BODY FILES BACK</span></div>
        <h2>YOU DON'T<br /><em>HAVE TO</em><br /><span>SHRUG IT OFF.</span></h2>
        <div className="closing-bottom"><p>Take your body seriously.<br />Take the pressure off being invincible.</p><a href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer" className="back-top">SUPPORT THE PROJECT <ArrowUpRight size={15} /></a></div>
      </section>

      <footer className="footer"><a href="#top" className="footer-mark">NC<span>®</span></a><span>© 2026 NOCRAMPS. AN EDITORIAL SATIRE PROJECT.</span><span>YOU ARE ALLOWED TO BE HUMAN.</span><a className="footer-support" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">DONATE ↗</a></footer>
    </main>
  );
}
