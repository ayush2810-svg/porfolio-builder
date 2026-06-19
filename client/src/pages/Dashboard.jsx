import React from "react";
import { useNavigate } from "react-router-dom";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

@keyframes fadeUp  { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn  { from{opacity:0} to{opacity:1} }
@keyframes drift   { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 33%{transform:translate(36px,-26px) scale(1.07) rotate(7deg)} 66%{transform:translate(-26px,20px) scale(0.96) rotate(-5deg)} }
@keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.2} }
@keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
@keyframes lineGrow{ from{transform:scaleX(0)} to{transform:scaleX(1)} }
@keyframes countUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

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
  --green:     #34d399;
}

.db-root {
  min-height: 100%;
  background: var(--bg);
  font-family: 'Outfit', sans-serif;
  position: relative;
  overflow-x: hidden;
  padding: 28px 32px 56px;
  color: var(--white);
}

/* Blobs */
.db-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
.db-blob  { position:absolute;border-radius:50%;filter:blur(90px);animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
.b1 { width:560px;height:560px;top:-180px;left:-100px; background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);opacity:0.36;--d:24s; }
.b2 { width:440px;height:440px;bottom:-120px;right:6%;  background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);opacity:0.32;--d:21s;--dl:-6s; }
.b3 { width:340px;height:340px;top:38%;right:-70px;     background:radial-gradient(circle,var(--purple) 0%,transparent 70%);opacity:0.16;--d:27s;--dl:-9s; }

.db-grain {
  position:fixed;inset:0;z-index:0;pointer-events:none;
  background-image:radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px);
  background-size:26px 26px;
}

.db-inner { position:relative;z-index:2;width:100%;margin:0 auto; }

/* ── Welcome header ── */
.db-hero { margin-bottom:28px; animation:fadeUp 0.45s ease both; }
.db-tag  { display:inline-flex;align-items:center;gap:7px;font-size:10.5px;font-weight:500;letter-spacing:0.13em;text-transform:uppercase;color:var(--txt-2);margin-bottom:10px; }
.db-tag-dot  { width:6px;height:6px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--pink));animation:pulse 2.5s ease-in-out infinite; }
.db-tag-dash { width:22px;height:1px;background:var(--pink); }
.db-h1 { font-family:'Syne',sans-serif;font-size:clamp(28px,3.2vw,42px);font-weight:800;line-height:0.96;letter-spacing:-0.03em;color:var(--white);margin-bottom:8px; }
.db-h1 .hollow {
  background: linear-gradient(120deg, var(--purple), var(--pink) 55%, var(--blue));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.db-sub { font-size:14px;color:var(--txt-2);font-weight:300; }
.db-rule { width:100%;height:1px;background:var(--border-md);margin:22px 0;transform-origin:left;animation:lineGrow 0.6s 0.2s ease both; }

/* ── Stats row ── */
.db-stats { display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:22px; }
.db-stat  {
  background:var(--glass);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid var(--border-md);border-radius:18px;
  padding:18px 20px;
  transition:box-shadow 0.18s,transform 0.18s,background 0.18s;
  animation:countUp 0.45s ease both;
}
.db-stat:hover { box-shadow:0 14px 32px -10px rgba(0,0,0,0.5);transform:translateY(-2px);background:var(--glass-hi); }
.db-stat-num   {
  font-family:'Syne',sans-serif;font-size:30px;font-weight:800;letter-spacing:-0.02em;line-height:1;margin-bottom:5px;
  background:linear-gradient(120deg,var(--purple),var(--cyan));
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.db-stat-label { font-size:12px;color:var(--txt-2);font-weight:300; }
.db-stat-badge { margin-top:6px;font-size:11px;font-weight:500; }
.up   { color:var(--green); }
.dim  { color:var(--txt-3); }

/* ── Section heading ── */
.db-sec-hd {
  display:flex;align-items:center;justify-content:space-between;
  margin-bottom:14px;
}
.db-sec-title { font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:var(--white);letter-spacing:0.01em; }
.db-sec-link  { font-size:12px;color:var(--txt-2);font-weight:400;background:none;border:none;cursor:pointer;transition:color 0.15s;padding:0;font-family:'Outfit',sans-serif; }
.db-sec-link:hover { color:var(--white); }

/* ── Promo row ── */
.db-promo { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:22px; }
.db-promo-card {
  border-radius:18px;padding:20px 22px;
  display:flex;align-items:center;justify-content:space-between;gap:16px;
  border:1px solid var(--border-md);
  position:relative;overflow:hidden;
  transition:transform 0.15s,box-shadow 0.15s;
}
.db-promo-card:hover { transform:translateY(-2px);box-shadow:0 14px 36px -12px rgba(0,0,0,0.55); }
.db-promo-free { background:var(--glass);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px); }
.db-promo-pro  { background:linear-gradient(135deg, rgba(139,92,246,0.22), rgba(236,72,153,0.18));border-color:rgba(236,72,153,0.3); }
.db-promo-pro::before { content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--purple),var(--pink),var(--cyan),var(--purple));background-size:200% 100%;animation:shimmer 3s linear infinite; }
.db-promo-badge { font-size:9.5px;font-weight:600;letter-spacing:0.11em;text-transform:uppercase;padding:2px 8px;border-radius:5px;display:inline-block;margin-bottom:6px; }
.badge-free { background:var(--glass-hi);color:var(--txt-2); }
.badge-pro  { background:rgba(236,72,153,0.18);color:#f9a8d4; }
.db-promo-title { font-family:'Syne',sans-serif;font-size:15px;font-weight:700;letter-spacing:-0.01em; }
.db-promo-desc  { font-size:12.5px;font-weight:300;margin-top:3px; }

/* ── Action grid ── */
.db-actions { display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:22px; }
.db-action-card {
  background:var(--glass);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid var(--border-md);border-radius:18px;
  padding:20px;cursor:pointer;
  display:flex;align-items:flex-start;gap:14px;
  transition:transform 0.15s,box-shadow 0.15s,border-color 0.15s,background 0.15s;
  animation:fadeUp 0.45s ease both;
}
.db-action-card:hover { transform:translateY(-2px);box-shadow:0 14px 32px -10px rgba(0,0,0,0.5);border-color:rgba(236,72,153,0.4);background:var(--glass-hi); }
.db-action-icon {
  width:42px;height:42px;border-radius:13px;
  display:flex;align-items:center;justify-content:center;
  font-size:20px;flex-shrink:0;
  background:rgba(255,255,255,0.06);
  border:1px solid var(--border);
  transition:background 0.15s;
}
.db-action-card:hover .db-action-icon { background:linear-gradient(135deg, rgba(139,92,246,0.3), rgba(236,72,153,0.3)); }
.db-action-title { font-family:'Syne',sans-serif;font-size:13.5px;font-weight:700;color:var(--white);margin-bottom:3px; }
.db-action-desc  { font-size:12px;color:var(--txt-2);font-weight:300;line-height:1.5; }
.db-action-arrow { margin-left:auto;color:var(--txt-2);flex-shrink:0;opacity:0;transition:opacity 0.15s,transform 0.15s,color 0.15s; }
.db-action-card:hover .db-action-arrow { opacity:1;transform:translateX(3px);color:var(--pink); }

/* ── Get started card ── */
.db-start-card {
  background:var(--glass);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border:1px solid var(--border-md);border-radius:20px;
  padding:26px 28px;margin-bottom:22px;
  position:relative;overflow:hidden;
  animation:fadeUp 0.45s 0.12s ease both;
  transition:box-shadow 0.18s;
}
.db-start-card:hover { box-shadow:0 18px 44px -14px rgba(0,0,0,0.55); }
.db-start-card::before { content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--purple),var(--pink));border-radius:20px 20px 0 0; }
.db-start-inner { display:flex;align-items:flex-start;justify-content:space-between;gap:24px; }
.db-start-body  { flex:1;min-width:0; }
.db-start-title { font-family:'Syne',sans-serif;font-size:18px;font-weight:700;color:var(--white);letter-spacing:-0.01em;margin-bottom:6px; }
.db-start-desc  { font-size:13.5px;color:var(--txt-2);font-weight:300;line-height:1.7;margin-bottom:20px;max-width:500px; }

/* Steps */
.db-steps { display:flex;gap:0;border:1px solid var(--border-md);border-radius:13px;overflow:hidden;margin-bottom:20px; }
.db-step  { flex:1;padding:13px 15px;border-right:1px solid var(--border-md);background:rgba(255,255,255,0.03);display:flex;align-items:flex-start;gap:9px; }
.db-step:last-child { border-right:none; }
.db-step-num { font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:var(--white);background:rgba(255,255,255,0.08);border:1px solid var(--border-md);width:22px;height:22px;border-radius:7px;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px; }
.db-step strong { display:block;font-size:12px;font-weight:600;color:var(--white);margin-bottom:2px; }
.db-step span   { font-size:11.5px;color:var(--txt-2);font-weight:300; }

/* Coming soon */
.db-coming { display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:22px; }
.db-coming-card {
  background:rgba(255,255,255,0.03);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  border:1px dashed var(--border-md);border-radius:18px;
  padding:18px 18px;
  animation:fadeUp 0.45s ease both;
  position:relative;overflow:hidden;
}
.db-coming-tag  { font-size:9px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--txt-2);padding:2px 7px;background:rgba(255,255,255,0.06);border-radius:4px;display:inline-block;margin-bottom:10px; }
.db-coming-title{ font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:var(--white);margin-bottom:4px; }
.db-coming-desc { font-size:12px;color:var(--txt-2);font-weight:300;line-height:1.5; }
.db-coming-icon { position:absolute;top:14px;right:14px;font-size:18px;opacity:0.3; }

/* Bottom divider */
.db-divider { display:flex;align-items:center;gap:12px;margin:6px 0 20px; }
.db-divider-line { flex:1;height:1px;background:var(--border); }
.db-divider-txt  { font-size:10.5px;letter-spacing:0.1em;text-transform:uppercase;color:var(--txt-2);white-space:nowrap;font-weight:500; }

/* Buttons */
.btn { height:42px;padding:0 20px;border-radius:11px;border:none;font-family:'Syne',sans-serif;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:transform 0.12s,box-shadow 0.15s,filter 0.15s; }
.btn-dark  { background:linear-gradient(135deg,var(--purple),var(--pink));color:#fff; }
.btn-dark:hover  { transform:translateY(-1px);box-shadow:0 10px 26px -6px rgba(236,72,153,0.5);filter:brightness(1.06); }
.btn-ghost { background:var(--glass);color:var(--white);border:1px solid var(--border-md); }
.btn-ghost:hover { background:var(--glass-hi);box-shadow:0 6px 18px -6px rgba(0,0,0,0.4); }
.btn-sm  { height:34px;padding:0 14px;font-size:11px; }
.btn-ring { width:18px;height:18px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center; }

/* Mobile */
@media (max-width:900px) {
  .db-stats   { grid-template-columns:1fr 1fr; }
  .db-actions { grid-template-columns:1fr 1fr; }
  .db-coming  { grid-template-columns:1fr 1fr; }
  .db-start-inner { flex-direction:column; }
}
@media (max-width:600px) {
  .db-root    { padding:20px 16px 48px; }
  .db-stats   { grid-template-columns:1fr 1fr; }
  .db-promo   { grid-template-columns:1fr; }
  .db-actions { grid-template-columns:1fr; }
  .db-coming  { grid-template-columns:1fr 1fr; }
  .db-steps   { flex-direction:column; }
  .db-step    { border-right:none;border-bottom:1px solid var(--border-md); }
  .db-step:last-child { border-bottom:none; }
  .db-h1      { font-size:28px; }
  .b3 { display:none; }
}
@media (max-width:420px) {
  .db-stats  { grid-template-columns:1fr; }
  .db-coming { grid-template-columns:1fr; }
}
`;

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const BtnArrow = () => (
  <div className="btn-ring">
    <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 5h6M5 2l3 3-3 3"/>
    </svg>
  </div>
);

const ACTIONS = [
  { emoji:"🗂️", title:"Create Portfolio",          desc:"Start from a curated template",              path:"/select-template" },
  { emoji:"📁", title:"My Portfolios",             desc:"View and manage your saved work",            path:"/my-portfolios" },
  { emoji:"📝", title:"My Résumé",                 desc:"Checkout your Résumé",                       path:"/resume" },
  { emoji:"🖼️", title:"Modern Templates",          desc:"Clean, contemporary starter layouts",        path:"/modern" },
  { emoji:"💼", title:"Professional Templates",    desc:"Formal, structured, client-ready designs",   path:"/professional" },
  { emoji:"⚡", title:"Quick Actions",             desc:"Shortcuts to your most-used tools",          path:"/actions" },
  { emoji:"📊", title:"Portfolio Analytics",       desc:"See who's viewing your portfolio",           path:"/analytics" },
  { emoji:"🔗", title:"Share Portfolio",           desc:"Copy your public link to share anywhere",    path:"/share" },
  { emoji:"⚙️", title:"Account Settings",          desc:"Profile, billing, and preferences",          path:"/settings" },
];

const COMING = [
  { emoji:"🤖", title:"AI Portfolio Assistant",    desc:"Let AI write your project descriptions and bio" },
  { emoji:"📄", title:"Resume Upload & Autofill",  desc:"Upload a PDF — we'll fill your portfolio automatically" },
  { emoji:"📈", title:"Portfolio Analytics",       desc:"Detailed traffic, click-through, and viewer stats" },
  { emoji:"🎨", title:"More Templates",            desc:"Expanding the library with new modern and professional styles" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <>
      <style>{css}</style>
      <div className="db-root">

        {/* Blobs */}
        <div className="db-blobs" aria-hidden="true">
          <div className="db-blob b1"/><div className="db-blob b2"/><div className="db-blob b3"/>
        </div>

        <div className="db-inner">

          {/* ── Hero ── */}
          <div className="db-hero">
            <div className="db-tag">
              <span className="db-tag-dot"/>
              <span className="db-tag-dash"/>
              Dashboard
            </div>
            <h1 className="db-h1">
              Welcome back, <span className="hollow">{firstName}.</span>
            </h1>
            <p className="db-sub">Your portfolio workspace — manage, build, and publish your work.</p>
          </div>

          <div className="db-rule"/>

          {/* ── Stats ── */}
          <div className="db-stats">
            {[
              { num:"3",    label:"Portfolios",    badge:"↑ +1 this month",    cls:"up" },
              { num:"1.2K", label:"Profile Views", badge:"↑ +18% vs last month",cls:"up" },
              { num:"24",   label:"Template Uses",  badge:"All time",           cls:"dim" },
              { num:"Pro",  label:"Current Plan",   badge:"Renews Aug 12",      cls:"dim" },
            ].map((s,i)=>(
              <div key={i} className="db-stat" style={{animationDelay:`${i*0.07}s`}}>
                <div className="db-stat-num">{s.num}</div>
                <div className="db-stat-label">{s.label}</div>
                <div className={`db-stat-badge ${s.cls}`}>{s.badge}</div>
              </div>
            ))}
          </div>

          {/* ── Promo ── */}
          <div className="db-promo" style={{animation:"fadeUp 0.45s 0.1s ease both"}}>
            <div className="db-promo-card db-promo-free">
              <div>
                <span className="db-promo-badge badge-free">Free</span>
                <div className="db-promo-title" style={{color:"var(--ink)"}}>Modern Templates</div>
                <div className="db-promo-desc" style={{color:"var(--ink-55)"}}>Curated designs, yours at no cost</div>
              </div>
              <button className="btn btn-dark btn-sm" onClick={()=>navigate("/modern")}>Browse</button>
            </div>
            <div className="db-promo-card db-promo-pro">
              <div>
                <span className="db-promo-badge badge-pro">Pro Access</span>
                <div className="db-promo-title" style={{color:"#fff"}}>✦ Premium Edition</div>
                <div className="db-promo-desc" style={{color:"rgba(255,255,255,0.45)"}}>Unlock the full template collection</div>
              </div>
              <button
                className="btn btn-sm"
                style={{background:"rgba(255,255,255,0.13)",color:"#fff",border:"1px solid rgba(255,255,255,0.18)",borderRadius:8,height:34,padding:"0 14px",fontFamily:"Syne",fontSize:11,fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase",cursor:"pointer",flexShrink:0}}
                onClick={()=>navigate("/subscription")}
              >Upgrade</button>
            </div>
          </div>

          {/* ── Get started card ── */}
          <div className="db-start-card">
            <div className="db-start-inner">
              <div className="db-start-body">
                <div style={{fontFamily:"Syne",fontSize:11,fontWeight:600,letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--ink-55)",marginBottom:8,display:"flex",alignItems:"center",gap:8}}>
                  <span style={{width:16,height:1,background:"var(--border-md)",display:"inline-block"}}/>
                  First Steps
                </div>
                <div className="db-start-title">Build your first portfolio</div>
                <p className="db-start-desc">Choose a template, fill in your details, and go live in minutes. No design experience needed.</p>
                <div className="db-steps">
                  {[{n:"01",t:"Select",d:"Pick a template"},{n:"02",t:"Compose",d:"Fill in your details"},{n:"03",t:"Publish",d:"Share with the world"}].map(s=>(
                    <div key={s.n} className="db-step">
                      <div className="db-step-num">{s.n}</div>
                      <div><strong>{s.t}</strong><span>{s.d}</span></div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-dark" onClick={()=>navigate("/select-template")}>
                  Start New Portfolio <BtnArrow/>
                </button>
              </div>
            </div>
          </div>

          {/* ── Quick actions ── */}
          <div className="db-sec-hd" style={{animation:"fadeUp 0.45s 0.14s ease both"}}>
            <div className="db-sec-title">Quick Actions</div>
            <button className="db-sec-link" onClick={()=>navigate("/actions")}>View all →</button>
          </div>

          <div className="db-actions">
            {ACTIONS.map((a,i)=>(
              <div
                key={i}
                className="db-action-card"
                style={{animationDelay:`${0.06*i}s`}}
                onClick={()=>navigate(a.path)}
              >
                <div className="db-action-icon">{a.emoji}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div className="db-action-title">{a.title}</div>
                  <div className="db-action-desc">{a.desc}</div>
                </div>
                <div className="db-action-arrow"><ArrowRight/></div>
              </div>
            ))}
          </div>

          {/* ── Coming soon ── */}
          <div className="db-divider">
            <div className="db-divider-line"/>
            <div className="db-divider-txt">Coming Soon 🚀</div>
            <div className="db-divider-line"/>
          </div>

          <div className="db-coming">
            {COMING.map((c,i)=>(
              <div key={i} className="db-coming-card" style={{animationDelay:`${0.07*i}s`}}>
                <div className="db-coming-icon">{c.emoji}</div>
                <div className="db-coming-tag">Soon</div>
                <div className="db-coming-title">{c.title}</div>
                <div className="db-coming-desc">{c.desc}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}