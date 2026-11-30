"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";

const notes = [
  { n: "01", tag: "PHYSICAL HEALTH", title: "Pain should not have to become unbearable", copy: "A recurring ache. Exhaustion that never seems to lift. A health concern put off because work, money, responsibility or embarrassment comes first. These experiences deserve attention before they become impossible to ignore.", mark: "TAKE IT SERIOUSLY" },
  { n: "02", tag: "EMOTIONAL HEALTH", title: "When “I'm fine” becomes the only answer", copy: "Sometimes those words mean exactly what they say. Sometimes they cover worry, grief, pressure or a feeling that is difficult to explain. Men are not a single story. But no one should feel that honesty makes them less worthy of respect.", mark: "MAKE ROOM TO SPEAK" },
  { n: "03", tag: "EVERYDAY PRESSURE", title: "The weight of always being dependable", copy: "Being expected to provide, solve, protect and stay composed can leave little room to admit uncertainty. Responsibility matters. So does having people and places where you do not have to carry everything alone.", mark: "YOU MATTER TOO" },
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
        <div className="intro-top"><span>NOCRAMPS</span><span>AWARENESS / MEN'S WELLBEING</span></div>
        <div className="intro-center">
          <span className="intro-kicker">A CONVERSATION THAT SHOULD NOT BE AVOIDED</span>
          <h2 className="intro-statement"><span>THEY ASK</span><em>“ARE YOU OKAY?”</em><span>HE SAYS YES.</span></h2>
          <div className="intro-subline"><span>WHAT GOES UNEXPRESSED STILL DESERVES TO BE HEARD.</span><b>NOCRAMPS / 001</b></div>
        </div>
        <div className="intro-bottom"><span>MEN DESERVE TO BE HEARD.</span><button onClick={closeIntro}>READ THE MESSAGE <ArrowUpRight size={13} /></button></div>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Nocramps home">NC<span>®</span></a>
        <nav className={menu ? "nav nav--open" : "nav"}>
          <a href="#reality" onClick={() => setMenu(false)}>THE ISSUE</a>
          <a href="#principles" onClick={() => setMenu(false)}>WHAT MATTERS</a>
          <a href="#experiences" onClick={() => setMenu(false)}>EXPERIENCES</a>
          <a href="#about" onClick={() => setMenu(false)}>ABOUT</a>
        </nav>
        <a className="header-cta" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">SUPPORT THIS WORK <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta"><span>NOCRAMPS — AWARENESS PROJECT</span><span>MEN'S HEALTH & HUMAN DIGNITY</span></div>
        <div className="hero-title-wrap">
          <p className="eyebrow hero-eyebrow"><span className="dot" /> LISTEN BEYOND THE WORDS</p>
          <h1>MEN ARE<br /><em>HUMAN.</em><br /><span className="outline-word">LET THEM FEEL.</span></h1>
          <div className="hero-bottom">
            <p className="hero-deck">Men experience pain, fear, loneliness and pressure. Too often, they are expected to carry it quietly. Their experiences deserve to be taken seriously.</p>
            <a href="#reality" className="round-link" aria-label="Scroll to the issue"><ArrowDownRight size={25} /></a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-grain" />
          <div className="hero-image-copy"><span>LISTEN / UNDERSTAND / SUPPORT</span><span>EVERY PERSON HAS A STORY</span></div>
          <div className="hero-image-stamp">HEARD.<br />RESPECTED.<br />SUPPORTED.</div>
        </div>
        <div className="hero-caption"><span>01 / THE COST OF KEEPING QUIET</span><span>SCROLL TO READ ↓</span></div>
      </section>

      <div className="ticker" aria-label="Core message"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>MEN'S EXPERIENCES DESERVE TO BE TAKEN SERIOUSLY <b>✳</b> LISTEN WITHOUT JUDGEMENT <b>✳</b></span>)}</div></div>

      <section className="dispatch section-pad" id="reality">
        <div className="section-label"><span>01 — THE ISSUE</span><span>VISIBILITY / UNDERSTANDING / SUPPORT</span></div>
        <div className="dispatch-grid">
          <div className="dispatch-aside"><span className="vertical-note">A STATEMENT ON MEN'S WELLBEING</span><span className="big-index">01<span>.</span></span></div>
          <div className="dispatch-main">
            <p className="eyebrow">SILENCE SHOULD NEVER BE THE EXPECTATION</p>
            <h2>He was told<br />to <em>be strong.</em><br />Who told him<br /><span className="serif-italic">he could speak?</span></h2>
            <div className="dispatch-copy">
              <p>Many men grow up hearing that they should be tough, dependable and composed. They may learn to hide uncertainty, minimise pain or keep difficult feelings to themselves because they fear being judged, dismissed or misunderstood.</p>
              <p>That pressure is not the whole story of being a man, and it does not affect everyone in the same way. But where it exists, it can make asking for support feel harder than it should. Physical pain matters. Emotional pain matters. A person's worth is not measured by how much they can endure without speaking.</p>
              <a href="#principles" className="text-link">READ OUR PRINCIPLES <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="principles">
        <div className="manifesto-top"><span>02 — WHAT MATTERS</span><span>DIGNITY IS NOT CONDITIONAL</span></div>
        <div className="manifesto-content">
          <p className="eyebrow">A BASIC PRINCIPLE OF HUMAN DIGNITY</p>
          <h2>STRENGTH<br />DOES NOT<br />REQUIRE <em>SILENCE.</em></h2>
          <div className="manifesto-foot"><p>Men deserve care, friendship, understanding and room to speak honestly. Asking for help is not a failure. Listening is not weakness. Support should be available before someone reaches a breaking point.</p><div className="manifesto-seal"><span>EVERY</span><strong>MAN</strong><span>DESERVES<br />TO BE HEARD</span></div></div>
        </div>
      </section>

      <section className="field-notes section-pad" id="experiences">
        <div className="section-label"><span>03 — EXPERIENCES THAT MATTER</span><span>HEALTH / EXPECTATIONS / CONNECTION</span></div>
        <div className="field-heading"><h2>NO ONE<br /><em>SHOULD CARRY IT ALONE.</em></h2><p>There is no single way to be a man. These experiences are not universal, but they are real for many people and deserve thoughtful attention.</p></div>
        <div className="notes-list">{notes.map((note)=><article className="note" key={note.n}><span className="note-number">{note.n}</span><div className="note-body"><span className="eyebrow">{note.tag}</span><h3>{note.title}</h3><p>{note.copy}</p></div><div className="note-status"><span>{note.mark}</span><MoveUpRight size={19} /></div></article>)}</div>
        <p className="disclaimer">NOCRAMPS IS AN AWARENESS PROJECT, NOT A MEDICAL SERVICE. If you are concerned about your physical or mental health, consider speaking with a qualified healthcare professional or someone you trust. You deserve support and care.</p>
      </section>

      <section className="closing" id="about">
        <div className="closing-top"><span>NOCRAMPS / MEN'S WELLBEING & AWARENESS</span><span>LISTEN. ACKNOWLEDGE. SUPPORT.</span></div>
        <h2>YOU DO NOT<br /><em>HAVE TO</em><br /><span>FACE IT ALONE.</span></h2>
        <div className="closing-bottom"><p>Your experiences matter.<br />Your health matters. You matter.</p><a href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer" className="back-top">SUPPORT THIS WORK <ArrowUpRight size={15} /></a></div>
      </section>

      <footer className="footer"><a href="#top" className="footer-mark">NC<span>®</span></a><span>© 2026 NOCRAMPS. MEN'S WELLBEING AWARENESS.</span><span>EVERY PERSON DESERVES TO BE HEARD.</span><a className="footer-support" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">SUPPORT ↗</a></footer>
    </main>
  );
}
