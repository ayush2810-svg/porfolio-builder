import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import templates from "../Templatedata/templates";

/* ══════════════════════════════════════════════════════
   SCREENSHOT URLS — edit these as the site owner.
   Key must match template.id from your templates array.
   Use a relative path e.g. "/previews/neo.png"
   or a full URL e.g. "https://i.imgur.com/abc123.png"
   Leave as "" to show the placeholder card.
══════════════════════════════════════════════════════ */
const SCREENSHOTS = {
  neo:          "/neo.png",   // ← paste your URL here
  minimal:      "",
  editorial:    "",
  dev:          "",
  creative:     "",
  consultant:   "",
  // add more template ids as needed
};

/* Tag chips shown under each card description */
const TEMPLATE_TAGS = {
  neo:          ["Dark Mode", "Developer", "Minimal"],
  minimal:      ["Clean", "Spacious", "Neutral"],
  editorial:    ["Magazine", "Grid", "Bold Type"],
  dev:          ["Terminal", "Code-First", "Dark"],
  creative:     ["Colourful", "Playful", "Artist"],
  consultant:   ["Formal", "Corporate", "ATS"],
};

/* ══════════════════════════════════════════════════════ */

const css = `
 @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

@keyframes fadeUp  { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn  { from{opacity:0} to{opacity:1} }
@keyframes drift   { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 40%{transform:translate(34px,-22px) scale(1.06) rotate(7deg)} 70%{transform:translate(-22px,16px) scale(0.96) rotate(-5deg)} }
@keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.2} }
@keyframes lineGrow{ from{transform:scaleX(0)} to{transform:scaleX(1)} }
@keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
@keyframes scaleIn { from{opacity:0;transform:scale(0.95)} to{opacity:1;transform:scale(1)} }

:root {
  --bg:        #0f172a;
  --purple:    #8b5cf6;
  --pink:      #ec4899;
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

.mod-root {
  min-height: 100%;
  background: var(--bg);
  font-family: 'Outfit', sans-serif;
  position: relative;
  overflow-x: hidden;
  padding: 32px 32px 64px;
  color: var(--white);
}

.mod-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
.mod-blob  { position:absolute;border-radius:50%;filter:blur(90px);opacity:0.36;animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
.b1 { width:560px;height:560px;top:-170px;left:-90px;  background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);--d:24s; }
.b2 { width:420px;height:420px;bottom:-120px;right:6%;  background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);--d:21s;--dl:-6s; }
.b3 { width:320px;height:320px;top:32%;right:-60px;    background:radial-gradient(circle,var(--purple) 0%,transparent 70%);opacity:0.16;--d:27s;--dl:-9s; }

.mod-inner { position:relative;z-index:2;max-width:1060px;margin:0 auto; }

/* Header */
.mod-header { display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:10px;animation:fadeUp 0.45s ease both; }
.mod-tag    { display:inline-flex;align-items:center;gap:7px;font-size:10.5px;font-weight:500;letter-spacing:0.13em;text-transform:uppercase;color:var(--txt-2);margin-bottom:10px; }
.mod-dot    { width:6px;height:6px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--pink));animation:pulse 2.5s ease-in-out infinite; }
.mod-dash   { width:22px;height:1px;background:var(--pink); }
.mod-h1     { font-family:'Syne',sans-serif;font-size:clamp(26px,3vw,38px);font-weight:800;line-height:0.96;letter-spacing:-0.03em;color:var(--white);margin-bottom:8px; }
.mod-h1 .hollow {
  background: linear-gradient(120deg, var(--purple), var(--pink) 55%, var(--blue));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.mod-sub    { font-size:13.5px;color:var(--txt-2);font-weight:300; }
.mod-rule   { width:100%;height:1px;background:var(--border-md);margin:20px 0;transform-origin:left;animation:lineGrow 0.6s 0.2s ease both; }
.mod-count  { font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:4px 12px;border-radius:8px;background:var(--glass-hi);color:var(--txt-2);flex-shrink:0; }

/* Tabs */
.mod-tabs { display:flex;gap:5px;margin-bottom:22px;background:var(--glass);border:1px solid var(--border-md);border-radius:13px;padding:4px;width:fit-content;animation:fadeUp 0.45s 0.08s ease both; }
.mod-tab  { height:30px;padding:0 16px;border-radius:9px;border:none;background:transparent;font-family:'Syne',sans-serif;font-size:11px;font-weight:600;letter-spacing:0.04em;color:var(--txt-2);cursor:pointer;transition:background 0.12s,color 0.12s;white-space:nowrap; }
.mod-tab.active { background:linear-gradient(135deg,var(--purple),var(--pink));color:#fff; }

/* Grid */
.mod-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px; }

/* Card */
.mod-card {
  background:var(--glass);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid var(--border-md);border-radius:18px;
  overflow:hidden;display:flex;flex-direction:column;
  transition:transform 0.18s,box-shadow 0.18s,border-color 0.18s,background 0.18s;
  animation:fadeUp 0.45s ease both;position:relative;
}
.mod-card:hover { transform:translateY(-4px);box-shadow:0 18px 44px -14px rgba(0,0,0,0.55);border-color:rgba(236,72,153,0.35);background:var(--glass-hi); }
.mod-card.premium::before {
  content:'';position:absolute;top:0;left:0;right:0;height:2px;z-index:5;
  background:linear-gradient(90deg,var(--purple),var(--pink),var(--cyan),var(--purple));
  background-size:200% 100%;animation:shimmer 3s linear infinite;
}

/* Thumbnail */
.mod-thumb {
  height:200px;position:relative;overflow:hidden;
  background:rgba(255,255,255,0.04);border-bottom:1px solid var(--border);flex-shrink:0;
}
.mod-thumb-img {
  width:100%;height:100%;object-fit:cover;object-position:top;display:block;
  transition:transform 0.4s ease;
}
.mod-card:hover .mod-thumb-img { transform:scale(1.04); }

/* Placeholder */
.mod-placeholder {
  width:100%;height:100%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;
}
.mod-placeholder-emoji { font-size:38px;opacity:0.4; }
.mod-placeholder-lines { display:flex;flex-direction:column;gap:6px;width:60%;opacity:0.25; }
.mod-placeholder-bar   { height:5px;border-radius:3px;background:var(--white); }

/* Badges */
.mod-thumb-badges { position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:5px;align-items:flex-end;z-index:4; }
.mod-badge         { font-size:9.5px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:3px 9px;border-radius:6px; }
.mod-badge-free    { background:rgba(15,23,42,0.78);color:var(--white);backdrop-filter:blur(6px); }
.mod-badge-premium { background:linear-gradient(135deg,var(--purple),var(--pink));color:#fff; }

/* Preview hover overlay — view only, no edit */
.mod-thumb-overlay {
  position:absolute;inset:0;
  background:rgba(15,23,42,0.55);
  display:flex;align-items:center;justify-content:center;
  opacity:0;transition:opacity 0.2s;z-index:3;
  backdrop-filter:blur(3px);
}
.mod-card:hover .mod-thumb-overlay { opacity:1; }

/* Only show overlay if there's a screenshot */
.mod-card.no-screenshot:hover .mod-thumb-overlay { opacity:0; }

.mod-preview-btn {
  height:34px;padding:0 16px;border-radius:9px;
  background:rgba(255,255,255,0.95);color:var(--bg);
  border:none;cursor:pointer;
  font-family:'Syne',sans-serif;font-size:11px;font-weight:700;
  letter-spacing:0.05em;text-transform:uppercase;
  display:flex;align-items:center;gap:7px;
  transition:background 0.13s;
  pointer-events:all;
}
.mod-preview-btn:hover { background:#fff; }

/* Card body */
.mod-card-body { padding:17px 18px 14px;flex:1;display:flex;flex-direction:column; }
.mod-card-title { font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:var(--white);letter-spacing:-0.01em;margin-bottom:5px;line-height:1.1; }
.mod-card-desc  { font-size:12.5px;color:var(--txt-2);font-weight:300;line-height:1.6;margin-bottom:12px;flex:1; }

/* Chips */
.mod-chips { display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px; }
.mod-chip  { font-size:10.5px;font-weight:400;color:var(--txt-2);padding:2px 9px;border-radius:6px;background:rgba(255,255,255,0.04);border:1px solid var(--border); }

/* Card footer */
.mod-card-foot { border-top:1px solid var(--border);padding:12px 18px;display:flex;align-items:center;gap:8px; }

/* Buttons */
.mod-btn        { height:34px;padding:0 16px;border-radius:9px;border:none;font-family:'Syne',sans-serif;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:transform 0.11s,box-shadow 0.14s,filter 0.14s,background 0.14s;white-space:nowrap;flex-shrink:0; }
.mod-btn-dark   { background:linear-gradient(135deg,var(--purple),var(--pink));color:#fff;flex:1;justify-content:center; }
.mod-btn-dark:hover  { transform:translateY(-1px);box-shadow:0 8px 22px -6px rgba(236,72,153,0.5);filter:brightness(1.06); }
.mod-btn-ghost  { background:var(--glass-hi);color:var(--white);border:1px solid var(--border-md); }
.mod-btn-ghost:hover { background:rgba(255,255,255,0.12);box-shadow:0 4px 14px -4px rgba(0,0,0,0.4); }
.mod-btn:active { transform:translateY(0)!important;box-shadow:none!important; }
.mod-btn-ring   { width:16px;height:16px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center; }

/* Disabled preview btn when no screenshot */
.mod-btn-ghost:disabled { opacity:0.35;cursor:not-allowed; }
.mod-btn-ghost:disabled:hover { background:var(--glass-hi);box-shadow:none;transform:none; }

/* ── LIGHTBOX — read-only screenshot viewer ── */
.mod-lightbox {
  position:fixed;inset:0;
  background:rgba(2,6,15,0.9);
  backdrop-filter:blur(6px);
  z-index:200;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:20px;
  animation:fadeIn 0.2s ease both;
}
.mod-lightbox-header {
  width:100%;max-width:900px;
  display:flex;align-items:center;justify-content:space-between;
  margin-bottom:14px;
  flex-shrink:0;
}
.mod-lightbox-name {
  font-family:'Syne',sans-serif;font-size:14px;font-weight:700;
  color:#fff;letter-spacing:0.02em;
}
.mod-lightbox-close {
  width:34px;height:34px;border-radius:10px;
  background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.15);
  color:#fff;cursor:pointer;font-size:16px;
  display:flex;align-items:center;justify-content:center;
  transition:background 0.13s;
}
.mod-lightbox-close:hover { background:rgba(255,255,255,0.18); }
.mod-lightbox-img-wrap {
  width:100%;max-width:900px;
  border-radius:16px;overflow:hidden;
  box-shadow:0 24px 60px rgba(0,0,0,0.6);
  animation:scaleIn 0.22s ease both;
  flex-shrink:0;
}
.mod-lightbox-img {
  width:100%;display:block;max-height:72vh;object-fit:contain;
  background:var(--bg);
}
.mod-lightbox-hint {
  margin-top:14px;
  font-size:12px;color:rgba(255,255,255,0.35);
  font-family:'Outfit',sans-serif;font-weight:300;
}

/* Mobile */
@media (max-width:640px) {
  .mod-root  { padding:22px 16px 48px; }
  .mod-grid  { grid-template-columns:1fr; }
  .mod-header{ flex-direction:column;align-items:flex-start;gap:10px; }
  .b3 { display:none; }
}
`;

const ArrowRight = () => (
  <svg width="9" height="9" viewBox="0 0 10 10" fill="none"
    stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 5h6M5 2l3 3-3 3"/>
  </svg>
);

const EyeIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

export default function Modern() {
  const navigate = useNavigate();
  const [tab,       setTab]       = useState("all");
  const [lightbox,  setLightbox]  = useState(null); // { name, url }

  const modernTemplates = templates.filter(
    t => t.category === "modern"
  );
  const filtered =
    tab === "all"     ? modernTemplates :
    tab === "free"    ? modernTemplates.filter(t => !t.premium) :
                        modernTemplates.filter(t =>  t.premium);

  const openLightbox  = (name, url) => setLightbox({ name, url });
  const closeLightbox = () => setLightbox(null);

  return (
    <>
      <style>{css}</style>
      <div className="mod-root">

        <div className="mod-blobs" aria-hidden="true">
          <div className="mod-blob b1"/><div className="mod-blob b2"/><div className="mod-blob b3"/>
        </div>

        <div className="mod-inner">

          {/* Header */}
          <div className="mod-header">
            <div>
              <div className="mod-tag">
                <span className="mod-dot"/><span className="mod-dash"/>Modern Edition
              </div>
              <h1 className="mod-h1">Choose a <span className="hollow">template.</span></h1>
              <p className="mod-sub">Clean, developer-focused layouts built to impress.</p>
            </div>
            <span className="mod-count">
              {filtered.length} template{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="mod-rule"/>

          {/* Filter tabs */}
          <div className="mod-tabs">
            {[["all","All"],["free","Free"],["premium","Premium"]].map(([v,l]) => (
              <button key={v} className={`mod-tab${tab===v?" active":""}`} onClick={() => setTab(v)}>{l}</button>
            ))}
          </div>

          {/* Grid */}
          <div className="mod-grid">
            {filtered.map((t, i) => {
              const imgUrl = SCREENSHOTS[t.id] || "";
              const tags   = TEMPLATE_TAGS[t.id] || [];
              const hasImg = !!imgUrl;

              return (
                <div
                  key={t.id}
                  className={`mod-card${t.premium ? " premium" : ""}${!hasImg ? " no-screenshot" : ""}`}
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  {/* Thumbnail */}
                  <div className="mod-thumb">
                    {hasImg ? (
                      <img
                        className="mod-thumb-img"
                        src={imgUrl}
                        alt={`${t.name} preview`}
                      />
                    ) : (
                      <div className="mod-placeholder">
                        <div className="mod-placeholder-emoji">{t.premium ? "✦" : "🔲"}</div>
                        <div className="mod-placeholder-lines">
                          <div className="mod-placeholder-bar" style={{width:"100%"}}/>
                          <div className="mod-placeholder-bar" style={{width:"70%"}}/>
                          <div className="mod-placeholder-bar" style={{width:"45%"}}/>
                        </div>
                      </div>
                    )}

                    {/* Badges */}
                    <div className="mod-thumb-badges">
                      <span className={`mod-badge ${t.premium ? "mod-badge-premium" : "mod-badge-free"}`}>
                        {t.premium ? "Pro" : "Free"}
                      </span>
                    </div>

                    {/* Hover overlay — only appears when screenshot exists */}
                    {hasImg && (
                      <div className="mod-thumb-overlay">
                        <button
                          className="mod-preview-btn"
                          onClick={() => openLightbox(t.name, imgUrl)}
                        >
                          <EyeIcon/> Preview
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="mod-card-body">
                    <div className="mod-card-title">{t.name}</div>
                    <p className="mod-card-desc">{t.description}</p>
                    {tags.length > 0 && (
                      <div className="mod-chips">
                        {tags.map(tag => <span key={tag} className="mod-chip">{tag}</span>)}
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="mod-card-foot">
                    <button className="mod-btn mod-btn-dark" onClick={() => navigate(`/builder?template=${t.id}`)}>
                      Use Template
                      <div className="mod-btn-ring"><ArrowRight/></div>
                    </button>
                    <button
                      className="mod-btn mod-btn-ghost"
                      disabled={!hasImg}
                      title={hasImg ? "Preview template" : "No preview available yet"}
                      onClick={() => hasImg && openLightbox(t.name, imgUrl)}
                    >
                      Preview
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── READ-ONLY LIGHTBOX ── */}
        {lightbox && (
          <div
            className="mod-lightbox"
            onClick={e => e.target === e.currentTarget && closeLightbox()}
          >
            <div className="mod-lightbox-header">
              <div className="mod-lightbox-name">{lightbox.name} — Preview</div>
              <button className="mod-lightbox-close" onClick={closeLightbox}>✕</button>
            </div>
            <div className="mod-lightbox-img-wrap">
              <img
                className="mod-lightbox-img"
                src={lightbox.url}
                alt={`${lightbox.name} full preview`}
              />
            </div>
            <div className="mod-lightbox-hint">Press Esc or click outside to close</div>
          </div>
        )}

      </div>
    </>
  );
}