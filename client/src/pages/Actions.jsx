import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import AccountSet from "./Accountset";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

@keyframes fadeUp  { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn  { from{opacity:0} to{opacity:1} }
@keyframes drift   { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 40%{transform:translate(34px,-22px) scale(1.06) rotate(7deg)} 70%{transform:translate(-22px,16px) scale(0.96) rotate(-5deg)} }
@keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.2} }
@keyframes lineGrow{ from{transform:scaleX(0)} to{transform:scaleX(1)} }
@keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }

:root {
  --bg:        #000000;
  --purple:    #8b5cf6;
  --pink:      #ffffff;
  --blue:      #3b82f6;
  --cyan:      #06b6d4;
  --white:     #ffffff;
  --txt-2:     rgba(255,255,255,0.62);
  --txt-3:     rgba(255,255,255,0.38);
  --border:    rgba(255,255,255,0.09);
  --border-md: rgba(255,255,255,0.14);
  --glass:     rgba(255,255,255,0.05);
  --glass-hi:  rgba(255,255,255,0.08);
  --red:       #f15a52;
}

.ac-root {
  min-height: 100%;
  background: var(--bg);
  font-family: 'Outfit', sans-serif;
  position: relative;
  overflow-x: hidden;
  padding: 32px 32px 64px;
  color: var(--white);
}

/* Blobs */
.ac-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
.ac-blob  { position:absolute;border-radius:50%;filter:blur(90px);opacity:0.36;animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
.b1 { width:560px;height:560px;top:-170px;left:-90px;  background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);--d:24s; }
.b2 { width:420px;height:420px;bottom:-120px;right:6%;  background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);--d:21s;--dl:-6s; }
.b3 { width:320px;height:320px;top:32%;right:-60px;    background:radial-gradient(circle,var(--purple) 0%,transparent 70%);opacity:0.16;--d:27s;--dl:-9s; }

.ac-inner {
  position: relative; z-index: 2;
  max-width: 960px; margin: 0 auto;
}

/* ── Page header ── */
.ac-header { margin-bottom: 10px; animation: fadeUp 0.45s ease both; }

.ac-tag {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 10.5px; font-weight: 500;
  letter-spacing: 0.13em; text-transform: uppercase;
  color: var(--txt-2); margin-bottom: 10px;
}
.ac-dot  { width:6px;height:6px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--pink));animation:pulse 2.5s ease-in-out infinite; }
.ac-dash { width:22px;height:1px;background:var(--pink); }

.ac-h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(26px, 3vw, 38px); font-weight: 800;
  line-height: 0.96; letter-spacing: -0.03em; color: var(--white);
  margin-bottom: 8px;
}
.ac-h1 .hollow {
  background: linear-gradient(120deg, var(--purple), var(--pink) 55%, var(--blue));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.ac-sub { font-size: 13.5px; color: var(--txt-2); font-weight: 300; }

.ac-rule {
  width: 100%; height: 1px;
  background: var(--border-md); margin: 20px 0;
  transform-origin: left; animation: lineGrow 0.6s 0.2s ease both;
}

/* ── Section heading ── */
.ac-sec-hd {
  display: flex; align-items: center; gap: 10px;
  margin-bottom: 14px;
  animation: fadeUp 0.45s ease both;
}
.ac-sec-title {
  font-family: 'Syne', sans-serif;
  font-size: 13px; font-weight: 700; color: var(--white);
  letter-spacing: 0.01em; white-space: nowrap;
}
.ac-sec-line { flex: 1; height: 1px; background: var(--border); }

/* ── Quick actions grid ── */
.ac-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 28px;
}

.ac-action {
  background: var(--glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-md);
  border-radius: 16px;
  padding: 20px 18px;
  cursor: pointer;
  display: flex; align-items: flex-start; gap: 14px;
  transition: transform 0.16s, box-shadow 0.16s, border-color 0.16s, background 0.16s;
  animation: fadeUp 0.45s ease both;
  position: relative; overflow: hidden;
}
.ac-action:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 32px -10px rgba(0,0,0,0.5);
  border-color: rgba(236,72,153,0.35);
  background: var(--glass-hi);
}
.ac-action:active { transform: translateY(0); box-shadow: none; }

/* Top accent line — shows on hover */
.ac-action::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, var(--purple), var(--pink));
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.2s;
  border-radius: 16px 16px 0 0;
}
.ac-action:hover::before { transform: scaleX(1); }

.ac-action-icon {
  width: 42px; height: 42px; border-radius: 13px;
  background: rgba(255,255,255,0.06);
  border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; flex-shrink: 0;
  transition: background 0.15s;
}
.ac-action:hover .ac-action-icon { background: linear-gradient(135deg, rgba(139,92,246,0.3), rgba(236,72,153,0.3)); }

.ac-action-title {
  font-family: 'Syne', sans-serif;
  font-size: 13.5px; font-weight: 700; color: var(--white);
  margin-bottom: 3px; line-height: 1.1;
}
.ac-action-desc {
  font-size: 12px; color: var(--txt-2);
  font-weight: 300; line-height: 1.5;
}

.ac-action-arrow {
  position: absolute; bottom: 14px; right: 14px;
  color: var(--txt-2); opacity: 0;
  transition: opacity 0.15s, transform 0.15s, color 0.15s;
}
.ac-action:hover .ac-action-arrow { opacity: 1; transform: translate(2px, -2px); color: var(--pink); }

/* Upload hidden input */
.ac-file-input { display: none; }

/* ── Coming soon badge on disabled cards ── */
.ac-action.soon { cursor: default; }
.ac-action.soon:hover { transform: none; box-shadow: none; border-color: var(--border-md); background: var(--glass); }
.ac-action.soon::before { display: none; }
.ac-soon-badge {
  position: absolute; top: 10px; right: 10px;
  font-size: 9px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
  padding: 2px 7px; border-radius: 4px;
  background: var(--glass-hi); color: var(--txt-2);
}

/* ── Account settings wrapper ── */
.ac-settings-wrap {
  animation: fadeUp 0.45s 0.18s ease both;
}

/* Mobile */
@media (max-width: 720px) {
  .ac-root  { padding: 22px 16px 48px; }
  .ac-grid  { grid-template-columns: 1fr 1fr; }
  .b3 { display: none; }
}
@media (max-width: 480px) {
  .ac-grid { grid-template-columns: 1fr; }
}
`;

const ArrowUpRight = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M7 7h10v10"/>
  </svg>
);

export default function Actions() {
  const navigate = useNavigate();
  const resumeInputRef = useRef(null);

  const ACTIONS = [
    {
      emoji: "🗂️",
      title: "Create Portfolio",
      desc:  "Start a new portfolio from a template",
      onClick: () => navigate("/builder"),
    },
    {
      emoji: "📁",
      title: "My Portfolios",
      desc:  "View, edit and manage your portfolios",
      onClick: () => navigate("/my-portfolios"),
    },
    {
      emoji: "📄",
      title: "Download Résumé",
      desc:  "Export your résumé as a PDF file",
      onClick: () => alert("Download résumé — hook up your export logic here"),
    },
    {
      emoji: "🔗",
      title: "Share Portfolio",
      desc:  "Copy your public portfolio link",
      onClick: () => {
        navigator.clipboard?.writeText(window.location.origin + "/portfolio");
        alert("Portfolio link copied to clipboard!");
      },
    },
    {
      emoji: "🤖",
      title: "AI Résumé Builder",
      desc:  "Let AI generate your résumé automatically",
      soon:  true,
    },
    {
      emoji: "📤",
      title: "Upload Résumé",
      desc:  "Upload a PDF or DOC to import your data",
      onClick: () => resumeInputRef.current?.click(),
    },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="ac-root">

        {/* Blobs */}
        <div className="ac-blobs" aria-hidden="true">
          <div className="ac-blob b1"/><div className="ac-blob b2"/><div className="ac-blob b3"/>
        </div>

        {/* Hidden file input for upload */}
        <input
          ref={resumeInputRef}
          className="ac-file-input"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={e => {
            const file = e.target.files?.[0];
            if (file) alert(`Uploading: ${file.name} — hook up your upload logic here`);
          }}
        />

        <div className="ac-inner">

          {/* Header */}
          <div className="ac-header">
            <div className="ac-tag">
              <span className="ac-dot"/><span className="ac-dash"/>Actions
            </div>
            <h1 className="ac-h1">Quick <span className="hollow">actions.</span></h1>
            <p className="ac-sub">Shortcuts to your most-used portfolio tools.</p>
          </div>

          <div className="ac-rule"/>

          {/* Quick actions */}
          <div className="ac-sec-hd" style={{animationDelay:"0.05s"}}>
            <div className="ac-sec-title">Portfolio Tools</div>
            <div className="ac-sec-line"/>
          </div>

          <div className="ac-grid">
            {ACTIONS.map((a, i) => (
              <div
                key={i}
                className={`ac-action${a.soon ? " soon" : ""}`}
                style={{ animationDelay: `${0.06 * i}s` }}
                onClick={!a.soon ? a.onClick : undefined}
              >
                {a.soon && <span className="ac-soon-badge">Soon</span>}
                <div className="ac-action-icon">{a.emoji}</div>
                <div>
                  <div className="ac-action-title">{a.title}</div>
                  <div className="ac-action-desc">{a.desc}</div>
                </div>
                {!a.soon && (
                  <div className="ac-action-arrow"><ArrowUpRight/></div>
                )}
              </div>
            ))}
          </div>

          {/* Account Settings — passed through as-is */}
          <div className="ac-sec-hd" style={{animationDelay:"0.16s"}}>
            <div className="ac-sec-title">Account Settings</div>
            <div className="ac-sec-line"/>
          </div>

          <div className="ac-settings-wrap">
            <AccountSet />
          </div>

        </div>
      </div>
    </>
  );
}