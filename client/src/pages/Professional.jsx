import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import templates from "../Templatedata/templates";

/* ══════════════════════════════════════════════════════
   SCREENSHOT URLS — edit these as the site owner.
   Key must match template.id from your templates array.
   Leave as "" to show the placeholder.
══════════════════════════════════════════════════════ */
const SCREENSHOTS = {
  executive:    "",   // ← paste your URL here
  // add more professional template ids as needed
};

/* Tag chips shown under each card description */
const TEMPLATE_TAGS = {
  executive:    ["Dark Navy", "Annual Report", "Luxury"],
  // add more as needed
};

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
  --bg:        #000000;
  --purple:    #8b5cf6;
  --pink:      #fffeff;
  --blue:      #3b82f6;
  --cyan:      #06b6d4;
  --white:     #ffffff;
  --txt-2:     rgba(255,255,255,0.62);
  --txt-3:     rgba(255,255,255,0.38);
  --border:    rgba(255,255,255,0.09);
  --border-md: rgba(255,255,255,0.14);
  --glass:     rgba(255,255,255,0.05);
  --glass-hi:  rgba(255,255,255,0.08);
  --gold:      #c4a050;
  --green:     #34d399;
}

.pro-root {
  min-height: 100%;
  background: var(--bg);
  font-family: 'Outfit', sans-serif;
  position: relative;
  overflow-x: hidden;
  padding: 32px 32px 64px;
  color: var(--white);
}

.pro-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
.pro-blob  { position:absolute;border-radius:50%;filter:blur(90px);opacity:0.32;animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
.b1 { width:560px;height:560px;top:-170px;left:-90px;  background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);--d:24s; }
.b2 { width:420px;height:420px;bottom:-120px;right:6%;  background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);--d:21s;--dl:-6s; }
.b3 { width:320px;height:320px;top:32%;right:-60px;    background:radial-gradient(circle,var(--gold) 0%,transparent 70%);opacity:0.12;--d:27s;--dl:-9s; }

.pro-inner { position:relative;z-index:2;max-width:1060px;margin:0 auto; }

/* ── Header ── */
.pro-header { display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:10px;animation:fadeUp 0.45s ease both; }
.pro-tag    { display:inline-flex;align-items:center;gap:7px;font-size:10.5px;font-weight:500;letter-spacing:0.13em;text-transform:uppercase;color:var(--txt-2);margin-bottom:10px; }
.pro-dot    { width:6px;height:6px;border-radius:50%;background:var(--gold);animation:pulse 2.5s ease-in-out infinite; }
.pro-dash   { width:22px;height:1px;background:var(--gold); }
.pro-h1     { font-family:'Syne',sans-serif;font-size:clamp(26px,3vw,38px);font-weight:800;line-height:0.96;letter-spacing:-0.03em;color:var(--white);margin-bottom:8px; }
.pro-h1 .hollow {
  background: linear-gradient(120deg, var(--gold), var(--pink) 60%, var(--purple));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.pro-sub    { font-size:13.5px;color:var(--txt-2);font-weight:300; }
.pro-rule   { width:100%;height:1px;background:var(--border-md);margin:20px 0;transform-origin:left;animation:lineGrow 0.6s 0.2s ease both; }
.pro-count  { font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:4px 12px;border-radius:8px;background:var(--glass-hi);color:var(--txt-2);flex-shrink:0; }

/* ── Premium banner ── */
.pro-banner {
  background: linear-gradient(135deg, rgba(196,160,80,0.16), rgba(139,92,246,0.1));
  border: 1px solid rgba(196,160,80,0.28);
  border-radius: 16px;
  padding: 18px 22px;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  margin-bottom: 22px;
  position: relative; overflow: hidden;
  animation: fadeUp 0.45s 0.06s ease both;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}
.pro-banner::before {
  content:'';position:absolute;top:0;left:0;right:0;height:2px;
  background:linear-gradient(90deg,var(--gold),var(--pink),var(--purple),var(--gold));
  background-size:200% 100%;animation:shimmer 3s linear infinite;
}
.pro-banner-left { display:flex;align-items:center;gap:14px; }
.pro-banner-icon {
  width:40px;height:40px;border-radius:11px;
  background:rgba(196,160,80,0.18);
  border:1px solid rgba(196,160,80,0.35);
  display:flex;align-items:center;justify-content:center;
  font-size:18px;flex-shrink:0;
}
.pro-banner-title { font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:#fff;margin-bottom:3px; }
.pro-banner-desc  { font-size:12.5px;color:var(--txt-2);font-weight:300; }
.pro-banner-badge {
  font-size:10px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;
  padding:4px 12px;border-radius:7px;
  background:rgba(196,160,80,0.2);color:#e0c074;
  border:1px solid rgba(196,160,80,0.32);
  flex-shrink:0;
  white-space:nowrap;
}

/* ── Grid ── */
.pro-grid {
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(300px,1fr));
  gap:16px;
}

/* ── Template card ── */
.pro-card {
  background:var(--glass);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid var(--border-md);border-radius:18px;
  overflow:hidden;display:flex;flex-direction:column;
  transition:transform 0.18s,box-shadow 0.18s,border-color 0.18s,background 0.18s;
  animation:fadeUp 0.45s ease both;position:relative;
}
.pro-card:hover { transform:translateY(-4px);box-shadow:0 18px 44px -14px rgba(0,0,0,0.55);border-color:rgba(196,160,80,0.4);background:var(--glass-hi); }

/* Gold shimmer top strip — all professional cards are premium */
.pro-card::before {
  content:'';position:absolute;top:0;left:0;right:0;height:2px;z-index:5;
  background:linear-gradient(90deg,var(--gold),var(--pink),var(--purple),var(--gold));
  background-size:200% 100%;animation:shimmer 3s linear infinite;
}

/* ── Thumbnail ── */
.pro-thumb {
  height:210px;position:relative;overflow:hidden;
  background:linear-gradient(135deg,#0a0f1d 0%,#0f1a30 100%);
  border-bottom:1px solid var(--border);flex-shrink:0;
}
.pro-thumb-img {
  width:100%;height:100%;object-fit:cover;object-position:top;display:block;
  transition:transform 0.4s ease;
}
.pro-card:hover .pro-thumb-img { transform:scale(1.04); }

/* Dark placeholder */
.pro-placeholder {
  width:100%;height:100%;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;
  background:linear-gradient(135deg,#0a0f1d 0%,#0f1a30 100%);
}
.pro-placeholder-roman {
  font-family:'Georgia',serif;
  font-size:52px;font-weight:300;font-style:italic;
  color:rgba(196,160,80,0.32);letter-spacing:0.1em;line-height:1;
}
.pro-placeholder-lines { display:flex;flex-direction:column;gap:7px;width:55%;opacity:0.22; }
.pro-placeholder-bar   {
  height:4px;border-radius:2px;
  background:linear-gradient(90deg,var(--gold),transparent);
}

/* Gold particle overlay on placeholder */
.pro-placeholder-glow {
  position:absolute;top:50%;left:50%;
  transform:translate(-50%,-50%);
  width:140px;height:140px;border-radius:50%;
  background:radial-gradient(circle,rgba(196,160,80,0.1) 0%,transparent 70%);
  pointer-events:none;
}

/* Badges */
.pro-thumb-badges { position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:5px;align-items:flex-end;z-index:4; }
.pro-badge-premium { font-size:9.5px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:3px 9px;border-radius:6px;background:rgba(196,160,80,0.95);color:#0a0f1d; }
.pro-badge-new     { font-size:9.5px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:3px 9px;border-radius:6px;background:rgba(52,211,153,0.92);color:#06281d; }

/* Hover preview overlay */
.pro-thumb-overlay {
  position:absolute;inset:0;
  background:rgba(5,8,16,0.6);
  display:flex;align-items:center;justify-content:center;
  opacity:0;transition:opacity 0.2s;z-index:3;
  backdrop-filter:blur(2px);
}
.pro-card:hover .pro-thumb-overlay { opacity:1; }
.pro-card.no-screenshot:hover .pro-thumb-overlay { opacity:0; }

.pro-preview-btn {
  height:34px;padding:0 16px;border-radius:9px;
  background:rgba(196,160,80,0.92);color:#0a0f1d;
  border:none;cursor:pointer;
  font-family:'Syne',sans-serif;font-size:11px;font-weight:700;
  letter-spacing:0.05em;text-transform:uppercase;
  display:flex;align-items:center;gap:7px;
  transition:background 0.13s;
}
.pro-preview-btn:hover { background:#c4a050; }

/* ── Card body ── */
.pro-card-body { padding:17px 18px 14px;flex:1;display:flex;flex-direction:column; }
.pro-card-title { font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:var(--white);letter-spacing:-0.01em;margin-bottom:5px;line-height:1.1; }
.pro-card-desc  { font-size:12.5px;color:var(--txt-2);font-weight:300;line-height:1.6;margin-bottom:12px;flex:1; }

/* Chips */
.pro-chips { display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px; }
.pro-chip  { font-size:10.5px;font-weight:400;color:var(--txt-2);padding:2px 9px;border-radius:6px;background:rgba(255,255,255,0.04);border:1px solid var(--border); }

/* ── Card footer ── */
.pro-card-foot { border-top:1px solid var(--border);padding:12px 18px;display:flex;align-items:center;gap:8px; }

/* Buttons */
.pro-btn       { height:34px;padding:0 16px;border-radius:9px;border:none;font-family:'Syne',sans-serif;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:transform 0.11s,box-shadow 0.14s,filter 0.14s,background 0.14s;white-space:nowrap;flex-shrink:0; }
.pro-btn-gold  { background:linear-gradient(135deg,var(--gold),#e0c074);color:#0a0f1d;flex:1;justify-content:center; }
.pro-btn-gold:hover  { transform:translateY(-1px);box-shadow:0 8px 22px -6px rgba(196,160,80,0.5);filter:brightness(1.06); }
.pro-btn-ghost { background:var(--glass-hi);color:var(--white);border:1px solid var(--border-md); }
.pro-btn-ghost:hover { background:rgba(255,255,255,0.12);box-shadow:0 4px 14px -4px rgba(0,0,0,0.4); }
.pro-btn:active { transform:translateY(0)!important;box-shadow:none!important; }
.pro-btn:disabled { opacity:0.35;cursor:not-allowed; }
.pro-btn:disabled:hover { background:var(--glass-hi);box-shadow:none;transform:none; }

.pro-btn-ring { width:16px;height:16px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center; }

/* ── LIGHTBOX ── */
.pro-lightbox {
  position:fixed;inset:0;
  background:rgba(4,7,14,0.93);
  backdrop-filter:blur(8px);
  z-index:200;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:20px;
  animation:fadeIn 0.2s ease both;
}
.pro-lightbox-header {
  width:100%;max-width:900px;
  display:flex;align-items:center;justify-content:space-between;
  margin-bottom:14px;flex-shrink:0;
}
.pro-lightbox-name {
  font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:#fff;
  display:flex;align-items:center;gap:10px;
}
.pro-lightbox-name span {
  font-size:9.5px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;
  padding:2px 8px;border-radius:6px;
  background:rgba(196,160,80,0.22);color:#e0c074;
}
.pro-lightbox-close {
  width:34px;height:34px;border-radius:10px;
  background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);
  color:rgba(255,255,255,0.7);cursor:pointer;font-size:16px;
  display:flex;align-items:center;justify-content:center;
  transition:background 0.13s;
}
.pro-lightbox-close:hover { background:rgba(255,255,255,0.14); }
.pro-lightbox-img-wrap {
  width:100%;max-width:900px;border-radius:14px;overflow:hidden;
  box-shadow:0 24px 70px rgba(0,0,0,0.65);
  animation:scaleIn 0.22s ease both;flex-shrink:0;
}
.pro-lightbox-img { width:100%;display:block;max-height:72vh;object-fit:contain;background:#0a0f1d; }
.pro-lightbox-hint { margin-top:14px;font-size:12px;color:rgba(255,255,255,0.3);font-family:'Outfit',sans-serif;font-weight:300; }

/* Mobile */
@media (max-width:640px) {
  .pro-root   { padding:22px 16px 48px; }
  .pro-grid   { grid-template-columns:1fr; }
  .pro-header { flex-direction:column;align-items:flex-start;gap:10px; }
  .pro-banner { flex-direction:column;align-items:flex-start; }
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

export default function Professional() {
  const navigate  = useNavigate();
  const [lightbox, setLightbox] = useState(null);

  /* Filter to professional category only */
  const professionalTemplates = templates.filter(
    t => t.category === "professional"
  );

  const openLightbox  = (name, url) => setLightbox({ name, url });
  const closeLightbox = () => setLightbox(null);

  return (
    <>
      <style>{css}</style>
      <div className="pro-root">

        <div className="pro-blobs" aria-hidden="true">
          <div className="pro-blob b1"/><div className="pro-blob b2"/><div className="pro-blob b3"/>
        </div>

        <div className="pro-inner">

          {/* Header */}
          <div className="pro-header">
            <div>
              <div className="pro-tag">
                <span className="pro-dot"/><span className="pro-dash"/>Professional Edition
              </div>
              <h1 className="pro-h1">Premium <span className="hollow">templates.</span></h1>
              <p className="pro-sub">Executive-grade designs that command attention.</p>
            </div>
            <span className="pro-count">
              {professionalTemplates.length} template{professionalTemplates.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="pro-rule"/>

          {/* Premium banner */}
          <div className="pro-banner">
            <div className="pro-banner-left">
              <div className="pro-banner-icon">✦</div>
              <div>
                <div className="pro-banner-title">All Professional Templates are Premium</div>
                <div className="pro-banner-desc">Upgrade your plan to access this exclusive collection.</div>
              </div>
            </div>
            <span className="pro-banner-badge">✦ Pro Plan Required</span>
          </div>

          {/* Grid */}
          <div className="pro-grid">
            {professionalTemplates.map((t, i) => {
              const imgUrl = SCREENSHOTS[t.id] || "";
              const tags   = TEMPLATE_TAGS[t.id] || [];
              const hasImg = !!imgUrl;

              return (
                <div
                  key={t.id}
                  className={`pro-card${!hasImg ? " no-screenshot" : ""}`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  {/* Thumbnail */}
                  <div className="pro-thumb">
                    {hasImg ? (
                      <img
                        className="pro-thumb-img"
                        src={imgUrl}
                        alt={`${t.name} preview`}
                      />
                    ) : (
                      <div className="pro-placeholder">
                        <div className="pro-placeholder-glow"/>
                        <div className="pro-placeholder-roman">
                          {["I","II","III","IV","V"][i] || "I"}
                        </div>
                        <div className="pro-placeholder-lines">
                          <div className="pro-placeholder-bar" style={{width:"100%"}}/>
                          <div className="pro-placeholder-bar" style={{width:"65%"}}/>
                          <div className="pro-placeholder-bar" style={{width:"40%"}}/>
                        </div>
                      </div>
                    )}

                    {/* Badges */}
                    <div className="pro-thumb-badges">
                      <span className="pro-badge-premium">Pro</span>
                      {t.isNew && <span className="pro-badge-new">New</span>}
                    </div>

                    {/* Hover overlay — only when screenshot exists */}
                    {hasImg && (
                      <div className="pro-thumb-overlay">
                        <button className="pro-preview-btn" onClick={() => openLightbox(t.name, imgUrl)}>
                          <EyeIcon/> Preview
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="pro-card-body">
                    <div className="pro-card-title">{t.name}</div>
                    <p className="pro-card-desc">{t.description}</p>
                    {tags.length > 0 && (
                      <div className="pro-chips">
                        {tags.map(tag => <span key={tag} className="pro-chip">{tag}</span>)}
                      </div>
                    )}
                  </div>
                    
                  {/* Footer */}
                  <div className="pro-card-foot">
                    <button
                      className="pro-btn pro-btn-gold"
                      onClick={() => navigate(`/subscription?template=${t.id}`)}
                    >
                      Use Template
                      <div className="pro-btn-ring"><ArrowRight/></div>
                    </button>
                    <button
                      className="pro-btn pro-btn-ghost"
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

        {/* READ-ONLY LIGHTBOX */}
        {lightbox && (
          <div
            className="pro-lightbox"
            onClick={e => e.target === e.currentTarget && closeLightbox()}
          >
            <div className="pro-lightbox-header">
              <div className="pro-lightbox-name">
                {lightbox.name}
                <span>Pro</span>
              </div>
              <button className="pro-lightbox-close" onClick={closeLightbox}>✕</button>
            </div>
            <div className="pro-lightbox-img-wrap">
              <img
                className="pro-lightbox-img"
                src={lightbox.url}
                alt={`${lightbox.name} full preview`}
              />
            </div>
            <div className="pro-lightbox-hint">Press Esc or click outside to close</div>
          </div>
        )}

      </div>
    </>
  );
}