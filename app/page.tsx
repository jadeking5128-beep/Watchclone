"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";

const notes = [
  { n: "001", tag: "WORK & RESPONSIBILITY", title: "The group project has one unpaid manager.", copy: "He has the spreadsheet, the deadline, three reminders and somehow everyone's problems. Nobody appointed him. Everyone expects an update by six.", mark: "TASKS / MULTIPLYING" }, 
  { n: "002", tag: "FINANCIAL DEPARTMENT", title: "Payday arrived. So did everybody else.", copy: "Rent, subscriptions, transport, food and one mysterious charge from last Tuesday. The balance has been reviewed. The balance has declined to comment.", mark: "FUNDS / ACCOUNTED FOR" }, 
  { n: "003", tag: "FRIENDSHIP & FEELINGS", title: "“I'm good” is doing a suspicious amount of work.", copy: "He is tired, stressed, slightly lost and carrying six things nobody asked him to carry. His official statement remains: 'all good, mate.' This office has concerns.", mark: "STATEMENT DISPUTED" }, 
  { n: "004", tag: "PERSONAL TIME", title: "The weekend lasted approximately eleven minutes.", copy: "There were plans to rest, finish a project, call someone back and become a more organised person. Monday has arrived. The plans have been moved to an undisclosed date.", mark: "TIME / UNRECOVERED" }, 
];

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 14000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  const closeIntro = () => setIntro(false);

  return (
    <main className="nocramp-v2">
      <div className="scroll-progress" style={{ width: progress + "%" }} />
      <div className={intro ? "intro intro--visible" : "intro intro--gone"} aria-hidden={!intro}>
        <div className="intro-atmosphere"><i /><i /><i /></div>
        <div className="intro-top"><span>NOCRAMPS® / FIELD OFFICE 001</span><span>AN INVESTIGATION INTO THE MALE CONDITION</span></div>
        <div className="intro-film">
          <div className="intro-film-meta"><span>NOCRAMPS® ORIGINAL MOTION STATEMENT</span><span>PLAYBACK / 001—004</span></div>
          <div className="film-scene scene-one"><span className="scene-index">01 / THE NOTICE</span><h2>WE HAVE<br/><em>RECEIVED</em><br/><span>YOUR COMPLAINT.</span></h2><p>THE BODY HAS OFFICIALLY HAD ENOUGH.</p></div>
          <div className="film-scene scene-two"><span className="scene-index">02 / THE FINDING</span><h2>YOU ARE NOT<br/><em>A MACHINE.</em></h2><p>STOP ACTING LIKE THE WARRANTY EXPIRED.</p></div>
          <div className="film-scene scene-three"><span className="scene-index">03 / THE EVIDENCE</span><h2>BALLS ITCH.<br/><em>SPERM CRAMPS.</em><br/>LIFE HAPPENS.</h2><p>THE COMMITTEE HAS NO FURTHER COMMENT.</p></div>
          <div className="film-scene scene-four"><span className="scene-index">04 / THE REQUEST</span><h2>KEEP THE<br/><em>OFFICE OPEN.</em></h2><p>INDEPENDENT. UNFUNDED. UNNECESSARILY COMMITTED.</p></div>
          <div className="intro-film-footer"><span>AN INDEPENDENT EDITORIAL PROJECT — NOT A CHARITY</span><a href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">SUPPORT NOCRAMPS <ArrowUpRight size={14}/></a></div>
        </div>
        <div className="intro-bottom"><span>THE FILM WILL END. THE COMPLAINTS WILL NOT.</span><button onClick={closeIntro}>SKIP INTRO <ArrowUpRight size={13} /></button></div>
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
        <a className="header-cta" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">SUPPORT THE PROJECT <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta"><span>NOCRAMPS® — AN UNNECESSARY INSTITUTION</span><span>VOL. 01 / THE BODY KEEPS RECEIPTS</span></div>
        <div className="hero-title-wrap">
          <p className="eyebrow hero-eyebrow"><span className="dot" /> OFFICIAL NOTICE / PLEASE DON'T PANIC</p>
          <h1>MEN ARE<br /><em>NOT</em> <span className="outline-word">FUCKING MACHINES.</span></h1>
          <div className="hero-bottom">
            <p className="hero-deck">Life gets loud. Work piles up. Money disappears. Friends need you. Your own plans get postponed. NOCRAMPS is a record of the ordinary pressure, ridiculous expectations and small victories that come with being human — filed with entirely unnecessary institutional seriousness.</p>
            <a href="#reality" className="round-link" aria-label="Scroll to the record"><ArrowDownRight size={25} /></a>
          </div>
        </div>
        <div className="hero-image cinematic-image">
          <div className="hero-image-grain" />
          <div className="film-frame"><span>CAMERA 01</span><span>SUBJECT: STILL PRETENDING</span><span>00:00:01:24</span></div>
          <div className="hero-image-copy"><span>OBSERVE / ENDURE / DENY</span><span>THE BODY HAS FILED ANOTHER COMPLAINT</span></div>
          <div className="hero-image-stamp">NOT<br />FINE<br />ACTUALLY</div>
        </div>
        <div className="hero-caption"><span>01 / THE GREAT PERFORMANCE OF BEING FINE</span><span>SCROLL. THE RECORD IS LONG. ↓</span></div>
      </section>

      <div className="ticker" aria-label="Project statements"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>THE INBOX IS STILL FULL <b>✳</b> THE GROUP CHAT NEEDS A DECISION <b>✳</b> THE WEEKEND IS NOT LONG ENOUGH <b>✳</b> </span>)}</div></div>

      <section className="dispatch section-pad" id="reality">
        <div className="section-label"><span>01 — THE RECORD</span><span>OBSERVATIONS / NOT A DIAGNOSIS</span></div>
        <div className="dispatch-grid">
          <div className="dispatch-aside"><span className="vertical-note">OFFICE OF GENERAL ENDURANCE</span><span className="big-index">01<span>.</span></span></div>
          <div className="dispatch-main">
            <p className="eyebrow">LET THE RECORD SHOW</p>
            <h2 className="reveal">HE WAS<br />TOLD TO<br /><em>MAN UP.</em><br /><span className="serif-italic">So he shut up.</span></h2>
            <div className="dispatch-copy reveal">
              <p>Somewhere along the way, being a man got mistaken for being a one-person support department. Be useful. Be calm. Earn enough. Know the answer. Fix the problem. Keep the room laughing. Ideally, do all of this while your own plans sit untouched in another tab.</p>
              <p>That's a ridiculous standard. Men are allowed to be tired, uncertain, ambitious, affectionate, overwhelmed, ridiculous and completely out of answers. You can take responsibility without carrying everything. You can care about people and still need some time for yourself. Both statements can exist in the same room.</p>
              <a href="#principles" className="text-link">READ THE DECLARATION <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto manifesto-v2" id="principles">
        <div className="manifesto-top"><span>02 — THE MANIFESTO</span><span>ADOPTED WITHOUT A FUCKING VOTE</span></div>
        <div className="manifesto-content">
          <p className="eyebrow">A SMALL DECLARATION OF ROOM TO BE HUMAN</p>
          <h2 className="reveal">A MAN IS<br />A PERSON.<br /><em>NOT EVERYONE'S SOLUTION.</em></h2>
          <div className="manifesto-declarations">
            <p><b>I.</b> He is allowed to hurt. The body is not a customer-support ticket that can be closed by ignoring it.</p>
            <p><b>II.</b> He is allowed to talk. “I'm fine” is a sentence, not a binding contract.</p>
            <p><b>III.</b> He is allowed to need people. Independence is not a competition to see who can suffer most quietly.</p>
            <p><b>IV.</b> He is allowed to be soft, stupid, funny, scared, kind, angry, or all six before lunch.</p>
            <p><b>V.</b> His worth is not measured by how much he can carry without asking for help. Fuck that metric.</p>
          </div>
          <div className="manifesto-foot"><p>NO GRAND THEORY. NO PERFECT MEN. JUST PEOPLE, DOING THEIR BEST, WITH A BODY THAT SOMETIMES HAS THE WORST FUCKING TIMING.</p><div className="manifesto-seal"><span>DECLARATION</span><strong>NC</strong><span>ARTICLE<br />001—005</span></div></div>
        </div>
      </section>

      <section className="support-section" id="support">
        <div className="support-kicker"><span>03 — THE CONTINUATION FUND</span><span>INDEPENDENT / READER-SUPPORTED</span></div>
        <div className="support-grid">
          <div><p className="eyebrow">IF THIS MADE YOU STOP SCROLLING</p><h2>FUND THE<br/><em>FURTHER NONSENSE.</em></h2></div>
          <div className="support-copy"><p>NOCRAMPS is an independent creative project. There is no organisation behind it and no charity claim attached. If you want to see the next issue, the next absurd report, and this little black-and-white institution keep going, you can support the work directly.</p><p className="support-small">A contribution supports the project itself. No guilt. No pressure. Just a tip jar for the paperwork.</p><a className="donate-button" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">MAKE A CONTRIBUTION <ArrowUpRight size={18}/></a></div>
        </div>
      </section>

      <section className="field-notes section-pad" id="experiences">
        <div className="section-label"><span>03 — CASE FILES</span><span>SELECTED INCIDENTS / NAMES WITHHELD</span></div>
        <div className="field-heading reveal"><h2>LIFE<br /><em>IS A LOT.</em></h2><p>Four files from the endless archive of everyday life: responsibilities, money, friendship and the pressure to always have it together.</p></div>
        <div className="notes-list">{notes.map((note)=><article className="note reveal" key={note.n}><span className="note-number">{note.n}</span><div className="note-body"><span className="eyebrow">{note.tag}</span><h3>{note.title}</h3><p>{note.copy}</p></div><div className="note-status"><span>{note.mark}</span><MoveUpRight size={19} /></div></article>)}</div>
        <p className="disclaimer">NOCRAMPS IS AN INDEPENDENT EDITORIAL PROJECT. IT IS NOT A MEDICAL SERVICE, CHARITY OR ADVOCACY ORGANISATION. The project uses humour to examine everyday pressures; it is not a substitute for professional support when that is needed.</p>
      </section>

      <section className="closing" id="about">
        <div className="closing-top"><span>NOCRAMPS® / THE OFFICE REMAINS OPEN</span><span>END OF REPORT / BEGINNING OF ANOTHER COMPLAINT</span></div>
        <h2 className="reveal">YOU ARE<br /><em>NOT A MACHINE.</em><br /><span>ACT LIKE IT.</span></h2>
        <div className="closing-bottom"><p>Drink some water. Call your friend.<br />Stop pretending every problem is “nothing.”</p><a href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer" className="back-top">MAKE A CONTRIBUTION <ArrowUpRight size={15} /></a></div>
      </section>

      <footer className="footer"><a href="#top" className="footer-mark">NC<span>®</span></a><span>© 2026 NOCRAMPS. INDEPENDENT EDITORIAL NONSENSE.</span><span>PLEASE FILE ALL COMPLAINTS WITH REALITY.</span><a className="footer-support" href="https://continentalstudio.gumroad.com/l/nmxucn" target="_blank" rel="noopener noreferrer">CONTRIBUTE ↗</a></footer>
    </main>
  );
}
