import { useEffect, useRef } from "react";

/*
  Executive — a premium, subscription-tier portfolio template.
  Aesthetic: Annual-report luxury. Deep navy field, warm ivory type,
  burnished gold accents. Cormorant Garamond display + DM Sans body.
  Signature: A full-bleed horizontal rule system with inset roman-numeral
  section labels — the visual language of a Chairman's Letter.
*/

function Executive(props) {
  const canvasRef = useRef(null);

  /* Subtle animated particle field — tiny gold motes drifting upward */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, particles, raf;

    const init = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: 55 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.2 + 0.3,
        vy: -(Math.random() * 0.25 + 0.08),
        o: Math.random() * 0.35 + 0.05,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196,160,80,${p.o})`;
        ctx.fill();
        p.y += p.vy;
        if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
      });
      raf = requestAnimationFrame(draw);
    };

    init();
    draw();
    const ro = new ResizeObserver(init);
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  const contactMap = [
    ["Email",    props.contact?.email],
    ["Phone",    props.contact?.phone],
    ["GitHub",   props.contact?.github],
    ["LinkedIn", props.contact?.linkedin],
  ].filter(([, v]) => v);

  const achList = Array.isArray(props.achievements)
    ? props.achievements
    : props.achievements ? [props.achievements] : [];

  const scrollTo = id =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const ROMAN = ["I","II","III","IV","V","VI","VII","VIII"];
  let sectionIdx = 0;
  const nextRoman = () => ROMAN[sectionIdx++] || "";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Sans:wght@300;400;500&family=DM+Mono&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes ex-fadeUp {
          from { opacity:0; transform:translateY(22px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes ex-lineGrow {
          from { transform:scaleX(0); transform-origin:left; }
          to   { transform:scaleX(1); transform-origin:left; }
        }
        @keyframes ex-blink {
          0%,100% { opacity:1; } 50% { opacity:0; }
        }
        @keyframes ex-shimmer {
          0%   { background-position:-400px 0; }
          100% { background-position:400px 0; }
        }

        .ex-root {
          font-family: 'DM Sans', sans-serif;
          background: #0b1120;
          color: #e8e0cc;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        /* Particle canvas */
        .ex-canvas {
          position: fixed; top:0; left:0;
          width:100%; height:100%;
          pointer-events: none; z-index:0;
        }

        /* Vignette */
        .ex-vignette {
          position: fixed; inset:0; pointer-events:none; z-index:1;
          background: radial-gradient(ellipse 80% 80% at 50% 40%, transparent 40%, rgba(7,11,22,0.6) 100%);
        }

        /* ── NAV ── */
        .ex-nav {
          position: sticky; top:0; z-index:50;
          background: rgba(11,17,32,0.9);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(196,160,80,0.15);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 48px; height: 58px;
        }
        .ex-nav-brand {
          font-family: 'Cormorant Garamond', serif;
          font-size: 17px; font-weight: 500; font-style: italic;
          color: #c4a050; letter-spacing: 0.06em;
        }
        .ex-nav-links {
          display: flex; gap: 32px; list-style: none;
        }
        .ex-nav-links button {
          background: none; border: none; cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 9.5px; letter-spacing: 0.2em; text-transform: uppercase;
          color: rgba(232,224,204,0.38);
          transition: color 0.2s;
          padding: 0;
        }
        .ex-nav-links button:hover { color: #c4a050; }

        /* ── MAIN CONTENT ── */
        .ex-body {
          position: relative; z-index:2;
          max-width: 860px; margin: 0 auto;
          padding: 0 40px 80px;
        }

        /* ── HERO ── */
        .ex-hero {
          padding: 90px 0 70px;
          border-bottom: 1px solid rgba(196,160,80,0.2);
          animation: ex-fadeUp 0.7s ease both;
        }
        .ex-hero-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 10px; letter-spacing: 0.28em; text-transform: uppercase;
          color: #c4a050; opacity: 0.75;
          margin-bottom: 22px;
          display: flex; align-items: center; gap: 12px;
        }
        .ex-hero-eyebrow::before {
          content: ''; display: block;
          width: 36px; height: 1px; background: #c4a050; opacity: 0.6;
        }
        .ex-hero-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(52px, 8vw, 96px);
          font-weight: 300; line-height: 0.92;
          letter-spacing: -0.01em; color: #f2ead8;
          margin-bottom: 6px;
        }
        .ex-hero-name em {
          font-style: italic; color: #c4a050;
        }
        .ex-hero-divider {
          width: 100%; height: 1px;
          background: linear-gradient(90deg, #c4a050 0%, rgba(196,160,80,0.1) 60%, transparent 100%);
          margin: 20px 0;
          animation: ex-lineGrow 0.9s 0.3s ease both;
        }
        .ex-hero-desc {
          font-size: 18px; font-weight: 300;
          color: rgba(232,224,204,0.7);
          line-height: 1.7; max-width: 540px;
          margin-bottom: 14px;
        }
        .ex-hero-cursor {
          display: inline-block; width: 2px; height: 1.1em;
          background: #c4a050; vertical-align: text-bottom;
          margin-left: 3px;
          animation: ex-blink 1.2s step-end infinite;
        }
        .ex-hero-loc {
          font-family: 'DM Mono', monospace;
          font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
          color: rgba(196,160,80,0.55);
        }
        .ex-hero-img {
          width: 110px; height: 110px; object-fit: cover;
          border: 1px solid rgba(196,160,80,0.3);
          filter: sepia(8%) brightness(0.95);
          margin-top: 28px;
          display: block;
        }

        /* ── SECTION ── */
        .ex-section {
          padding: 60px 0 0;
          animation: ex-fadeUp 0.6s ease both;
        }

        /* Rule + roman numeral label */
        .ex-section-rule {
          display: flex; align-items: center; gap: 16px;
          margin-bottom: 32px;
        }
        .ex-section-roman {
          font-family: 'DM Mono', monospace;
          font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase;
          color: #c4a050; opacity: 0.55; white-space: nowrap;
          flex-shrink: 0;
        }
        .ex-section-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, rgba(196,160,80,0.45), rgba(196,160,80,0.05));
        }

        .ex-section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 38px; font-weight: 400; font-style: italic;
          color: #f2ead8; letter-spacing: 0.01em;
          margin-bottom: 28px; line-height: 1;
        }

        /* ── CONTACT ── */
        .ex-contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1px;
          background: rgba(196,160,80,0.12);
          border: 1px solid rgba(196,160,80,0.12);
          margin-bottom: 40px;
        }
        .ex-contact-cell {
          background: rgba(11,17,32,0.8);
          padding: 18px 20px;
          backdrop-filter: blur(4px);
        }
        .ex-contact-key {
          font-family: 'DM Mono', monospace;
          font-size: 8.5px; letter-spacing: 0.2em; text-transform: uppercase;
          color: #c4a050; opacity: 0.55; margin-bottom: 6px;
        }
        .ex-contact-val {
          font-size: 13.5px; font-weight: 300;
          color: rgba(232,224,204,0.85); word-break: break-all;
        }

        /* ── SKILLS ── */
        .ex-skills-group { margin-bottom: 26px; }
        .ex-skills-category {
          font-family: 'DM Mono', monospace;
          font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase;
          color: rgba(196,160,80,0.45); margin-bottom: 12px;
        }
        .ex-skill-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .ex-skill-tag {
          font-size: 13px; font-weight: 300;
          color: rgba(232,224,204,0.75);
          padding: 5px 14px;
          border: 1px solid rgba(196,160,80,0.18);
          background: rgba(196,160,80,0.04);
          letter-spacing: 0.03em;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .ex-skill-tag:hover {
          border-color: rgba(196,160,80,0.5);
          color: #f2ead8; background: rgba(196,160,80,0.08);
        }

        /* ── PROJECTS ── */
        .ex-projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px; margin-bottom: 40px;
        }
        .ex-project-card {
          border: 1px solid rgba(196,160,80,0.15);
          background: rgba(196,160,80,0.03);
          padding: 24px 22px;
          transition: border-color 0.2s, background 0.2s;
          position: relative; overflow: hidden;
        }
        .ex-project-card::before {
          content: ''; position: absolute; top:0; left:0;
          width: 2px; height: 100%;
          background: linear-gradient(180deg, #c4a050, rgba(196,160,80,0.1));
          transform: scaleY(0); transform-origin: top;
          transition: transform 0.3s;
        }
        .ex-project-card:hover { border-color: rgba(196,160,80,0.35); background: rgba(196,160,80,0.07); }
        .ex-project-card:hover::before { transform: scaleY(1); }
        .ex-project-num {
          font-family: 'DM Mono', monospace;
          font-size: 9px; letter-spacing: 0.18em;
          color: #c4a050; opacity: 0.4; margin-bottom: 10px;
        }
        .ex-project-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px; font-weight: 500;
          color: #f2ead8; margin-bottom: 8px; line-height: 1.1;
        }
        .ex-project-desc {
          font-size: 13.5px; font-weight: 300;
          color: rgba(232,224,204,0.55); line-height: 1.7;
        }

        /* ── BACKGROUND (edu + exp) ── */
        .ex-bg-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 28px;
          margin-bottom: 40px;
        }
        .ex-bg-block {
          border-left: 1px solid rgba(196,160,80,0.25); padding-left: 20px;
        }
        .ex-bg-block-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase;
          color: rgba(196,160,80,0.45); margin-bottom: 12px;
        }
        .ex-bg-block p {
          font-size: 14px; font-weight: 300;
          color: rgba(232,224,204,0.65); line-height: 1.8;
          white-space: pre-line;
        }

        /* ── ACHIEVEMENTS ── */
        .ex-ach-list { list-style: none; margin-bottom: 40px; }
        .ex-ach-item {
          display: flex; align-items: flex-start; gap: 16px;
          padding: 14px 0;
          border-bottom: 1px solid rgba(196,160,80,0.08);
        }
        .ex-ach-item:last-child { border-bottom: none; }
        .ex-ach-marker {
          font-family: 'DM Mono', monospace;
          font-size: 9px; color: #c4a050; opacity: 0.5;
          margin-top: 3px; flex-shrink: 0; letter-spacing: 0.1em;
        }
        .ex-ach-text {
          font-size: 14.5px; font-weight: 300;
          color: rgba(232,224,204,0.72); line-height: 1.65;
        }

        /* ── OPTIONAL SECTIONS ── */
        .ex-plain-text {
          font-size: 14.5px; font-weight: 300;
          color: rgba(232,224,204,0.65); line-height: 1.8;
          white-space: pre-line; margin-bottom: 40px;
        }

        /* ── FOOTER ── */
        .ex-footer {
          border-top: 1px solid rgba(196,160,80,0.15);
          padding: 32px 0 0;
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px;
        }
        .ex-footer-brand {
          font-family: 'Cormorant Garamond', serif;
          font-size: 14px; font-style: italic;
          color: rgba(196,160,80,0.45);
        }
        .ex-footer-line {
          font-family: 'DM Mono', monospace;
          font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase;
          color: rgba(232,224,204,0.2);
        }

        /* Mobile */
        @media (max-width: 640px) {
          .ex-nav   { padding: 0 20px; }
          .ex-nav-links { gap: 16px; }
          .ex-nav-links button { display:none; }
          .ex-nav-links button:first-child { display:block; }
          .ex-body  { padding: 0 20px 60px; }
          .ex-hero  { padding: 60px 0 48px; }
          .ex-hero-name { font-size: 48px; }
          .ex-bg-grid { grid-template-columns: 1fr; }
          .ex-footer { flex-direction: column; align-items: flex-start; gap: 8px; }
        }
      `}</style>

      <div className="ex-root">
        <canvas ref={canvasRef} className="ex-canvas"/>
        <div className="ex-vignette"/>

        {/* ── NAV ── */}
        <nav className="ex-nav">
          <span className="ex-nav-brand">
            {props.name ? props.name.split(" ").slice(-1)[0] : "Portfolio"}
          </span>
          <ul className="ex-nav-links">
            {[
              ["overview","Overview"],
              ["contact","Contact"],
              ["expertise","Expertise"],
              ["work","Work"],
              ["background","Background"],
              ["distinctions","Distinctions"],
            ].map(([id, label]) => (
              <li key={id}>
                <button onClick={() => scrollTo(id)}>{label}</button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ex-body">

          {/* ── HERO ── */}
          <section id="overview" className="ex-hero">
            <div className="ex-hero-eyebrow">Executive Portfolio</div>
            <h1 className="ex-hero-name">
              {props.name
                ? props.name.split(" ").map((w, i) =>
                    i === props.name.split(" ").length - 1
                      ? <em key={i}>{w}</em>
                      : <span key={i}>{w} </span>
                  )
                : <em>Your Name</em>}
            </h1>
            <div className="ex-hero-divider"/>
            <p className="ex-hero-desc">
              {props.description || "Professional summary appears here."}
              <span className="ex-hero-cursor"/>
            </p>
            {props.location && (
              <p className="ex-hero-loc">📍 {props.location}</p>
            )}
            {props.profileImage && (
              <img src={props.profileImage} alt="Portrait" className="ex-hero-img"/>
            )}
          </section>

          {/* ── CONTACT ── */}
          {contactMap.length > 0 && (
            <section id="contact" className="ex-section">
              <div className="ex-section-rule">
                <span className="ex-section-roman">{nextRoman()}</span>
                <div className="ex-section-line"/>
              </div>
              <h2 className="ex-section-title">Contact</h2>
              <div className="ex-contact-grid">
                {contactMap.map(([key, val]) => (
                  <div key={key} className="ex-contact-cell">
                    <div className="ex-contact-key">{key}</div>
                    <div className="ex-contact-val">{val}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── SKILLS ── */}
          {(props.skills?.technical?.length > 0 || props.skills?.nonTechnical?.length > 0 || props.skills?.tools?.length > 0) && (
            <section id="expertise" className="ex-section">
              <div className="ex-section-rule">
                <span className="ex-section-roman">{nextRoman()}</span>
                <div className="ex-section-line"/>
              </div>
              <h2 className="ex-section-title">Areas of Expertise</h2>
              {[
                ["Technical Proficiencies",  props.skills?.technical],
                ["Interpersonal Strengths",   props.skills?.nonTechnical],
                ["Tools & Platforms",         props.skills?.tools],
              ].map(([label, items]) =>
                items?.length ? (
                  <div key={label} className="ex-skills-group">
                    <div className="ex-skills-category">{label}</div>
                    <div className="ex-skill-tags">
                      {items.map((s, i) => (
                        <span key={i} className="ex-skill-tag">{s}</span>
                      ))}
                    </div>
                  </div>
                ) : null
              )}
            </section>
          )}

          {/* ── PROJECTS ── */}
          {props.projects?.length > 0 && (
            <section id="work" className="ex-section">
              <div className="ex-section-rule">
                <span className="ex-section-roman">{nextRoman()}</span>
                <div className="ex-section-line"/>
              </div>
              <h2 className="ex-section-title">Selected Work</h2>
              <div className="ex-projects-grid">
                {props.projects.map((p, i) => (
                  <div key={i} className="ex-project-card">
                    <div className="ex-project-num">Project {String(i + 1).padStart(2, "0")}</div>
                    <div className="ex-project-name">{p.name}</div>
                    <div className="ex-project-desc">{p.description}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── BACKGROUND ── */}
          {(props.education || props.experience) && (
            <section id="background" className="ex-section">
              <div className="ex-section-rule">
                <span className="ex-section-roman">{nextRoman()}</span>
                <div className="ex-section-line"/>
              </div>
              <h2 className="ex-section-title">Background</h2>
              <div className="ex-bg-grid">
                {props.education && (
                  <div className="ex-bg-block">
                    <div className="ex-bg-block-label">Education</div>
                    <p>{props.education}</p>
                  </div>
                )}
                {props.experience && (
                  <div className="ex-bg-block">
                    <div className="ex-bg-block-label">Experience</div>
                    <p>{props.experience}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ── ACHIEVEMENTS ── */}
          {achList.length > 0 && (
            <section id="distinctions" className="ex-section">
              <div className="ex-section-rule">
                <span className="ex-section-roman">{nextRoman()}</span>
                <div className="ex-section-line"/>
              </div>
              <h2 className="ex-section-title">Distinctions</h2>
              <ul className="ex-ach-list">
                {achList.map((a, i) => (
                  <li key={i} className="ex-ach-item">
                    <span className="ex-ach-marker">◆</span>
                    <span className="ex-ach-text">{a}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ── OPTIONAL: CAREER OBJECTIVE ── */}
          {props.careerObjective && (
            <section className="ex-section">
              <div className="ex-section-rule">
                <span className="ex-section-roman">{nextRoman()}</span>
                <div className="ex-section-line"/>
              </div>
              <h2 className="ex-section-title">Career Objective</h2>
              <p className="ex-plain-text">{props.careerObjective}</p>
            </section>
          )}

          {/* ── OPTIONAL: CERTIFICATIONS ── */}
          {props.certifications && (
            <section className="ex-section">
              <div className="ex-section-rule">
                <span className="ex-section-roman">{nextRoman()}</span>
                <div className="ex-section-line"/>
              </div>
              <h2 className="ex-section-title">Certifications</h2>
              <p className="ex-plain-text">{props.certifications}</p>
            </section>
          )}

          {/* ── OPTIONAL: LANGUAGES ── */}
          {props.languages && (
            <section className="ex-section">
              <div className="ex-section-rule">
                <span className="ex-section-roman">{nextRoman()}</span>
                <div className="ex-section-line"/>
              </div>
              <h2 className="ex-section-title">Languages</h2>
              <p className="ex-plain-text">{props.languages}</p>
            </section>
          )}

          {/* ── FOOTER ── */}
          <footer className="ex-footer">
            <span className="ex-footer-brand">
              {props.name || "Portfolio"} — Executive Edition
            </span>
            <span className="ex-footer-line">DevFolio · Premium</span>
          </footer>

        </div>
      </div>
    </>
  );
}

export default Executive;