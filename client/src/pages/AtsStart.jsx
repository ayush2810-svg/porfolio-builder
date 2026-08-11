import API from "../services/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ATSPanel, {ATSScanningAnimation} from '../component/resume/ATSPanel';

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --df-bg: #0f172a;
  --df-bg-deep: #0a0f1e;
  --df-surface: rgba(255, 255, 255, 0.04);
  --df-surface-hover: rgba(255, 255, 255, 0.07);
  --df-border: rgba(255, 255, 255, 0.08);
  --df-border-strong: rgba(255, 255, 255, 0.14);
  --df-text: #f8fafc;
  --df-text-dim: #94a3b8;
  --df-text-faint: #64748b;
  --df-purple: #8b5cf6;
  --df-pink: #ec4899;
  --df-gradient: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);

  --ats-red: #f87171;
  --ats-orange: #fb923c;
  --ats-yellow: #fbbf24;
  --ats-green: #34d399;
}

@keyframes fadeUp   { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn   { from{opacity:0} to{opacity:1} }
@keyframes blobFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%      { transform: translate(4%, -6%) scale(1.08); }
  66%      { transform: translate(-3%, 4%) scale(0.95); }
}

body { font-family: 'Outfit', sans-serif; background-color: var(--df-bg); color: var(--df-text); }

/* ---------- Landing ---------- */

.ats-start-page {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
  padding: 20px;
  overflow: hidden;
  background: var(--df-bg);
  animation: fadeIn 0.8s ease-in-out;
}

.ats-start-page::before,
.ats-start-page::after {
  content: '';
  position: absolute;
  width: 480px;
  height: 480px;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.35;
  z-index: 0;
  pointer-events: none;
  animation: blobFloat 14s ease-in-out infinite;
}

.ats-start-page::before {
  background: var(--df-purple);
  top: -120px;
  left: -100px;
}

.ats-start-page::after {
  background: var(--df-pink);
  bottom: -140px;
  right: -100px;
  animation-delay: -7s;
}

.ats-start-page h1 {
  position: relative;
  z-index: 1;
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 2.75rem;
  margin-bottom: 18px;
  background: var(--df-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: -0.02em;
}

.ats-start-page p {
  position: relative;
  z-index: 1;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 34px;
  color: var(--df-text-dim);
  max-width: 560px;
}

.ats-start-page button {
  position: relative;
  z-index: 1;
  background: var(--df-gradient);
  color: white;
  border: none;
  padding: 15px 34px;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 0.01em;
  cursor: pointer;
  border-radius: 999px;
  box-shadow: 0 8px 30px rgba(139, 92, 246, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.ats-start-page button:hover  { transform: translateY(-2px); box-shadow: 0 12px 36px rgba(236, 72, 153, 0.4); }
.ats-start-page button:active { transform: translateY(0) scale(0.97); }

/* ---------- Upload modal ---------- */

.ats-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(5, 8, 20, 0.75);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.25s ease;
}

.ats-upload-card {
  position: relative;
  width: min(500px, 90%);
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  border: 1px solid var(--df-border);
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  backdrop-filter: blur(20px);
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.5);
  animation: fadeUp 0.3s ease;
}

.ats-upload-card h2 {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 1.8rem;
  color: var(--df-text);
  margin-bottom: 10px;
}

.ats-upload-card p {
  font-size: 1rem;
  color: var(--df-text-dim);
  margin-bottom: 25px;
}

.ats-modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 35px;
  height: 35px;
  border: 1px solid var(--df-border);
  border-radius: 50%;
  background: var(--df-surface);
  color: var(--df-text-dim);
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s ease, color 0.2s ease;
}
.ats-modal-close:hover { background: var(--df-surface-hover); color: var(--df-text); }

.ats-upload-area {
  border: 2px dashed var(--df-border-strong);
  border-radius: 14px;
  padding: 30px 20px;
  margin-bottom: 20px;
  background: rgba(255, 255, 255, 0.02);
}

.ats-upload-icon { font-size: 42px; margin-bottom: 10px; }

.ats-upload-area h3 {
  font-family: 'Syne', sans-serif;
  color: var(--df-text);
  margin-bottom: 5px;
}

.ats-upload-area span {
  display: block;
  color: var(--df-text-faint);
  font-size: 14px;
  margin-bottom: 20px;
}

.ats-file-label {
  display: inline-block;
  background: var(--df-gradient);
  color: white;
  font-weight: 500;
  padding: 10px 22px;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.ats-file-label:hover { transform: translateY(-1px); }
.ats-file-label input { display: none; }

.ats-selected-file {
  margin-top: 18px;
  padding: 10px 14px;
  background: var(--df-surface);
  border: 1px solid var(--df-border);
  border-radius: 8px;
  font-size: 14px;
  color: var(--df-text);
  word-break: break-word;
}

.ats-scan-button {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 10px;
  background: var(--df-gradient);
  color: white;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.ats-scan-button:hover:not(:disabled) { transform: translateY(-1px); }
.ats-scan-button:disabled { opacity: 0.35; cursor: not-allowed; }

/* ---------- Scan workspace ---------- */

.ats-scan-workspace {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: var(--df-bg-deep);
  animation: fadeIn 0.35s ease;
  overflow: hidden;
}

.ats-analysis-side {
  position: relative;
  flex-direction: column;
  justify-content: center;
  padding: 60px;
  color: var(--df-text);
  overflow-y: auto;
  background:
    radial-gradient(circle at 15% 20%, rgba(139, 92, 246, 0.18), transparent 55%),
    radial-gradient(circle at 85% 80%, rgba(236, 72, 153, 0.14), transparent 55%),
    var(--df-bg-deep);
}

.ats-analysis-side h2 {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 2rem;
  margin-bottom: 12px;
}

.ats-analysis-side p {
  color: var(--df-text-dim);
  max-width: 450px;
  margin-bottom: 35px;
}

.ats-scanning-icon {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  border: 2px solid var(--df-purple);
  margin-bottom: 30px;
  animation: scanPulse 1.4s infinite;
}

@keyframes scanPulse {
  0%   { transform: scale(1);    box-shadow: 0 0 0 rgba(139, 92, 246, 0.5); }
  50%  { transform: scale(1.08); box-shadow: 0 0 35px rgba(236, 72, 153, 0.45); }
  100% { transform: scale(1);    box-shadow: 0 0 0 rgba(139, 92, 246, 0.5); }
}

.ats-scan-loader {
  width: 100%;
  max-width: 450px;
  height: 6px;
  background: var(--df-surface);
  border: 1px solid var(--df-border);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 30px;
}

.ats-scan-loader-bar {
  width: 40%;
  height: 100%;
  background: var(--df-gradient);
  border-radius: inherit;
  animation: scanProgress 1.5s infinite ease-in-out;
}

@keyframes scanProgress {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(350%); }
}

.ats-scan-status {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 9px 0;
  color: var(--df-text-dim);
}

.ats-scan-status span { color: var(--ats-green); font-weight: 600; }

.ats-resume-side {
  padding: 35px;
  background: #111827;
  border-left: 1px solid var(--df-border);
  display: flex;
  flex-direction: column;
}

.ats-resume-side h3 {
  font-family: 'Syne', sans-serif;
  color: var(--df-text);
  margin-bottom: 15px;
}

.ats-resume-side iframe {
  width: 100%;
  height: 100%;
  min-height: 600px;
  border: 1px solid var(--df-border);
  background: white;
  border-radius: 10px;
}

.ats-docx-preview {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--df-surface);
  border: 1px solid var(--df-border);
  border-radius: 10px;
  color: var(--df-text-dim);
}

.ats-docx-preview div  { font-size: 60px; margin-bottom: 15px; }
.ats-docx-preview p    { font-weight: 600; margin-bottom: 5px; color: var(--df-text); }
.ats-docx-preview span { color: var(--df-text-faint); }

@keyframes ats-sweep {
  0%   { transform: rotate(-90deg); }
  50%  { transform: rotate(90deg); }
  100% { transform: rotate(-90deg); }
}

.ats-needle.is-scanning {
  transition: none;
  animation: ats-sweep 1.6s ease-in-out infinite;
}

.ats-gauge-svg { display: block; width: 100%; height: auto; overflow: visible; }
`;
const LOADING_MESSAGES = [
  "Scanning resume...",
  "Parsing resume...",
  "Extracting skills...",
  "Checking ATS compatibility...",
  "Matching keywords...",
  "Evaluating formatting...",
  "Running AI analysis...",
  "Generating suggestions...",
];

const GAUGE_SEGMENTS = [
  { color: "var(--ats-red)", d: "M 10 150 A 140 140 0 0 1 106.74 16.86" },
  { color: "var(--ats-orange)", d: "M 106.74 16.86 A 140 140 0 0 1 193.26 16.86" },
  { color: "var(--ats-yellow)", d: "M 193.26 16.86 A 140 140 0 0 1 263.26 67.68" },
  { color: "var(--ats-green)", d: "M 263.26 67.68 A 140 140 0 0 1 290 150" },
];

export default function AtsStart( LOADING_MESSAGES ) {
  const navigate = useNavigate();
  const [showUpload, setShowUpload] = useState(false);
  const [file, setFile] = useState(null);
  const [scanStage, setScanStage] = useState("upload");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [needleAngle, setNeedleAngle] = useState(-90);
  const [needleGlow, setNeedleGlow] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleScan = async () => {
  if (!file) return;

  try {
    console.log("🚀 Starting ATS scan...");
    setScanStage("scanning");

    const formData = new FormData();
    formData.append("resume", file);


    const res = await API.post(
      "/ai/ats/uploads",
      formData
    );

    console.log("ATS Result:", res.data);

    setResult(res.data);
    setScanStage("complete-animation");

    setTimeout(() => {
      setScanStage("result");
    }, 2000);

  } catch (error) {
    console.error("ATS Error:", error);

    if(error.response?.status === 429){
      setErrorMessage(error.response.data.message || "Rate limit exceeded. Please try again later.");
      setScanStage("error");
      return;
    }
    setErrorMessage("Something went wrong. Please try again.");
    setScanStage("error");
  }
    setScanStage("upload");
  }
  return (
  <>
    <style>{css}</style>

    <div className="ats-start-page">

      <h1>ATS Scanner</h1>

      <p>
        This tool helps you analyze your resume and understand how it
        performs against Applicant Tracking Systems (ATS). Upload your
        resume to see how well it matches job descriptions and get tips
        for improvement.
      </p>

      <button onClick={() => setShowUpload(true)}>
        Start Scanning Your Resume
      </button>

    </div>

    {showUpload && (
      <>
      {scanStage === "upload" ? (
      <div className="ats-modal-overlay">

        <div className="ats-upload-card">

          <button
            className="ats-modal-close"
            onClick={() => {
              setShowUpload(false);
              setFile(null);
            }}
          >
            ✕
          </button>

          <h2>Scan Your Resume</h2>

          <p>
            Upload your resume and we'll analyze its ATS compatibility.
          </p>

          <div className="ats-upload-area">

            <div className="ats-upload-icon">
              📄
            </div>

            <h3>Upload your resume</h3>

            <span>PDF or DOCX</span>

            <label className="ats-file-label">
              Choose File

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  setFile(e.target.files[0]);
                }}
              />
            </label>

            {file && (
              <div className="ats-selected-file">
                📄 {file.name}
              </div>
            )}

          </div>

          <button
            className="ats-scan-button"
            disabled={!file}
            onClick={handleScan}
          >
            Scan Resume
          </button>

        </div>

      </div>
      ):(
      <div className="ats-scan-workspace">

        <div className="ats-analysis-side">
          {scanStage === "scanning" && (
            <ATSScanningAnimation
              score={0}
              scanning={true}
              loadingMessage={LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]}
              mode="external"
            />
          )}

          {scanStage === "complete-animation" && result && (
            <ATSScanningAnimation
              score={result.score}
              scanning={false}
              mode="external"
            />
          )}

          {scanStage === "result" && result && (
              <ATSPanel
                externalResult={result}
                mode="external"
              />
            )}

        </div>

        <div className="ats-resume-side">

          <h3>Your Resume</h3>

          {file?.type === "application/pdf" ? (
            <iframe
              src={URL.createObjectURL(file)}
              title="Resume Preview"
            />
          ) : (
            <div className="ats-docx-preview">
              <div>📄</div>
              <p>{file?.name}</p>
              <span>DOCX Resume</span>
            </div>
          )}

        </div>

      </div>
      )}
  </>
  )}
</>
)}
