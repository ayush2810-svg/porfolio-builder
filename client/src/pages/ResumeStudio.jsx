import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import ContentPanel from "../component/resume/ContentPanel";
import TemplatePanel from "../component/resume/TemplatePanel";
import DesignPanel from "../component/resume/DesignPanel";
import ATSPanel from "../component/resume/ATSPanel";
import ResumePreview from "../component/resume/ResumePreview";
import AIChat from "../component/AIChat";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp   { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
  @keyframes drift    { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 40%{transform:translate(28px,-20px) scale(1.05) rotate(6deg)} 70%{transform:translate(-20px,14px) scale(0.96) rotate(-4deg)} }
  @keyframes spin     { to{transform:rotate(360deg)} }
  @keyframes sheen    { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
  @keyframes glowPulse{ 0%,100%{opacity:0.55} 50%{opacity:1} }

  html, body, #root { height: 100%; }
  #root { overflow: hidden; }

  :root {
    --bg:        #000000;
    --bg-2:      #0f172a;
    --purple:    #8b5cf6;
    --pink:      #ec4899;
    --blue:      #3b82f6;
    --cyan:      #22d3ee;
    --white:     #ffffff;
    --txt-2:     rgba(255,255,255,0.64);
    --txt-3:     rgba(255,255,255,0.40);
    --border:    rgba(255,255,255,0.09);
    --border-md: rgba(255,255,255,0.16);
    --glass:     rgba(255,255,255,0.05);
    --glass-hi:  rgba(255,255,255,0.10);
    --grad:      linear-gradient(135deg, var(--purple), var(--pink));
    --grad-2:    linear-gradient(135deg, var(--blue), var(--cyan));
  }

  .resume-studio {
    height: 100vh;
    display: flex;
    flex-direction: column;
    background:
      radial-gradient(ellipse 900px 500px at 12% -10%, rgba(139,92,246,0.16), transparent 60%),
      radial-gradient(ellipse 800px 500px at 100% 110%, rgba(34,211,238,0.12), transparent 60%),
      var(--bg);
    font-family: 'Outfit', sans-serif;
    color: var(--white);
    position: relative;
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
  }

  /* Blobs */
  .resume-blobs { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
  .resume-blob  { position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.28; animation: drift var(--d,22s) ease-in-out infinite; animation-delay: var(--dl,0s); }
  .rb1 { width: 560px; height: 560px; top: -160px; left: -80px; background: var(--grad); --d: 26s; }
  .rb2 { width: 440px; height: 440px; bottom: -120px; right: 6%; background: var(--grad-2); --d: 23s; --dl: -7s; }

  @media (prefers-reduced-motion: reduce) {
    .resume-blob, .rs-shimmer, .resume-tab.active::after { animation: none !important; }
  }

  /* ── Top bar ── */
  .resume-navbar {
    flex-shrink: 0;
    height: 60px;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 22px;
    border-bottom: 1px solid var(--border);
    background: rgba(11,17,32,0.72);
    backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);
    position: relative;
    z-index: 10;
  }
  .resume-navbar::after {
    content: "";
    position: absolute;
    left: 0; right: 0; bottom: -1px;
    height: 0px;
    background: linear-gradient(90deg, transparent, rgba(236,72,153,0.5), rgba(139,92,246,0.5), transparent);
  }

  .resume-brand { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
  .resume-brand-mark {
    width: 26px; height: 26px; flex-shrink: 0;
    border-radius: 8px;
    background: var(--grad);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 800;
    box-shadow: 0 0 16px rgba(236,72,153,0.45);
  }
  .resume-navbar h2 {
    font-family: 'Syne', sans-serif;
    font-size: 14.5px;
    font-weight: 700;
    letter-spacing: 0.01em;
    color: var(--white);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .resume-navbar-sub {
    font-size: 11px;
    color: var(--txt-3);
    white-space: nowrap;
  }
  .resume-navbar-actions { display: flex; gap: 8px; flex-shrink: 0; }

  .rs-btn {
    height: 36px; padding: 0 16px;
    border-radius: 10px; border: 1px solid var(--border-md);
    background: var(--glass);
    color: var(--white);
    font-family: 'Outfit', sans-serif;
    font-size: 12.5px; font-weight: 500;
    cursor: pointer;
    display: inline-flex; align-items: center; gap: 6px;
    transition: background 0.15s, box-shadow 0.15s, border-color 0.15s, transform 0.11s;
    white-space: nowrap;
  }
  .rs-btn:hover { background: var(--glass-hi); box-shadow: 0 4px 16px -4px rgba(0,0,0,0.55); }
  .rs-btn:active { transform: translateY(1px); }
  .rs-btn:focus-visible { outline: 2px solid var(--cyan); outline-offset: 2px; }

  .rs-btn-back { background: transparent; border-color: transparent; color: var(--txt-2); }
  .rs-btn-back:hover { background: var(--glass); color: var(--white); }

  .rs-btn-primary {
    position: relative;
    overflow: hidden;
    background: var(--grad);
    border-color: transparent; color: #fff; font-weight: 600;
    box-shadow: 0 4px 18px -4px rgba(236,72,153,0.45);
  }
  .rs-btn-primary:hover { filter: brightness(1.08); box-shadow: 0 8px 22px -4px rgba(236,72,153,0.6); }
  .rs-btn-primary .rs-shimmer {
    position: absolute; inset: 0;
    background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.35) 50%, transparent 65%);
    background-size: 200% 100%;
    animation: sheen 3.2s linear infinite;
    pointer-events: none;
  }

  .rs-btn-ghost { background: var(--glass-hi); }
  .rs-btn-ghost:hover { background: rgba(255,255,255,0.14); }

  /* ── Body layout ── */
  .resume-body {
    flex: 1;
    display: flex;
    min-height: 0;
    min-width: 0;
    position: relative;
    z-index: 2;
  }

  /* ── Sidebar ── */
  .resume-sidebar {
    width: 400px;
    padding: 10px;
    max-width: 40vw;
    flex-shrink: 0;
    border-right: 1px solid var(--border);
    background: rgba(15,23,42,0.5);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    overflow-y: auto;
    position: relative;
    scrollbar-width: thin;
    scrollbar-color: var(--border-md) transparent;
  }
  .resume-sidebar::-webkit-scrollbar { width: 5px; }
  .resume-sidebar::-webkit-scrollbar-thumb { background: var(--border-md); border-radius: 3px; }
  .resume-sidebar::-webkit-scrollbar-track { background: transparent; }

  /* Tab pills */
  .resume-tabs {
    position: relative;
    display: flex;
    gap: 18px;
    overscroll-behavior-x: contain;
    overflow-x: auto;
    overflow-y: hidden;
    padding-bottom: 19px;
    margin-bottom: 10px;
    border-bottom: 1px solid var(--border);
    white-space: nowrap;
    scrollbar-width: none;
    -ms-overflow-style: none;
    -webkit-overflow-scrolling: touch;
  }
  .resume-tabs::-webkit-scrollbar { display: none; }

  .resume-tab {
    flex-shrink: 0;
    height: 39px;
    padding: 0 19px;
    border-radius: 11px;
    border: 1px solid var(--border-md);
    background: rgba(255,255,255,0.04);
    color: var(--txt-2);
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    position: relative;
    overscroll-behavior: contain;
    touch-action: pan-x;
    transition: background 0.18s, color 0.18s, border-color 0.18s, box-shadow 0.18s;
  }
  .resume-tab:hover:not(.active) { background: rgba(255,255,255,0.09); color: var(--white); border-color: rgba(255,255,255,0.22); }
  .resume-tab:focus-visible { outline: 2px solid var(--cyan); outline-offset: 2px; }
  .resume-tab.active {
    background: var(--grad);
    color: white;
    border-color: transparent;
    box-shadow: 0 6px 20px -4px rgba(236,72,153,0.5);
  }
  .resume-tab.active::after {
    content: "";
    position: absolute;
    bottom: -15px; left: 50%;
    width: 6px; height: 6px;
    transform: translateX(-50%);
    border-radius: 50%;
    background: var(--cyan);
    box-shadow: 0 0 10px var(--cyan);
    animation: glowPulse 1.8s ease-in-out infinite;
  }

  .resume-panel {
  animation: fadeUp 0.32s ease both; 
  }

  /* ── Preview pane ── */
  .resume-preview {
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: 28px;
    position: relative;
    scrollbar-width: thin;
    scrollbar-color: var(--border-md) transparent;
  }
  .resume-preview::-webkit-scrollbar { width: 6px; }
  .resume-preview::-webkit-scrollbar-thumb { background: var(--border-md); border-radius: 3px; }
  .resume-preview-inner {
    max-width: 880px;
    margin: 0 auto;
    animation: fadeIn 0.4s ease both;
  }

  /* ── Loading state ── */
  .resume-loading {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg);
    color: var(--txt-2);
    font-family: 'Outfit', sans-serif;
    font-size: 13.5px;
    gap: 12px;
  }
  .resume-loading-ring {
    width: 22px; height: 22px;
    border: 2.5px solid var(--border-md);
    border-top-color: var(--pink);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  /* Mobile / compatibility */
  @media (max-width: 500px) {
    html, body, #root { height: auto; overflow: visible; }
    .resume-studio { height: auto; min-height: 100vh; overflow: visible; }
    .resume-body { flex-direction: column; }
    .resume-sidebar { width: 100%; max-width: 100%; max-height: 60vh; border-right: none; border-bottom: 1px solid var(--border); }
    .resume-preview { padding: 16px; }
    .resume-navbar-sub { display: none; }
  }

  @supports not (backdrop-filter: blur(1px)) {
    .resume-navbar, .resume-sidebar { background: var(--bg-2); }
  }

  .ai-modal{
    position: fixed;

    left: 420px;      /* sidebar width + a little gap */
    top: 140px;

    width: 400px;
    max-height: 60vh;
    padding: 10px 20px;
    padding-right: 0px;  

    background:#12192b;
    border:1px solid rgba(255,255,255,.08);
    border-radius:18px;

    display:flex;
    flex-direction:column;

    z-index:9999;

    box-shadow:
        0 25px 80px rgba(0,0,0,.45);

    animation:slideIn .25s ease;

    overflow:hidden;
}

/* Heading */
.ai-modal h2{
    font-family:"Syne",sans-serif;
    font-size:24px;
    margin-bottom:25px;
}

/* Section titles */
.ai-modal h4{
    font-family:"Syne",sans-serif;
    font-size:14px;
    margin-bottom:10px;
    color:#f472b6;
    text-transform:uppercase;
    letter-spacing:.08em;
}

/* Summary boxes */
.ai-modal p{
    background:rgba(255,255,255,.04);
    border:1px solid rgba(255,255,255,.08);
    border-radius:12px;
    padding:16px;
    font-size:14px;
    line-height:1.8;
    color:rgba(255,255,255,.82);
    margin-bottom:20px;
    white-space:pre-wrap;
}

/* Divider */
.ai-modal hr{
    border:none;
    height:1px;
    background:rgba(255,255,255,.08);
    margin:22px 0;
}

/* Buttons */
.ai-actions{
    display:flex;
    justify-content:flex-end;
    gap:12px;
    margin-top:25px;
    padding-right: 40px; 
}

/* Shared button style */
.ai-actions button{
    height:42px;
    padding:0 22px;
    border-radius:10px;
    border:none;
    cursor:pointer;
    font-family:"Outfit",sans-serif;
    font-size:13px;
    font-weight:600;
    transition:.2s;
}

/* Cancel */
.ai-actions button:nth-child(1){
    background:rgba(255,255,255,.06);
    color:white;
    border:1px solid rgba(255,255,255,.1);
}

.ai-actions button:nth-child(1):hover{
    background:rgba(255,255,255,.1);
}

/* Regenerate */
.ai-actions button:nth-child(2){
    background:#1e293b;
    color:#67e8f9;
    border:1px solid rgba(103,232,249,.2);
}

.ai-actions button:nth-child(2):hover{
    background:#263449;
}

/* Accept */
.ai-actions button:nth-child(3){
    background:linear-gradient(135deg,#8b5cf6,#ec4899);
    color:white;
}

.ai-actions button:nth-child(3):hover{
    transform:translateY(-2px);
    box-shadow:0 8px 25px rgba(236,72,153,.35);
}

/* Animations */
@keyframes fadeIn{
    from{opacity:0;}
    to{opacity:1;}
}

@keyframes popUp{
    from{
        opacity:0;
        transform:translateY(25px) scale(.96);
    }
    to{
        opacity:1;
        transform:translateY(0) scale(1);
    }
}
    .ai-error{
    background:#431515;
    color:#ffb4b4;
    border:1px solid #ff5c5c;
    padding:12px 16px;
    border-radius:12px;
    margin-bottom:15px;
    font-size:14px;
    animation:fadeIn .2s ease;
}
.ai-content{
    flex:1;
    overflow-y:auto;
    padding-right:8px;

    scrollbar-width: thin;              /* Firefox */
    scrollbar-color: rgba(255,255,255,.5) transparent;
}

/* Chrome, Edge, Brave */
.ai-content::-webkit-scrollbar{
    width:1px;
}

.ai-content::-webkit-scrollbar-track{
    background:transparent;
}

.ai-content::-webkit-scrollbar-thumb{
    background:transparent;
    transition:0.2s;
}

.ai-content::-webkit-scrollbar-thumb:hover{
    background:rgba(255,255,255,.7);
}
`;


function ResumeStudio() {
  const { id } = useParams();
  const isEditMode = !!id;
  const [activeTab, setActiveTab] = useState("content");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const tabsRef = useRef(null);
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    loadResume();
  }, []);

  const loadResume = async () => {
    try {
      const res = await API.get(`/resume/${id}`);
      setResume(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveResume = async () => {
    setSaving(true);
    try {
      if (isEditMode) {
        await API.put(`/resume/${id}`, resume);
      } else {
        await API.post("/resume", resume);
      }
      navigate("/resume");
    } catch (error) {
      console.log("error saving the resume", error);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    const tabs = tabsRef.current;

    if (!tabs) {
      return;
    }
    const handleWheel = (e) => {
      e.preventDefault();
      tabs.scrollLeft += e.deltaY;
    };
    tabs.addEventListener("wheel", handleWheel, {
      passive: false
    });
    return () => {
      tabs.removeEventListener("wheel", handleWheel);
    };
  }, [resume]);

   const  improveSummary = async() => {

    setAiError("");
    if(!resume.summary){
      return
    };
    try {
      setLoadingAI(true);

      const res = await API.post("/ai/improveSummary", {
        summary: resume.summary
      });

      console.log("Ai Response:" ,res.data);

      setAiSuggestion(res.data.summary);
      setShowAIModal(true);
    } catch (error) {
       setAiError(
        error.response?.data?.message ||
        "Unknown AI error"
       );
       setShowAIModal(true);
    }finally{
      setLoadingAI(false);
    }
  };

  if (!resume) {
    return (
      <>
        <style>{css}</style>
        <div className="resume-loading">
          <div className="resume-loading-ring" />
          Loading résumé...
        </div>
      </>
    );
  }

  const tabs = [
    { key: "content", label: "Content" },
    { key: "templates", label: "Templates" },
    { key: "design", label: "Design" },
    { key: "ats", label: "ATS" },
  ];

  return (
    <>
      <style>{css}</style>

      <div className="resume-studio">

        <div className="resume-blobs" aria-hidden="true">
          <div className="resume-blob rb1" />
          <div className="resume-blob rb2" />
        </div>

        {/* Top bar */}
        <div className="resume-navbar">
          <button className="rs-btn rs-btn-back" onClick={() => navigate("/resume")}>
            ← Back
          </button>

          <div className="resume-brand">
            <span className="resume-brand-mark">✦</span>
            <div style={{ minWidth: 0 }}>
              <h2>{resume.fullname ? `${resume.fullname}'s Résumé` : "Resume Studio"}</h2>
              <div className="resume-navbar-sub">{isEditMode ? "Editing" : "New résumé"}</div>
            </div>
          </div>

          <div className="resume-navbar-actions">
            <button className="rs-btn rs-btn-primary" onClick={saveResume} disabled={saving}>
              <span className="rs-shimmer" />
              {saving ? "Saving…" : "Save"}
            </button>
            <button className="rs-btn rs-btn-ghost">
              Export
            </button>
          </div>
        </div>

        <div className="resume-body">

          {/* Sidebar */}
          <div className="resume-sidebar">

            <div 
              ref={tabsRef}
              className="resume-tabs"
            >
             
              {tabs.map((t) => (
                <button
                  key={t.key}
                  className={`resume-tab ${activeTab === t.key ? "active" : ""}`}
                  onClick={() => setActiveTab(t.key)}
                  aria-current={activeTab === t.key}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === "content" && (
              <div className="resume-panel">
                <ContentPanel 
                resume={resume} 
                setResume={setResume}
                
                showAIModal={showAIModal}
                setShowAIModal={setShowAIModal}

                aiSuggestion={aiSuggestion}
                setAiSuggestion={setAiSuggestion}

                loadingAI={loadingAI}
                setLoadingAI={setLoadingAI}
                />
              </div>
            )}

            {activeTab === "templates" && (
              <div className="resume-panel">
                <TemplatePanel resume={resume} setResume={setResume} setActiveTab={setActiveTab} />
              </div>
            )}

            {activeTab === "design" && (
              <div className="resume-panel">
                <DesignPanel resume={resume} setResume={setResume} />
              </div>
            )}

            {activeTab === "ats" && (
              <div className="resume-panel">
                <ATSPanel resume = {resume} />
              </div>
            )}

          </div>

          {/* Preview */}
          <div className="resume-preview">
            <div className="resume-preview-inner">
              <ResumePreview resume={resume} />
            </div>
          </div>

            
          {showAIModal && (
          <div className="ai-modal">
            {aiError && (
              <div className="ai-error">
                ⚠ {aiError}
              </div>
            )}
             <div className="ai-content">
            <h2>✨ AI Suggestion</h2>
            <h4>Current Summary</h4>
            <p>{resume.summary}</p>
        <hr />
            <h4>Suggested Summary</h4>
            <p>{aiSuggestion}</p>
            </div>
              <div className="ai-actions">
              <button
                onClick={() => setShowAIModal(false)}
              >
              Cancel
              </button>
              <button
              onClick={improveSummary}
              disabled={loadingAI}>
                {loadingAI ? "Generating..." : "🔄 Regenerate"}
              </button>
              <button
                onClick={() => {
                  setResume({
                  ...resume,
                  summary: aiSuggestion
                });
              setShowAIModal(false);
              }}
                >
                Accept
              </button>
            </div>
          </div>
        )
        }
          
        </div>

      </div>
      <AIChat 
      context = "resume"
      data={resume} 
      onUpdate={setResume} />
    </>
  );
}

export default ResumeStudio;