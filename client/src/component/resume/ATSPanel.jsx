import API from "../../services/api";
import { useState, useRef, useEffect, useCallback } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ats-bg: #0B0F19;
    --ats-card: #141A24;
    --ats-border: rgba(255,255,255,.08);
    --ats-accent: #3B82F6;
    --ats-accent-2: #8B5CF6;
    --ats-text: #F8FAFC;
    --ats-text-secondary: #94A3B8;
    --ats-red: #EF4444;
    --ats-orange: #F97316;
    --ats-yellow: #EAB308;
    --ats-green: #22C55E;
    --ats-radius: 22px;
  }

  @keyframes ats-fadeUp   { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: translateY(0); } }
  @keyframes ats-fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes ats-float    { 0%,100% { transform: translate(-50%,-50%) translateY(0); } 50% { transform: translate(-50%,-50%) translateY(-14px); } }
  @keyframes ats-sweep    { 0% { transform: rotate(-90deg); } 50% { transform: rotate(90deg); } 100% { transform: rotate(-90deg); } }
  @keyframes ats-pulseDot { 0%,100% { opacity:.3; } 50% { opacity:1; } }
  @keyframes ats-scorePop { 0% { transform: scale(1); } 50% { transform: scale(1.08); } 100% { transform: scale(1); } }
  @keyframes ats-tagPop   { 0% { transform: scale(0) rotate(-6deg); opacity:0; } 70% { transform: scale(1.06) rotate(1deg); opacity:1; } 100% { transform: scale(1) rotate(0); } }
  @keyframes ats-blink    { 0%,100% { opacity:1; } 50% { opacity:0; } }
  @keyframes ats-glow     { 0%,100% { filter: drop-shadow(0 0 6px currentColor); } 50% { filter: drop-shadow(0 0 14px currentColor); } }
  @keyframes ats-spin     { to { transform: rotate(360deg); } }

  .ats-root {
    font-family: 'Inter', sans-serif;
    width: 100%;
    max-width: 640px;
    margin: 0 auto;
    color: var(--ats-text);
  }

  .ats-hero {
    position: relative;
    overflow: hidden;
    background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01)), var(--ats-card);
    border: 1px solid var(--ats-border);
    border-radius: var(--ats-radius);
    padding: 40px 28px 32px;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04);
    animation: ats-fadeIn 0.5s ease;
  }

  .ats-glow-orb {
    position: absolute;
    top: 30%;
    left: 50%;
    width: 320px;
    height: 320px;
    background: radial-gradient(circle, rgba(59,130,246,0.18), transparent 70%);
    filter: blur(40px);
    animation: ats-float 8s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
  }

  .ats-eyebrow {
    position: relative;
    z-index: 1;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1.6px;
    text-transform: uppercase;
    color: var(--ats-text-secondary);
    margin-bottom: 18px;
  }

  .ats-gauge-wrap {
    position: relative;
    z-index: 1;
    width: 300px;
    max-width: 100%;
    margin: 0 auto;
  }

  .ats-gauge-svg { display: block; width: 100%; height: auto; overflow: visible; }

  .ats-needle {
    position: absolute;
    left: 50%;
    bottom: 20px;
    width: 5px;
    height: 108px;
    background: linear-gradient(180deg, #ffffff 0%, #cbd5e1 55%, #94a3b8 100%);
    border-radius: 999px;
    box-shadow: 0 0 10px rgba(255,255,255,0.45), 0 2px 6px rgba(0,0,0,0.5);
    transform-origin: bottom center;
    transform: translateX(-50%) rotate(-90deg);
    transition: transform 900ms cubic-bezier(.16,1,.3,1);
    z-index: 2;
  }

  .ats-needle.is-scanning {
    transition: none;
    animation: ats-sweep 1.6s ease-in-out infinite;
    transform-origin: bottom center;
  }

  .ats-needle.is-glow {
    box-shadow: 0 0 18px rgba(59,130,246,0.75), 0 2px 6px rgba(0,0,0,0.5);
  }

  .ats-hub {
    position: absolute;
    left: 50%;
    bottom: 10px;
    width: 20px;
    height: 20px;
    transform: translateX(-50%);
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #f8fafc, #64748b 75%);
    box-shadow: 0 0 8px rgba(255,255,255,0.4), 0 2px 6px rgba(0,0,0,0.6);
    z-index: 3;
  }

  .ats-score-readout {
    position: relative;
    z-index: 1;
    margin-top: -6px;
  }

  .ats-score-number {
    font-size: 56px;
    font-weight: 800;
    letter-spacing: -1.5px;
    line-height: 1;
    color: var(--ats-text);
  }

  .ats-score-number.is-popping { animation: ats-scorePop 0.5s ease; }

  .ats-score-max {
    font-size: 15px;
    font-weight: 500;
    color: var(--ats-text-secondary);
    margin-top: 4px;
  }

  .ats-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 14px;
    padding: 7px 16px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    border: 1px solid;
    opacity: 0;
  }

  .ats-badge.is-visible { animation: ats-fadeUp 0.5s ease both; }

  .ats-badge.excellent { color: var(--ats-green); border-color: rgba(34,197,94,0.3); background: rgba(34,197,94,0.08); }
  .ats-badge.good      { color: var(--ats-yellow); border-color: rgba(234,179,8,0.3); background: rgba(234,179,8,0.08); }
  .ats-badge.average   { color: var(--ats-orange); border-color: rgba(249,115,22,0.3); background: rgba(249,115,22,0.08); }
  .ats-badge.poor      { color: var(--ats-red); border-color: rgba(239,68,68,0.3); background: rgba(239,68,68,0.08); }

  .ats-loading-text {
    position: relative;
    z-index: 1;
    margin-top: 14px;
    font-size: 13px;
    font-weight: 500;
    color: var(--ats-text-secondary);
    min-height: 18px;
  }

  .ats-loading-content {
  position: absolute;
  left: 50%;
  top: 45%;
  transform: translate(-50%, -50%);
  z-index: 4;

  text-align: center;
  width: 100%;
  pointer-events: none;
}

.ats-loading-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--ats-text);
  margin-bottom: 8px;
}

.ats-loading-message {
  font-size: 12px;
  color: var(--ats-text-secondary);
  min-height: 18px;
}

.ats-loading-dots {
  display: flex;
  justify-content: center;
  gap: 5px;
  margin-top: 10px;
}

.ats-loading-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ats-accent);

  animation: ats-pulseDot 1.2s infinite ease-in-out;
}

.ats-loading-dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.ats-loading-dots span:nth-child(3) {
  animation-delay: 0.4s;
}

  .ats-btn {
    position: relative;
    z-index: 1;
    margin-top: 26px;
    background: var(--ats-accent);
    color: #fff;
    border: none;
    border-radius: 999px;
    padding: 13px 30px;
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.2px;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    box-shadow: 0 8px 24px rgba(59,130,246,0.35);
  }

  .ats-btn:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.08); box-shadow: 0 10px 30px rgba(59,130,246,0.5); }
  .ats-btn:active:not(:disabled) { transform: translateY(0); filter: brightness(0.96); }
  .ats-btn:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(59,130,246,0.45); }
  .ats-btn:disabled { background: rgba(148,163,184,0.16); color: #64748b; cursor: not-allowed; box-shadow: none; }

  /* ---------- Sections / cards ---------- */

  .ats-section {
    margin-top: 18px;
    padding: 22px 22px;
    background: var(--ats-card);
    border: 1px solid var(--ats-border);
    border-radius: var(--ats-radius);
    text-align: left;
    opacity: 0;
    transform: translateY(20px);
  }

  .ats-section.is-visible { animation: ats-fadeUp 0.55s cubic-bezier(.16,1,.3,1) forwards; }

  .ats-section h3 {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--ats-text-secondary);
    margin-bottom: 16px;
  }

  .ats-metric-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  @media (max-width: 480px) {
    .ats-metric-grid { grid-template-columns: 1fr; }
  }

  .ats-metric-card {
    padding: 16px 16px 14px;
    background: rgba(255,255,255,0.02);
    border: 1px solid var(--ats-border);
    border-radius: 16px;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .ats-metric-card:hover {
    transform: translateY(-4px);
    border-color: rgba(59,130,246,0.4);
    box-shadow: 0 10px 28px rgba(59,130,246,0.15);
  }

  .ats-metric-top {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }

  .ats-metric-icon {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(59,130,246,0.12);
    color: var(--ats-accent);
    flex-shrink: 0;
  }

  .ats-metric-title { font-size: 13px; font-weight: 600; color: var(--ats-text); }

  .ats-metric-desc { font-size: 11.5px; color: var(--ats-text-secondary); margin-bottom: 10px; line-height: 1.4; }

  .ats-metric-bottom { display: flex; align-items: center; gap: 10px; }

  .ats-progress-track {
    flex: 1;
    height: 8px;
    border-radius: 999px;
    background: rgba(255,255,255,0.06);
    overflow: hidden;
  }

  .ats-progress-fill {
    height: 100%;
    border-radius: 999px;
    width: 0%;
    background: linear-gradient(90deg, var(--ats-accent), var(--ats-accent-2));
    transition: width 1s cubic-bezier(.16,1,.3,1);
  }

  .ats-metric-pct { font-size: 12px; font-weight: 700; color: var(--ats-text); width: 34px; text-align: right; }

  .ats-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }

  .ats-list li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 13.5px;
    line-height: 1.5;
    color: var(--ats-text-secondary);
    opacity: 0;
  }

  .ats-list li.is-visible { animation: ats-fadeUp 0.4s ease forwards; }

  .ats-list-icon { flex-shrink: 0; margin-top: 1px; }

  .ats-strength-icon { color: var(--ats-green); }
  .ats-improve-icon { color: var(--ats-orange); }

  .ats-keywords { display: flex; flex-wrap: wrap; gap: 8px; }

  .ats-keyword {
    background: rgba(255,255,255,0.03);
    color: var(--ats-text);
    border: 1px solid var(--ats-border);
    padding: 7px 14px;
    border-radius: 999px;
    font-size: 12.5px;
    font-weight: 500;
    backdrop-filter: blur(6px);
    opacity: 0;
    transform: scale(0);
  }

  .ats-keyword.is-visible { animation: ats-tagPop 0.4s ease forwards;
  opacity: 1;
    transform: none; }

  .ats-suggestion {
    margin-bottom: 18px;
  }

  .ats-suggestion:last-child { margin-bottom: 0; }

  .ats-suggestion-row {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 12px 14px;
    border-radius: 14px;
    font-size: 13.5px;
    line-height: 1.55;
    min-height: 20px;
  }

  .ats-suggestion-original {
    background: rgba(255,255,255,0.02);
    border: 1px solid var(--ats-border);
    color: var(--ats-text-secondary);
    text-decoration: line-through;
    text-decoration-color: rgba(148,163,184,0.4);
    margin-bottom: 8px;
  }

  .ats-suggestion-improved {
    background: rgba(59,130,246,0.06);
    border: 1px solid rgba(59,130,246,0.25);
    color: var(--ats-text);
  }

  .ats-suggestion-label {
    flex-shrink: 0;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--ats-text-secondary);
    margin-top: 2px;
  }

  .ats-cursor {
    display: inline-block;
    width: 2px;
    height: 13px;
    background: var(--ats-accent);
    margin-left: 2px;
    vertical-align: middle;
    animation: ats-blink 0.8s step-end infinite;
  }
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

const METRIC_ICONS = {
  formatting: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M4 9h16M9 4v16" />
    </svg>
  ),
  keywords: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 7h10M7 12h10M7 17h6" />
    </svg>
  ),
  skills: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
    </svg>
  ),
  readability: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5V5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z" />
      <path d="M8 7h8M8 11h6" />
    </svg>
  ),
  experience: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  parsing: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  ),
};

// Fixed semicircle gauge arc segments (center 150,150 radius 140)
const GAUGE_SEGMENTS = [
  { color: "var(--ats-red)", d: "M 10 150 A 140 140 0 0 1 106.74 16.86" },
  { color: "var(--ats-orange)", d: "M 106.74 16.86 A 140 140 0 0 1 193.26 16.86" },
  { color: "var(--ats-yellow)", d: "M 193.26 16.86 A 140 140 0 0 1 263.26 67.68" },
  { color: "var(--ats-green)", d: "M 263.26 67.68 A 140 140 0 0 1 290 150" },
];

export function ATSScanningAnimation({ score = 0, scanning, loadingMessage = "Analysing resume..." }) {

 const angle = -90 + (Math.max(0, Math.min(100, score)) / 100) * 180;
  return (
    <>
    <style>{css}</style>
    <div className="ats-gauge-wrap">

      <svg
        className="ats-gauge-svg"
        viewBox="0 0 300 170"
      >
        {GAUGE_SEGMENTS.map((seg, i) => (
          <path
            key={i}
            d={seg.d}
            stroke={seg.color}
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
            style={{
              filter: `drop-shadow(0 0 6px ${seg.color})`
            }}
          />
        ))}
      </svg>

      {scanning && (
        <div className="ats-loading-content">

          <div className="ats-loading-title">
            Analyzing Resume
          </div>

          <div className="ats-loading-message">
            {loadingMessage}
          </div>

          <div className="ats-loading-dots">
            <span />
            <span />
            <span />
          </div>

        </div>
      )}

      <div
      className={`ats-needle${scanning ? " is-scanning" : ""}`}
      style={scanning ? undefined : { transform: `translateX(-50%) rotate(${angle}deg)` } }
    />

      <div className="ats-hub" />

    </div>
    </>
  );
}

const scoreToAngle = (score) => -90 + 1.8 * Math.max(0, Math.min(100, score));

function getBadge(score) {
  if (score >= 80) return { label: "Excellent Match", cls: "excellent" };
  if (score >= 60) return { label: "Good Match", cls: "good" };
  if (score >= 40) return { label: "Average Match", cls: "average" };
  return { label: "Needs Improvement", cls: "poor" };
}

function ATSPanel({ resume, externalResult = null, mode = "builder", externalScanning = false }) {
  const [status, setStatus] = useState("idle"); // idle | loading | revealing | done
  const [ats, setAts] = useState(externalResult);
  const [displayScore, setDisplayScore] = useState(0);
  const [needleAngle, setNeedleAngle] = useState(scoreToAngle(0));
  const [needleGlow, setNeedleGlow] = useState(false);
  const [scorePopping, setScorePopping] = useState(false);
  const [badgeVisible, setBadgeVisible] = useState(false);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [visibleSections, setVisibleSections] = useState(0);
  const [visibleListItems, setVisibleListItems] = useState({ strengths: 0, weaknesses: 0, keywords: 0 });
  const [typedSuggestions, setTypedSuggestions] = useState([]);


  const loadingIntervalRef = useRef(null);
  const timersRef = useRef([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    if (loadingIntervalRef.current) {
      clearInterval(loadingIntervalRef.current);
      loadingIntervalRef.current = null;
    }
  }, []);

  useEffect(() => () => clearAllTimers(), [clearAllTimers]);

  useEffect(() => {
    if (!externalResult) return;

    setLoadingMsgIndex(0);

    loadingIntervalRef.current = setInterval(() => {
      setLoadingMsgIndex((prev)=>
        (prev+1) % LOADING_MESSAGES.length
      );
    },700);

    return () => {
      if(loadingIntervalRef.current){
        clearInterval(loadingIntervalRef.current);
        loadingIntervalRef.current = null;
      }
    }
  },[externalScanning]);

  const animateCounter = useCallback((target) => {
    const duration = 1200;
    const start = performance.now();
    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(t);
      setDisplayScore(Math.round(eased * target));
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplayScore(target);
        setScorePopping(true);
        const t1 = setTimeout(() => setScorePopping(false), 500);
        const t2 = setTimeout(() => setBadgeVisible(true), 250);
        timersRef.current.push(t1, t2);
      }
    };
    requestAnimationFrame(step);
  }, []);

  const animateNeedleWithOvershoot = useCallback((target) => {
    const targetAngle = scoreToAngle(target);
    const overshootAngle = Math.min(90, targetAngle + 6);
    const settleAngle = targetAngle - 2;

    setNeedleAngle(targetAngle > -90 ? overshootAngle : targetAngle);
    const t1 = setTimeout(() => setNeedleAngle(settleAngle), 500);
    const t2 = setTimeout(() => {
      setNeedleAngle(targetAngle);
      setNeedleGlow(true);
    }, 780);
    timersRef.current.push(t1, t2);
  }, []);

  const revealSections = useCallback((data) => {
    const sectionCount = 5; // metrics, strengths, weaknesses, missing keywords, suggestions
    for (let i = 0; i < sectionCount; i++) {
      const t = setTimeout(() => setVisibleSections(i + 1), i * 100 + 100);
      timersRef.current.push(t);
    }

    const strengthsLen = data.strengths?.length || 0;
    const weaknessesLen = data.weaknesses?.length || 0;
    const keywordsLen = data.missingKeywords?.length || 0;

    for (let i = 0; i < strengthsLen; i++) {
      const t = setTimeout(() => {
        setVisibleListItems((prev) => ({ ...prev, strengths: i + 1 }));
      }, 250 + i * 90);
      timersRef.current.push(t);
    }
    for (let i = 0; i < weaknessesLen; i++) {
      const t = setTimeout(() => {
        setVisibleListItems((prev) => ({ ...prev, weaknesses: i + 1 }));
      }, 350 + i * 90);
      timersRef.current.push(t);
    }
    for (let i = 0; i < keywordsLen; i++) {
      const t = setTimeout(() => {
        setVisibleListItems((prev) => ({ ...prev, keywords: i + 1 }));
      }, 450 + i * 80);
      timersRef.current.push(t);
    }

    // typing animation for suggestions, run sequentially
    const suggestions = data.suggestions || [];
    const initial = suggestions.map(() => ({ originalTyped: "", improvedTyped: "", phase: "pending" }));
    setTypedSuggestions(initial);

    const startDelay = 550 + strengthsLen * 90 + weaknessesLen * 90;
    const t = setTimeout(() => typeSuggestionsSequentially(suggestions), startDelay);
    timersRef.current.push(t);
  }, []);

  const typeSuggestionsSequentially = useCallback((suggestions) => {
    let index = 0;

    const typeText = (text, onChar, onDone) => {
      let i = 0;
      const tick = () => {
        if (i <= text.length) {
          onChar(text.slice(0, i));
          i++;
          const t = setTimeout(tick, 18);
          timersRef.current.push(t);
        } else {
          onDone();
        }
      };
      tick();
    };

    const next = () => {
      if (index >= suggestions.length) return;
      const current = index;
      const { original, improved } = suggestions[current];

      setTypedSuggestions((prev) => {
        const copy = [...prev];
        copy[current] = { ...copy[current], phase: "typing-original" };
        return copy;
      });

      typeText(
        original || "",
        (partial) => {
          setTypedSuggestions((prev) => {
            const copy = [...prev];
            copy[current] = { ...copy[current], originalTyped: partial };
            return copy;
          });
        },
        () => {
          const t = setTimeout(() => {
            setTypedSuggestions((prev) => {
              const copy = [...prev];
              copy[current] = { ...copy[current], phase: "typing-improved" };
              return copy;
            });
            typeText(
              improved || "",
              (partial) => {
                setTypedSuggestions((prev) => {
                  const copy = [...prev];
                  copy[current] = { ...copy[current], improvedTyped: partial };
                  return copy;
                });
              },
              () => {
                setTypedSuggestions((prev) => {
                  const copy = [...prev];
                  copy[current] = { ...copy[current], phase: "done" };
                  return copy;
                });
                index++;
                const t2 = setTimeout(next, 250);
                timersRef.current.push(t2);
              }
            );
          }, 300);
          timersRef.current.push(t);
        }
      );
    };

    next();
  }, []);

    
  useEffect(() => {
    if (!externalResult) return;

    clearAllTimers();

    setAts(externalResult);
    setStatus("done");
    setDisplayScore(0);
    setBadgeVisible(false);
    setNeedleGlow(false);
    setVisibleSections(0);
    setVisibleListItems({
      strengths: 0,
      weaknesses: 0,
      keywords: 0,
    });
    setTypedSuggestions([]);

    animateNeedleWithOvershoot(externalResult.score || 0);
    animateCounter(externalResult.score || 0);
    revealSections(externalResult);
  }, [
    externalResult,
    clearAllTimers,
    animateNeedleWithOvershoot,
    animateCounter,
    revealSections,
  ]);

  const checkATS = async () => {
    clearAllTimers();
    setStatus("loading");
    setAts(null);
    setDisplayScore(0);
    setBadgeVisible(false);
    setNeedleGlow(false);
    setVisibleSections(0);
    setVisibleListItems({ strengths: 0, weaknesses: 0, keywords: 0 });
    setTypedSuggestions([]);
    setLoadingMsgIndex(0);

    loadingIntervalRef.current = setInterval(() => {
      setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 700);

    try {
      const res = await API.post("/ai/ats", {resume});
      const data = res.data;

      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
        loadingIntervalRef.current = null;
      }

      setAts(data);
      setStatus("done");

      animateNeedleWithOvershoot(data.score || 0);
      animateCounter(data.score || 0);
      revealSections(data);
    } catch (error) {
      console.log(error);
      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
        loadingIntervalRef.current = null;
      }
      setStatus("idle");
    }
  };

  const isLoading = status === "loading" || externalScanning;
  const badge = ats ? getBadge(ats.score || 0) : null;

  const metrics = ats
    ? [
        { key: "formatting", title: "Formatting", desc: "Layout, structure & ATS-safe sections", value: ats.formatting || 0 },
        { key: "keywords", title: "Keyword Match", desc: "Relevant role & industry keywords found", value: ats.keywords || 0 },
        { key: "skills", title: "Skills Match", desc: "Alignment with required skill set", value: ats.skillsMatch ?? ats.keywords ?? 0 },
        { key: "readability", title: "Readability", desc: "Clarity and scannability of content", value: ats.readability || 0 },
        { key: "experience", title: "Experience", desc: "Depth and relevance of work history", value: ats.experience || 0 },
        { key: "parsing", title: "ATS Parsing", desc: "How cleanly parsers read this resume", value: ats.atsParsing ?? ats.formatting ?? 0 },
      ]
    : [];

  

  return (
    <>
      <style>{css}</style>
      <div className="ats-root">
        <div className="ats-hero">
          <div className="ats-glow-orb" />
          <p className="ats-eyebrow">AI Resume Analysis</p>
            <ATSScanningAnimation
            score = {displayScore}
            scanning = {isLoading}
            loadingMessage = {LOADING_MESSAGES[loadingMsgIndex]}
            />
         
          <div className="ats-score-readout">
            <div className={`ats-score-number${scorePopping ? " is-popping" : ""}`}>
              {isLoading ? "--" : displayScore}
            </div>
            <div className="ats-score-max">out of 100</div>

            {badge && (
              <div className={`ats-badge ${badge.cls}${badgeVisible ? " is-visible" : ""}`}>
                {badge.label}
              </div>
            )}
          </div>

          {isLoading && <p className="ats-loading-text">{LOADING_MESSAGES[loadingMsgIndex]}</p>}
            {mode === "builder" && (
              <button className="ats-btn" onClick={checkATS} disabled={isLoading}>
                {isLoading ? "Analyzing..." : "Analyze Resume"}
              </button>
            )}
        </div>

        {ats && (
          <>
            <div className={`ats-section${visibleSections >= 1 ? " is-visible" : ""}`}>
              <h3>Metrics</h3>
              <div className="ats-metric-grid">
                {metrics.map((m) => (
                  <div className="ats-metric-card" key={m.key}>
                    <div className="ats-metric-top">
                      <div className="ats-metric-icon">{METRIC_ICONS[m.key]}</div>
                      <div className="ats-metric-title">{m.title}</div>
                    </div>
                    <div className="ats-metric-desc">{m.desc}</div>
                    <div className="ats-metric-bottom">
                      <div className="ats-progress-track">
                        <div
                          className="ats-progress-fill"
                          style={{ width: visibleSections >= 1 ? `${m.value}%` : "0%" }}
                        />
                      </div>
                      <div className="ats-metric-pct">{m.value}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`ats-section${visibleSections >= 2 ? " is-visible" : ""}`}>
              <h3>Strengths</h3>
              <ul className="ats-list">
                {ats.strengths?.map((item, i) => (
                  <li key={i} className={visibleListItems.strengths > i ? "is-visible" : ""}>
                    <span className="ats-list-icon ats-strength-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`ats-section${visibleSections >= 2 ? " is-visible" : ""}`}>
              <h3>Improvements</h3>
              <ul className="ats-list">
                {ats.weaknesses?.map((item, i) => (
                  <li key={i} className={visibleListItems.weaknesses > i ? "is-visible" : ""}>
                    <span className="ats-list-icon ats-improve-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a1 1 0 0 0 .86 1.5h18.64a1 1 0 0 0 .86-1.5L13.71 3.86a1 1 0 0 0-1.72 0z" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`ats-section${visibleSections >= 3 ? " is-visible" : ""}`}>
              <h3>Missing Keywords</h3>
              <div className="ats-keywords">
                {ats.missingKeywords?.map((kw, i) => (
                  <span className={`ats-keyword${visibleListItems.keywords > i ? " is-visible" : ""}`} key={i}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className={`ats-section${visibleSections >= 4 ? " is-visible" : ""}`}>
              <h3>AI Suggestions</h3>
              {typedSuggestions.map((s, i) => (
                <div className="ats-suggestion" key={i}>
                  <div className="ats-suggestion-row ats-suggestion-original">
                    <span className="ats-suggestion-label">Before</span>
                    <span>
                      {s.originalTyped}
                      {s.phase === "typing-original" && <span className="ats-cursor" />}
                    </span>
                  </div>
                  {(s.phase === "typing-improved" || s.phase === "done") && (
                    <div className="ats-suggestion-row ats-suggestion-improved">
                      <span className="ats-suggestion-label">After</span>
                      <span>
                        {s.improvedTyped}
                        {s.phase === "typing-improved" && <span className="ats-cursor" />}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default ATSPanel;