import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import ContentPanel from "../component/resume/ContentPanel";
import TemplatePanel from "../component/resume/TemplatePanel";
import DesignPanel from "../component/resume/DesignPanel";
import AIPanel from "../component/resume/AIPanel";
import ATSPanel from "../component/resume/ATSPanel";
import ResumePreview from "../component/resume/ResumePreview";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
  @keyframes drift   { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 40%{transform:translate(28px,-20px) scale(1.05) rotate(6deg)} 70%{transform:translate(-20px,14px) scale(0.96) rotate(-4deg)} }
  @keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.2} }
  @keyframes spin    { to{transform:rotate(360deg)} }

  html, body, #root { height: 100%; overflow: hidden; }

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
  }

  .resume-studio {
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--bg);
    font-family: 'Outfit', sans-serif;
    color: var(--white);
    position: relative;
    overflow: hidden;
  }

  /* Blobs */
  .resume-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
  .resume-blob  { position:absolute;border-radius:50%;filter:blur(90px);opacity:0.32;animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
  .rb1 { width:520px;height:520px;top:-150px;left:-60px; background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);--d:24s; }
  .rb2 { width:400px;height:400px;bottom:-110px;right:8%; background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);--d:21s;--dl:-6s; }

  /* ── Top bar ── */
  .resume-navbar {
    flex-shrink: 0;
    height: 56px;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 20px;
    border-bottom: 1px solid var(--border);
    background: rgba(15,23,42,0.78);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    position: relative;
    z-index: 10;
  }
  .resume-navbar h2 {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: var(--white);
    flex: 1;
  }
  .resume-navbar-actions { display: flex; gap: 8px; flex-shrink: 0; }

  .rs-btn {
    height: 34px; padding: 0 16px;
    border-radius: 9px; border: 1px solid var(--border-md);
    background: var(--glass);
    color: var(--white);
    font-family: 'Outfit', sans-serif;
    font-size: 12.5px; font-weight: 500;
    cursor: pointer;
    display: inline-flex; align-items: center; gap: 6px;
    transition: background 0.13s, box-shadow 0.13s, border-color 0.13s, transform 0.11s;
    white-space: nowrap;
  }
  .rs-btn:hover { background: var(--glass-hi); box-shadow: 0 4px 14px -4px rgba(0,0,0,0.5); }
  .rs-btn:active { transform: translateY(1px); }
  .rs-btn-back { background: transparent; border-color: transparent; color: var(--txt-2); }
  .rs-btn-back:hover { background: var(--glass); color: var(--white); }
  .rs-btn-primary {
    background: linear-gradient(135deg, var(--purple), var(--pink));
    border-color: transparent; color: #fff; font-weight: 600;
  }
  .rs-btn-primary:hover { filter: brightness(1.08); box-shadow: 0 6px 18px -4px rgba(236,72,153,0.5); }
  .rs-btn-ghost { background: var(--glass-hi); }
  .rs-btn-ghost:hover { background: rgba(255,255,255,0.12); }

  /* ── Body layout ── */
  .resume-body {
    flex: 1;
    display: flex;
    min-height: 0;
    position: relative;
    z-index: 2;
  }

  /* ── Sidebar ── */
  .resume-sidebar {
    width: 360px;
    flex-shrink: 0;
    border-right: 1px solid var(--border);
    background: rgba(15,23,42,0.55);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    padding: 18px;
    overflow-y: auto;
  }
  .resume-sidebar::-webkit-scrollbar { width: 4px; }
  .resume-sidebar::-webkit-scrollbar-thumb { background: var(--border-md); border-radius: 2px; }

  /* Tab pills */
 .resume-tabs {
  display: flex;
  gap: 4px;
  background: var(--glass);
  border: 1px solid var(--border-md);
  border-radius: 20px;
  padding: 10px;
  margin-bottom: 10px;
  flex-wrap: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.resume-tabs::-webkit-scrollbar { display: none; }

.resume-tab {
  flex: 0 0 auto;
  width: 30%;
  min-width: 0;
  height: 32px;
  padding: 0 16px;
  border-radius: 9px;
  border: none;
  background: transparent;
  font-family: 'Syne', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--txt-2);
  cursor: pointer;
  transition: background 0.13s, color 0.13s;
  white-space: nowrap;
}
.resume-tab.active {
  background: linear-gradient(135deg, var(--purple), var(--pink));
  color: #fff;
}
.resume-tab:hover:not(.active) { background: var(--glass-hi); color: var(--white); }

  .resume-panel { animation: fadeIn 0.2s ease both; }

  /* ── Preview pane ── */
  .resume-preview {
    flex: 1;
    min-width: 0;
    padding: 28px;
    overflow-y: auto;
    background: rgba(2,6,15,0.3);
  }
  .resume-preview::-webkit-scrollbar { width: 5px; }
  .resume-preview::-webkit-scrollbar-thumb { background: var(--border-md); border-radius: 3px; }
  .resume-preview-inner {
    max-width: 820px;
    margin: 0 auto;
    background: #fff;
    border-radius: 14px;
    border: 1px solid var(--border-md);
    box-shadow: 0 16px 48px -10px rgba(0,0,0,0.55);
    overflow: hidden;
    min-height: 100%;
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
    gap: 12px;
  }
  .resume-loading-ring {
    width: 22px; height: 22px;
    border: 2.5px solid var(--border-md);
    border-top-color: var(--pink);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  /* Mobile */
  @media (max-width: 880px) {
    html, body, #root { overflow: auto; }
    .resume-studio { height: auto; min-height: 100vh; overflow: visible; }
    .resume-body { flex-direction: column; }
    .resume-sidebar { width: 100%; border-right: none; border-bottom: 1px solid var(--border); }
    .resume-preview { padding: 16px; }
  }
`;


function ResumeStudio() {
  const { id } = useParams();
  console.log("PARAM ID:", id);
  console.log("TYPE:", typeof id);
  const [activeTab, setActiveTab] = useState("content");
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);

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
    try {
      await API.put(`/resume/${id}`, resume);
      alert("resume Saved");
      navigate("/resume");
    } catch (error) {
      console.log("error saving the resume", error);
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

          <h2>Resume Studio</h2>

          <div className="resume-navbar-actions">
            <button className="rs-btn rs-btn-primary" onClick={saveResume}>
              Save
            </button>
            <button className="rs-btn rs-btn-ghost">
              Export
            </button>
          </div>
        </div>

        <div className="resume-body">

          {/* Sidebar */}
          <div className="resume-sidebar">

            <div className="resume-tabs" onWheel={(e) => {
                if (e.deltaY !== 0) {
                  e.currentTarget.scrollLeft += e.deltaY;
                }
              }}>
              <button
                className={`resume-tab ${activeTab === "content" ? "active" : ""}`}
                onClick={() => setActiveTab("content")}
              >
                Content
              </button>

              <button
                className={`resume-tab ${activeTab === "templates" ? "active" : ""}`}
                onClick={() => setActiveTab("templates")}
              >
                Templates
              </button>

              <button
                className={`resume-tab ${activeTab === "design" ? "active" : ""}`}
                onClick={() => setActiveTab("design")}
              >
                Design
              </button>

              <button
                className={`resume-tab ${activeTab === "ai" ? "active" : ""}`}
                onClick={() => setActiveTab("ai")}
              >
                AI
              </button>

              <button
                className={`resume-tab ${activeTab === "ats" ? "active" : ""}`}
                onClick={() => setActiveTab("ats")}
              >
                ATS
              </button>
            </div>

            {activeTab === "content" && (
              <div className="resume-panel">
                <ContentPanel
                  resume={resume}
                  setResume={setResume}
                />
              </div>
            )}

            {activeTab === "templates" && (
              <div className="resume-panel">
                <TemplatePanel
                  resume={resume}
                  setResume={setResume}
                  setActiveTab={setActiveTab}
                />
              </div>
            )}

            {activeTab === "design" && (
              <div className="resume-panel">
                <DesignPanel />
              </div>
            )}

            {activeTab === "ai" && (
              <div className="resume-panel">
                <AIPanel />
              </div>
            )}

            {activeTab === "ats" && (
              <div className="resume-panel">
                <ATSPanel />
              </div>
            )}

          </div>

          {/* Preview */}
          <div className="resume-preview">
            <div className="resume-preview-inner">
              <ResumePreview resume={resume} />
            </div>
          </div>

        </div>
        

      </div>
    </>
  );
}

export default ResumeStudio;