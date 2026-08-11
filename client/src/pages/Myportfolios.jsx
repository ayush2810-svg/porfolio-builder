import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Neo from "../templates/modern/Neo";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

@keyframes fadeUp  { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn  { from{opacity:0} to{opacity:1} }
@keyframes drift   { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 40%{transform:translate(34px,-22px) scale(1.06) rotate(7deg)} 70%{transform:translate(-22px,16px) scale(0.96) rotate(-5deg)} }
@keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.2} }
@keyframes lineGrow{ from{transform:scaleX(0)} to{transform:scaleX(1)} }
@keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
@keyframes emptyFloat {
  0%,100% { transform:translateY(0); }
  50%     { transform:translateY(-8px); }
}

:root {
  --bg:        #000000;
  --purple:    #8b5cf6;
  --pink:      #f3f3f3;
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

.mp-root {
  min-height: 100%;
  background: var(--bg);
  font-family: 'Outfit', sans-serif;
  position: relative;
  overflow-x: hidden;
  padding: 32px 32px 64px;
  color: var(--white);
}

/* Blobs */
.mp-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
.mp-blob  { position:absolute;border-radius:50%;filter:blur(90px);opacity:0.36;animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
.b1 { width:560px;height:560px;top:-170px;left:-90px;  background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);--d:24s; }
.b2 { width:420px;height:420px;bottom:-120px;right:6%;  background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);--d:21s;--dl:-6s; }
.b3 { width:320px;height:320px;top:32%;right:-60px;    background:radial-gradient(circle,var(--purple) 0%,transparent 70%);opacity:0.16;--d:27s;--dl:-9s; }

.mp-inner {
  position: relative; z-index: 2;
  max-width: 1060px; margin: 0 auto;
}

/* ── Header ── */
.mp-header {
  display: flex; align-items: flex-end;
  justify-content: space-between; gap: 16px;
  margin-bottom: 10px;
  animation: fadeUp 0.45s ease both;
}

.mp-tag {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 10.5px; font-weight: 500;
  letter-spacing: 0.13em; text-transform: uppercase;
  color: var(--txt-2); margin-bottom: 10px;
}
.mp-dot  { width:6px;height:6px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--pink));animation:pulse 2.5s ease-in-out infinite; }
.mp-dash { width:22px;height:1px;background:var(--pink); }

.mp-h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(26px,3vw,38px); font-weight: 800;
  line-height: 0.96; letter-spacing: -0.03em; color: var(--white);
}
.mp-h1 .hollow {
  background: linear-gradient(120deg, var(--purple), var(--pink) 55%, var(--blue));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}

.mp-count {
  font-family: 'Syne', sans-serif;
  font-size: 11px; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase;
  padding: 4px 12px; border-radius: 8px;
  background: var(--glass-hi); color: var(--txt-2);
  margin-left: 12px; vertical-align: middle;
}

.mp-sub {
  font-size: 13.5px; color: var(--txt-2);
  font-weight: 300; margin-top: 8px;
}

.mp-rule {
  width: 100%; height: 1px;
  background: var(--border-md); margin: 20px 0;
  transform-origin: left;
  animation: lineGrow 0.6s 0.2s ease both;
}

/* Header actions */
.mp-header-actions {
  display: flex; gap: 8px; align-items: center; flex-shrink: 0;
}

/* ── Grid ── */
.mp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
}

/* ── Portfolio card ── */
.mp-card {
  background: var(--glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-md);
  border-radius: 18px;
  overflow: hidden;
  transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s, background 0.18s;
  animation: fadeUp 0.45s ease both;
  cursor: default;
  display: flex; flex-direction: column;
}
.mp-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 44px -14px rgba(0,0,0,0.55);
  border-color: rgba(236,72,153,0.35);
  background: var(--glass-hi);
}

/* Colourful top strip per template */
.mp-card-strip {
  height: 3px;
  flex-shrink: 0;
}
.strip-neo      { background: linear-gradient(90deg,var(--blue),var(--purple)); }
.strip-modern   { background: linear-gradient(90deg,var(--blue),var(--cyan)); }
.strip-editorial{ background: linear-gradient(90deg,#f59e0b,#ef4444); }
.strip-professional { background: linear-gradient(90deg,var(--purple),var(--pink)); }
.strip-default  { background: linear-gradient(90deg,var(--purple),var(--pink)); }

/* Thumbnail preview block */
.mp-thumb {
  height: 130px;
  display: flex; align-items: center; justify-content: center;
  position: relative; overflow: hidden;
  border-bottom: 1px solid var(--border);
}
.mp-thumb-num {
  position: absolute; top: 10px; right: 12px;
  font-family: 'Syne', sans-serif;
  font-size: 10px; font-weight: 700; letter-spacing: 0.1em;
  color: rgba(255,255,255,0.25);
}

/* Abstract mini-UI lines in thumb */
.mp-thumb-ui {
  position: absolute; inset: 0;
  display: flex; flex-direction: column;
  padding: 20px 18px; gap: 7px; opacity: 0.3;
  transition: opacity 0.2s;
}
.mp-card:hover .mp-thumb-ui { opacity: 0.45; }
.mp-thumb-bar { height: 5px; border-radius: 3px; background: var(--white); }
.mp-thumb-row { display: flex; gap: 7px; flex: 1; }
.mp-thumb-block { border-radius: 5px; background: var(--white); }

/* Emoji in center of thumb */
.mp-thumb-emoji { font-size: 34px; position: relative; z-index: 2; }

/* Card body */
.mp-card-body { padding: 18px 18px 16px; flex: 1; display: flex; flex-direction: column; }

.mp-card-label {
  font-size: 9.5px; font-weight: 600; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--txt-3); margin-bottom: 6px;
}

.mp-card-title {
  font-family: 'Syne', sans-serif;
  font-size: 15px; font-weight: 700;
  color: var(--white); letter-spacing: -0.01em;
  margin-bottom: 5px; line-height: 1.2;
}

.mp-card-desc {
  font-size: 12.5px; color: var(--txt-2); font-weight: 300;
  line-height: 1.6; margin-bottom: 14px; flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Template badge */
.mp-badge {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 10px; font-weight: 600;
  letter-spacing: 0.09em; text-transform: capitalize;
  padding: 3px 9px; border-radius: 6px;
  margin-bottom: 14px;
}
.mp-badge-dot {
  width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0;
}
.mp-badge-neo         { background: rgba(59,130,246,0.16);  color:#93c5fd; }
.mp-badge-neo .mp-badge-dot         { background:#60a5fa; }
.mp-badge-modern      { background: rgba(6,182,212,0.16);   color:#67e8f9; }
.mp-badge-modern .mp-badge-dot      { background:#22d3ee; }
.mp-badge-editorial   { background: rgba(245,158,11,0.16);  color:#fcd34d; }
.mp-badge-editorial .mp-badge-dot   { background:#fbbf24; }
.mp-badge-professional{ background: rgba(139,92,246,0.18); color:#c4b5fd; }
.mp-badge-professional .mp-badge-dot{ background:#a78bfa; }
.mp-badge-default     { background: var(--glass-hi);         color:var(--txt-2); }
.mp-badge-default .mp-badge-dot     { background:var(--txt-2); }

/* Card footer */
.mp-card-foot {
  border-top: 1px solid var(--border);
  padding: 12px 18px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}

/* Buttons */
.mp-btn {
  height: 32px; padding: 0 14px;
  border-radius: 9px; border: none;
  font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
  letter-spacing: 0.05em; text-transform: uppercase;
  cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
  transition: transform 0.11s, box-shadow 0.13s, filter 0.13s, background 0.13s;
  white-space: nowrap;
}
.mp-btn-dark { background:linear-gradient(135deg,var(--purple),var(--pink));color:#fff; }
.mp-btn-dark:hover { transform:translateY(-1px);box-shadow:0 8px 22px -6px rgba(236,72,153,0.5);filter:brightness(1.06); }
.mp-btn-ghost { background:var(--glass);color:var(--white);border:1px solid var(--border-md); }
.mp-btn-ghost:hover { background:var(--glass-hi);box-shadow:0 4px 14px -4px rgba(0,0,0,0.4); }
.mp-btn-danger { background:rgba(241,90,82,0.12);color:var(--red);border:1px solid rgba(241,90,82,0.25); }
.mp-btn-danger:hover { background:rgba(241,90,82,0.2); }
.mp-btn:active { transform:translateY(0)!important;box-shadow:none!important; }

/* Large CTA btn */
.mp-btn-lg {
  height: 44px; padding: 0 22px; font-size: 12.5px;
  border-radius: 11px;
}
.mp-btn-ring { width:18px;height:18px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center; }

/* ── Empty state ── */
.mp-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 16px; padding: 80px 20px;
  text-align: center;
  animation: fadeUp 0.5s 0.2s ease both;
}
.mp-empty-icon {
  font-size: 48px; opacity: 0.3;
  animation: emptyFloat 3.5s ease-in-out infinite;
}
.mp-empty-title {
  font-family: 'Syne', sans-serif;
  font-size: 18px; font-weight: 700;
  color: var(--white); letter-spacing: -0.01em;
}
.mp-empty-desc {
  font-size: 14px; color: var(--txt-2); font-weight: 300;
  line-height: 1.7; max-width: 280px;
}

.mp-preview{
    width:100%;
    height:130px;
    overflow:hidden;
    position:relative;
}

.mp-preview > *{
    position:absolute;
    top:0;
    left:0;

    width:1900px;      /* original width of Neo */
    height:auto;

    transform:scale(.18);
    transform-origin:top left;
}

/* ── Skeleton loader ── */
.mp-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
}
@keyframes skeletonShimmer {
  0%   { background-position: -400px 0; }
  100% { background-position: 400px 0; }
}
.mp-skel {
  border-radius: 18px; overflow: hidden;
  border: 1px solid var(--border-md);
  background: var(--glass);
  animation: fadeIn 0.4s ease both;
}
.mp-skel-thumb { height: 130px; }
.mp-skel-body  { padding: 18px; }
.mp-skel-line  {
  height: 10px; border-radius: 5px; margin-bottom: 9px;
  background: linear-gradient(90deg, rgba(255,255,255,0.06) 25%, rgba(255,255,255,0.14) 50%, rgba(255,255,255,0.06) 75%);
  background-size: 800px 100%;
  animation: skeletonShimmer 1.4s ease-in-out infinite;
}
.mp-skel-thumb { background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.09) 50%, rgba(255,255,255,0.04) 75%); background-size:800px 100%; animation:skeletonShimmer 1.4s ease-in-out infinite; }

/* Mobile */
@media (max-width: 640px) {
  .mp-root { padding: 22px 16px 48px; }
  .mp-header { flex-direction: column; align-items: flex-start; gap: 12px; }
  .mp-grid { grid-template-columns: 1fr; }
  .b3 { display: none; }
}
`;

/* Strip class per template */
const stripClass = t => {
  const m = { neo:"strip-neo", modern:"strip-modern", editorial:"strip-editorial", professional:"strip-professional" };
  return m[t] || "strip-default";
};

/* Badge class per template */
const badgeClass = t => {
  const m = { neo:"mp-badge-neo", modern:"mp-badge-modern", editorial:"mp-badge-editorial", professional:"mp-badge-professional" };
  return m[t] || "mp-badge-default";
};

/* Thumb bg per template */
const thumbBg = t => {
  const m = {
    neo:"#f0f4ff", modern:"#e8f6ff",
    editorial:"#fff8ed", professional:"#f5f0ff",
  };
  return m[t] || "#f5f5f2";
};

/* Emoji per template */
const thumbEmoji = t => {
  const m = { neo:"⚡", modern:"🔲", editorial:"📰", professional:"💼" };
  return m[t] || "✦";
};

const ArrowRight = () => (
  <svg width="9" height="9" viewBox="0 0 10 10" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 5h6M5 2l3 3-3 3"/>
  </svg>
);

const BtnArrow = () => (
  <div className="mp-btn-ring">
    <svg width="9" height="9" viewBox="0 0 10 10" fill="none"
      stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 5h6M5 2l3 3-3 3"/>
    </svg>
  </div>
);

function SkeletonCards() {
  return (
    <div className="mp-skeleton-grid">
      {[1,2,3].map(i => (
        <div key={i} className="mp-skel" style={{animationDelay:`${i*0.07}s`}}>
          <div className="mp-skel-thumb"/>
          <div className="mp-skel-body">
            <div className="mp-skel-line" style={{width:"40%"}}/>
            <div className="mp-skel-line" style={{width:"80%",height:14,marginBottom:12}}/>
            <div className="mp-skel-line" style={{width:"95%"}}/>
            <div className="mp-skel-line" style={{width:"70%"}}/>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function MyPortfolios({ portfolio }) {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const templateMap = { neo: Neo }; 

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get("/portfolio/my-portfolio");
        setPortfolios(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleGenerateResume = async (portfolioId) => {
    try {
      const res = await API.post(`/resume/generate/${portfolioId}`);
      console.log("FULL RESPONSE:", res.data);
      console.log("RESUME:", res.data.resume);
      navigate(`/resume/edit/${res.data.resume._id}`);
    } catch (err) {
      console.log(err);
      console.log(err.response);
      console.log(err.response?.data);
    alert(JSON.stringify(err.response?.data, null, 2));
    }
  }

  const handleDelete= async(id) =>{
    try {
      await API.delete(`/portfolio/delete/${id}`);
      
      setPortfolios(portfolios.filter((p)=>p._id !== id));
      alert("portfolio deleted successfully");
      
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to delete this portfolio");
    }
  }

 
  return (
    <>
      <style>{css}</style>
      <div className="mp-root">

        {/* Blobs */}
        <div className="mp-blobs" aria-hidden="true">
          <div className="mp-blob b1"/><div className="mp-blob b2"/><div className="mp-blob b3"/>
        </div>

        <div className="mp-inner">

          {/* ── Header ── */}
          <div className="mp-header">
            <div>
              <div className="mp-tag">
                <span className="mp-dot"/>
                <span className="mp-dash"/>
                Portfolios
              </div>
              <h1 className="mp-h1">
                My <span className="hollow">portfolios.</span>
                {portfolios.length > 0 && (
                  <span className="mp-count">
                    {portfolios.length} {portfolios.length === 1 ? "entry" : "entries"}
                  </span>
                )}
              </h1>
              <p className="mp-sub">Manage and publish your work.</p>
            </div>

            <div className="mp-header-actions">
              <button
                className="mp-btn mp-btn-dark mp-btn-lg"
                onClick={() => navigate("/select-template")}
              >
                + New Portfolio
                <BtnArrow/>
              </button>
            </div>
          </div>

          <div className="mp-rule"/>

          {/* ── Content ── */}
          {loading ? (
            <SkeletonCards/>
          ) : portfolios.length === 0 ? (
            <div className="mp-empty">
              <div className="mp-empty-icon">📁</div>
              <div className="mp-empty-title">No portfolios yet</div>
              <p className="mp-empty-desc">
                You haven't created any portfolios. Build your first one to get started.
              </p>
              <button
                className="mp-btn mp-btn-dark mp-btn-lg"
                onClick={() => navigate("/select-template")}
              >
                Create Portfolio <BtnArrow/>
              </button>
            </div>
          ) : (
            <div className="mp-grid">
              {portfolios.map((portfolio, idx) =>{
                const Template = templateMap[portfolio.template] || Neo;
                
                return (
                  <div
                  key={portfolio._id}
                  className="mp-card"
                  style={{animationDelay:`${idx * 0.07}s`}}
                >
                  {/* Top colour strip */}
                  <div className={`mp-card-strip ${stripClass(portfolio.template)}`}/>

                  {/* Thumbnail */}
                  <div className="mp-thumb" >
                    <div className="mp-thumb-num">No.{String(idx+1).padStart(2,"0")}</div>
                    <div className="mp-preview">
                      <Template 
                      {...portfolio}
                      preview/>
                      </div>
                  </div>

                  {/* Body */}
                  <div className="mp-card-body">
                    <div className="mp-card-label">Portfolio Entry</div>
                    <div className="mp-card-title">{portfolio.title || "Untitled Portfolio"}</div>
                    <p className="mp-card-desc">
                      {portfolio.description || "No description provided."}
                    </p>
                    <span className={`mp-badge ${badgeClass(portfolio.template)}`}>
                      <span className="mp-badge-dot"/>
                      {portfolio.template ? portfolio.template.charAt(0).toUpperCase() + portfolio.template.slice(1) : "Default"} Edition
                    </span>
                  </div>

                  {/* Footer actions */}
                  <div className="mp-card-foot">
                    <div style={{display:"flex",gap:6, flexWrap:"wrap"}}>
                      <button
                        className="mp-btn mp-btn-dark"
                        onClick={() => navigate(`/portfolio/${portfolio.user?.username}/${portfolio._id}`)}
                      >
                        View <ArrowRight/>
                      </button>
                      <button
                        className="mp-btn mp-btn-ghost"
                        onClick={() => navigate(`/builder/${portfolio._id}`)}
                      >
                        Edit
                      </button>
                    </div>
                    <button 
                     className="mp-btn mp-btn-danger"
                     onClick={() =>  handleDelete(portfolio._id)}>
                      Delete
                    </button>

                    <button
                      className="mp-btn mp-btn-ghost"
                      onClick={() => handleGenerateResume(portfolio._id)}
                    >
                      Resume
                    </button>
                  </div>
                </div>
              )})}
            </div>
          )}

        </div>
      </div>
    </>
  );
}