import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Template1 from "../component/resume/templates/Template1";
import Template2 from "../component/resume/templates/Template2";
import { sampleResume } from "../data/SampleResume";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp  { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
  @keyframes drift   { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 40%{transform:translate(34px,-22px) scale(1.06) rotate(7deg)} 70%{transform:translate(-22px,16px) scale(0.96) rotate(-5deg)} }
  @keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.2} }
  @keyframes lineGrow{ from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes emptyFloat { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }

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

  .rs-root {
    min-height: 100%;
    background: var(--bg);
    font-family: 'Outfit', sans-serif;
    position: relative;
    overflow-x: hidden;
    padding: 32px 32px 64px;
    color: var(--white);
  }

  /* Blobs */
  .rs-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
  .rs-blob  { position:absolute;border-radius:50%;filter:blur(90px);opacity:0.36;animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
  .b1 { width:560px;height:560px;top:-170px;left:-90px;  background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);--d:24s; }
  .b2 { width:420px;height:420px;bottom:-120px;right:6%;  background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);--d:21s;--dl:-6s; }
  .b3 { width:320px;height:320px;top:32%;right:-60px;    background:radial-gradient(circle,var(--purple) 0%,transparent 70%);opacity:0.16;--d:27s;--dl:-9s; }

  .rs-inner {
    position: relative; z-index: 2;
    max-width: 920px; margin: 0 auto;
  }

  /* Header */
  .rs-header {  
  display: flex; align-items: flex-end;
  justify-content: space-between; gap: 16px;
  margin-bottom: 10px;
  animation: fadeUp 0.45s ease both;
   }
  .rs-tag {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 0.13em; text-transform: uppercase;
    color: var(--txt-2); margin-bottom: 10px;
  }
  .rs-dot  { width:6px;height:6px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--pink));animation:pulse 2.5s ease-in-out infinite; }
  .rs-dash { width:22px;height:1px;background:var(--pink); }

  .rs-h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(26px, 3vw, 38px); font-weight: 800;
    line-height: 0.96; letter-spacing: -0.03em; color: var(--white);
    margin-bottom: 8px;
  }
  .rs-h1 .hollow {
    background: linear-gradient(120deg, var(--purple), var(--pink) 55%, var(--blue));
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .rs-sub { font-size: 13.5px; color: var(--txt-2); font-weight: 300; }
  .rs-rule {
    width: 100%; height: 1px; background: var(--border-md);
    margin: 20px 0; transform-origin: left;
    animation: lineGrow 0.6s 0.2s ease both;
  }

  /* ── Grid of cards ── */
  .rs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }

  .rs-card {
    background: var(--glass);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--border-md);
    border-radius: 10px;
    overflow: hidden;
    transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s, background 0.18s;
    animation: fadeUp 0.45s ease both;
    display: flex; flex-direction: column;
  }
  .rs-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 40px -12px rgba(0,0,0,0.55);
    border-color: rgba(236,72,153,0.35);
    background: var(--glass-hi);
  }

  /* Top accent strip, colour driven by template */
  .rs-card-strip { height: 3px; flex-shrink: 0; }

  /* ── Mini preview thumbnail ── */
  .rs-thumb {
    height: 120px;
    position: relative; overflow: hidden;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
  }
  .rs-thumb-ui {
    position: absolute; inset: 0;
    display: flex; flex-direction: column;
    padding: 16px; gap: 7px;
    opacity: 0.4;
    transition: opacity 0.2s;
  }
  .rs-card:hover .rs-thumb-ui { opacity: 0.55; }
  .rs-thumb-bar { height: 5px; border-radius: 3px; background: var(--white); }
  .rs-thumb-bar.w100 { width: 100%; }
  .rs-thumb-bar.w70  { width: 70%; }
  .rs-thumb-bar.w45  { width: 45%; }
  .rs-thumb-row { display: flex; gap: 7px; flex: 1; }
  .rs-thumb-block { border-radius: 5px; background: var(--white); }
  .rs-thumb-emoji { font-size: 30px; position: relative; z-index: 2; opacity: 0.9; }

  /* Card body */
  .rs-card-body { padding: 16px 18px 14px; flex: 1; display: flex; flex-direction: column; }

  .rs-card-name {
    font-family: 'Syne', sans-serif;
    font-size: 15px; font-weight: 700;
    color: var(--white); letter-spacing: -0.01em;
    margin-bottom: 6px; line-height: 1.2;
  }

  .mp-header-actions {
  display: flex; gap: 8px; align-items: center; flex-shrink: 0;
}

  .rs-card-badge {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 10px; font-weight: 600;
    letter-spacing: 0.09em; text-transform: capitalize;
    padding: 3px 9px; border-radius: 6px;
    margin-bottom: 4px; align-self: flex-start;
  }
  .rs-card-badge-dot { width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; }

  /* Card footer */
  .rs-card-foot {
    border-top: 1px solid var(--border);
    padding: 12px 18px;
    display: flex; align-items: center; gap: 8px;
  }

  .rs-thumb {
  height: 240px;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--border);
  background: #dfe3e8;
}

.rs-template-preview {
  position: absolute;
  top: 12px;
  left: 50%;

  width: 794px;

  transform: translateX(-50%) scale(0.32);
  transform-origin: top center;

  pointer-events: none;
}

  /* Buttons */
  .rs-btn {
    height: 32px; padding: 0 14px;
    border-radius: 9px; border: none;
    font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
    letter-spacing: 0.05em; text-transform: uppercase;
    cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
    transition: transform 0.11s, box-shadow 0.13s, filter 0.13s, background 0.13s;
    white-space: nowrap;
  }
  .rs-btn-ghost { background: var(--glass-hi); color: var(--white); border: 1px solid var(--border-md); flex: 1; justify-content: center; }
  .rs-btn-ghost:hover { background: rgba(255,255,255,0.12); box-shadow: 0 4px 14px -4px rgba(0,0,0,0.4); }
  .rs-btn-dark { background: linear-gradient(135deg, var(--purple), var(--pink)); color: #fff; flex: 1; justify-content: center; }
  .rs-btn-dark:hover { transform: translateY(-1px); box-shadow: 0 8px 22px -6px rgba(236,72,153,0.5); filter: brightness(1.06); }
  .rs-btn-danger { background: rgba(241,90,82,0.12); color: var(--red); border: 1px solid rgba(241,90,82,0.25); }
  .rs-btn-danger:hover { background: rgba(241,90,82,0.2); }
  .rs-btn:active { transform: translateY(0) !important; box-shadow: none !important; }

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
  .rs-empty {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 16px; padding: 80px 20px;
    text-align: center;
    animation: fadeUp 0.5s 0.2s ease both;
  }
  .rs-empty-icon { font-size: 48px; opacity: 0.3; animation: emptyFloat 3.5s ease-in-out infinite; }
  .rs-empty-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: var(--white); letter-spacing: -0.01em; }
  .rs-empty-desc { font-size: 14px; color: var(--txt-2); font-weight: 300; line-height: 1.7; max-width: 280px; }

  /* Mobile */
  @media (max-width: 640px) {
    .rs-root { padding: 22px 16px 48px; }
    .rs-grid { grid-template-columns: 1fr; }
    .b3 { display: none; }
  }
`;

const BtnArrow = () => (
  <div className="mp-btn-ring">
    <svg width="9" height="9" viewBox="0 0 10 10" fill="none"
      stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 5h6M5 2l3 3-3 3"/>
    </svg>
  </div>
);
/* ─────────────────────────────────────────────
   TEMPLATE REGISTRY
   Add a new entry here whenever a new resume
   template is created — nothing else needs to change.
───────────────────────────────────────────── */
const TEMPLATE_META = {
  template1: {
    label: "Template 1",
    emoji: "📄",
    strip: "linear-gradient(90deg,#3b82f6,#06b6d4)",
    badgeBg: "rgba(59,130,246,0.16)",
    badgeColor: "#93c5fd",
    badgeDot: "#60a5fa",
  },
  template2: {
    label: "Template 2",
    emoji: "�️",
    strip: "linear-gradient(90deg,#8b5cf6,#ec4899)",
    badgeBg: "rgba(139,92,246,0.18)",
    badgeColor: "#c4b5fd",
    badgeDot: "#60a5fa",
  },
};

const DEFAULT_TEMPLATE_META = {
  label: "Default",
  emoji: "📄",
  strip: "linear-gradient(90deg,#8b5cf6,#ec4899)",
  badgeBg: "rgba(255,255,255,0.08)",
  badgeColor: "rgba(255,255,255,0.62)",
  badgeDot: "rgba(255,255,255,0.62)",
};

function getTemplateMeta(templateKey) {
  if (!templateKey) return DEFAULT_TEMPLATE_META;
  return TEMPLATE_META[templateKey] || DEFAULT_TEMPLATE_META;
}

function Resume() {
  const [resumes, setResumes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await API.get("/resume/my-resumes");

      console.log("API RESPONSE:", res.data);
      setResumes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createResume = async() => {
    try {
      const res = await API.post("/resume/create");
      navigate(`/resume/edit/${res.data.resume._id}`);
    } catch (error) {
      console.log(error);
    }
  }

  const handleDelete = async (id) => {
    try {
      await API.delete(`/resume/deleteResume/${id}`);

      setResumes((prev) =>
        prev.filter((resume) => resume._id !== id)
      );

      alert("Resume deleted successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to delete resume");
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="rs-root">

        <div className="rs-blobs" aria-hidden="true">
          <div className="rs-blob b1" />
          <div className="rs-blob b2" />
          <div className="rs-blob b3" />
        </div>

        <div className="rs-inner">
          <div className="rs-header">
            <div>
            <div className="rs-tag">
              <span className="rs-dot" />
              <span className="rs-dash" />
              Résumé
            </div>
            <h1 className="rs-h1">My <span className="hollow">Résumés</span></h1>
            <p className="rs-sub">All the résumés you've built, in one place.</p>
          </div>
             <div className="mp-header-actions">
              <button
                className="mp-btn mp-btn-dark mp-btn-lg"
                onClick={createResume}
              >
                + New Resume
                <BtnArrow/>
              </button>
            </div>
            </div>
          <div className="rs-rule" />

          {resumes.length === 0 ? (
            <div className="rs-empty">
              <div className="rs-empty-icon">📄</div>
              <div className="rs-empty-title">No résumés yet</div>
              <p className="rs-empty-desc">Build your first résumé to see it listed here.</p>
              <button
                className="mp-btn mp-btn-dark mp-btn-lg"
                onClick={createResume}
              >
                Create Resume <BtnArrow/>
              </button>
            </div>
          ) : (
            <div className="rs-grid">
              {resumes.map((resume) => {
                const meta = getTemplateMeta(resume.template);
                return (
                  <div key={resume._id} className="rs-card">
                    <div className="rs-card-strip" style={{ background: meta.strip }} />

                    <div className="rs-thumb">
                      <div className="rs-template-preview">
                        <Template1 resume={resume} isPreview={true} />
                      </div>
                    </div>

                    <div className="rs-card-body">
                      <div
                        className="rs-card-badge"
                        style={{ background: meta.badgeBg, color: meta.badgeColor }}
                      >
                        <span className="rs-card-badge-dot" style={{ background: meta.badgeDot }} />
                        {meta.label}
                      </div>
                      <div className="rs-card-name">
                        {resume.fullName || resume.fullname}
                      </div>
                    </div>

                    <div className="rs-card-foot">
                      <button className="rs-btn rs-btn-ghost" onClick={() => navigate(`/resume/edit/${resume._id}`)}>
                        View
                      </button>
                      <button className="rs-btn rs-btn-dark" onClick={() => navigate(`/resume/edit/${resume._id}`)}>
                        Edit
                      </button>
                      <button className="rs-btn rs-btn-danger" onClick={() => handleDelete(resume._id)}>
                        🗑
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Resume;