import React, { useState } from "react";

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
  --pink:      #f6f6f6;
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

.sub-root {
  min-height: 100%;
  background: var(--bg);
  font-family: 'Outfit', sans-serif;
  position: relative;
  overflow-x: hidden;
  padding: 32px 32px 64px;
  color: var(--white);
}

/* Blobs */
.sub-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
.sub-blob  { position:absolute;border-radius:50%;filter:blur(90px);opacity:0.36;animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
.b1 { width:560px;height:560px;top:-170px;left:-90px;  background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);--d:24s; }
.b2 { width:420px;height:420px;bottom:-120px;right:6%;  background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);--d:21s;--dl:-6s; }
.b3 { width:320px;height:320px;top:32%;right:-60px;    background:radial-gradient(circle,var(--purple) 0%,transparent 70%);opacity:0.16;--d:27s;--dl:-9s; }

.sub-inner {
  position: relative; z-index: 2;
  max-width: 860px; margin: 0 auto;
}

/* ── Header ── */
.sub-header { margin-bottom: 10px; animation: fadeUp 0.45s ease both; }
.sub-tag {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 10.5px; font-weight: 500;
  letter-spacing: 0.13em; text-transform: uppercase;
  color: var(--txt-2); margin-bottom: 10px;
}
.sub-dot  { width:6px;height:6px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--pink));animation:pulse 2.5s ease-in-out infinite; }
.sub-dash { width:22px;height:1px;background:var(--pink); }
.sub-h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(26px, 3vw, 38px); font-weight: 800;
  line-height: 0.96; letter-spacing: -0.03em; color: var(--white);
  margin-bottom: 8px;
}
.sub-h1 .hollow {
  background: linear-gradient(120deg, var(--purple), var(--pink) 55%, var(--blue));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.sub-sub { font-size: 13.5px; color: var(--txt-2); font-weight: 300; }
.sub-rule {
  width: 100%; height: 1px; background: var(--border-md);
  margin: 20px 0; transform-origin: left;
  animation: lineGrow 0.6s 0.2s ease both;
}

/* ── Current plan banner ── */
.sub-current {
  background: var(--glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-md);
  border-radius: 16px;
  padding: 18px 22px;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  margin-bottom: 24px;
  animation: fadeUp 0.45s 0.06s ease both;
}
.sub-current-left { display: flex; align-items: center; gap: 12px; }
.sub-current-icon {
  width: 38px; height: 38px; border-radius: 11px;
  background: rgba(255,255,255,0.06);
  border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; flex-shrink: 0;
}
.sub-current-label {
  font-size: 10.5px; font-weight: 600; letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--txt-2); margin-bottom: 3px;
}
.sub-current-plan {
  font-family: 'Syne', sans-serif;
  font-size: 15px; font-weight: 700; color: var(--white);
}
.sub-active-badge {
  font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
  padding: 3px 10px; border-radius: 7px;
  background: rgba(52,211,153,0.14); color: var(--green);
  flex-shrink: 0;
}

/* ── Billing toggle ── */
.sub-toggle-wrap {
  display: flex; align-items: center; justify-content: center;
  gap: 14px; margin-bottom: 24px;
  animation: fadeUp 0.45s 0.1s ease both;
}
.sub-toggle-label {
  font-size: 13px; font-weight: 500; color: var(--txt-2);
  transition: color 0.15s;
}
.sub-toggle-label.active { color: var(--white); font-weight: 600; }
.sub-toggle-pill {
  position: relative; width: 48px; height: 26px; cursor: pointer;
}
.sub-toggle-pill input { opacity:0;width:0;height:0; }
.sub-toggle-track {
  position: absolute; inset: 0; border-radius: 26px;
  background: rgba(255,255,255,0.12); cursor: pointer; transition: background 0.2s;
}
.sub-toggle-thumb {
  position: absolute; top: 3px; left: 3px;
  width: 20px; height: 20px; border-radius: 50%;
  background: #fff; transition: transform 0.2s;
  box-shadow: 0 1px 4px rgba(0,0,0,0.4);
  pointer-events: none;
}
.sub-toggle-pill input:checked ~ .sub-toggle-track { background: linear-gradient(135deg, var(--purple), var(--pink)); }
.sub-toggle-pill input:checked ~ .sub-toggle-thumb { transform: translateX(22px); }
.sub-save-badge {
  font-size: 9.5px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
  padding: 2px 8px; border-radius: 6px;
  background: rgba(52,211,153,0.16); color: var(--green);
}

/* ── Plan grid ── */
.sub-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 14px;
  margin-bottom: 0;
}

/* ── Plan card ── */
.sub-card {
  border-radius: 18px;
  border: 1.5px solid var(--border-md);
  overflow: hidden;
  display: flex; flex-direction: column;
  transition: transform 0.18s, box-shadow 0.18s;
  animation: fadeUp 0.45s ease both;
  position: relative;
}
.sub-card:hover { transform: translateY(-3px); box-shadow: 0 18px 40px -12px rgba(0,0,0,0.55); }
.sub-card-free { background: var(--glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
.sub-card-pro  { background: linear-gradient(160deg, rgba(139,92,246,0.22), rgba(236,72,153,0.16)); border-color: rgba(236,72,153,0.32); }

/* Pro shimmer top bar */
.sub-card-pro::before {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg,var(--purple),var(--pink),var(--cyan),var(--purple));
  background-size: 200% 100%; animation: shimmer 3s linear infinite;
}

.sub-card-head { padding: 22px 22px 18px; }

.sub-plan-badge {
  font-size: 9.5px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
  padding: 2px 9px; border-radius: 5px; display: inline-block; margin-bottom: 10px;
}
.badge-free { background: var(--glass-hi); color: var(--txt-2); }
.badge-pro  { background: rgba(236,72,153,0.18); color: #f9a8d4; }

.sub-plan-name {
  font-family: 'Syne', sans-serif;
  font-size: 22px; font-weight: 800; letter-spacing: -0.02em;
  margin-bottom: 6px; line-height: 1;
}
.sub-plan-name.light { color: var(--white); }
.sub-plan-name.dark  { color: #fff; }

.sub-plan-price {
  font-family: 'Syne', sans-serif;
  font-size: 32px; font-weight: 800;
  letter-spacing: -0.03em; line-height: 1;
  margin-bottom: 4px;
}
.sub-plan-price.light { color: var(--white); }
.sub-plan-price.dark  { color: #fff; }
.sub-plan-price sup  { font-size: 16px; font-weight: 600; vertical-align: super; }
.sub-plan-price span { font-size: 14px; font-weight: 400; }

.sub-plan-desc { font-size: 12.5px; font-weight: 300; margin-top: 6px; }
.sub-plan-desc.light { color: var(--txt-2); }
.sub-plan-desc.dark  { color: rgba(255,255,255,0.55); }

/* Divider */
.sub-card-div { height: 1px; margin: 0 22px; }
.sub-card-div.light { background: var(--border); }
.sub-card-div.dark  { background: rgba(255,255,255,0.12); }

/* Features */
.sub-features { padding: 18px 22px; flex: 1; display: flex; flex-direction: column; gap: 9px; }
.sub-feature  { display: flex; align-items: flex-start; gap: 10px; }
.sub-feature-check {
  width: 18px; height: 18px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; margin-top: 1px;
}
.sub-feature-check.light { background: var(--glass-hi); }
.sub-feature-check.dark  { background: rgba(255,255,255,0.14); }
.sub-feature-text { font-size: 13px; font-weight: 300; line-height: 1.4; }
.sub-feature-text.light { color: var(--white); }
.sub-feature-text.dark  { color: rgba(255,255,255,0.85); }
.sub-feature-soon {
  font-size: 9px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
  padding: 1px 6px; border-radius: 4px; margin-left: 6px;
  background: rgba(255,255,255,0.14); color: rgba(255,255,255,0.55);
  vertical-align: middle;
}

/* CTA */
.sub-card-foot { padding: 18px 22px 22px; }
.sub-cta {
  width: 100%; height: 46px;
  border: none; border-radius: 12px;
  font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600;
  letter-spacing: 0.06em; text-transform: uppercase;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 10px;
  transition: transform 0.12s, box-shadow 0.15s, filter 0.15s, background 0.15s;
}
.sub-cta-outline {
  background: var(--glass); color: var(--white);
  border: 1.5px solid var(--border-md);
}
.sub-cta-outline:hover { background: var(--glass-hi); transform: translateY(-1px); }
.sub-cta-light {
  background: linear-gradient(135deg, var(--purple), var(--pink)); color: #fff;
}
.sub-cta-light:hover { transform: translateY(-1px); box-shadow: 0 10px 26px -6px rgba(236,72,153,0.5); filter: brightness(1.06); }
.sub-cta:active { transform: translateY(0) !important; box-shadow: none !important; }

.sub-cta-ring {
  width: 20px; height: 20px; border-radius: 50%;
  border: 1.5px solid rgba(255,255,255,0.28);
  display: flex; align-items: center; justify-content: center;
}
.sub-cta-ring.inv { border-color: rgba(255,255,255,0.4); }

/* FAQ / note */
.sub-note {
  margin-top: 20px;
  background: rgba(255,255,255,0.04);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--border-md);
  border-radius: 14px;
  padding: 16px 20px;
  display: flex; align-items: flex-start; gap: 12px;
  animation: fadeUp 0.45s 0.22s ease both;
}
.sub-note-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
.sub-note-text { font-size: 13px; color: var(--txt-2); font-weight: 300; line-height: 1.65; }
.sub-note-text strong { color: var(--white); font-weight: 500; }

/* Mobile */
@media (max-width: 640px) {
  .sub-root  { padding: 22px 16px 48px; }
  .sub-grid  { grid-template-columns: 1fr; }
  .sub-current { flex-direction: column; align-items: flex-start; }
  .b3 { display: none; }
}
`;

const CheckIcon = ({ dark }) => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none"
    stroke={dark ? "rgba(255,255,255,0.8)" : "var(--ink)"}
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5"/>
  </svg>
);

const ArrowRight = ({ inv }) => (
  <div className={`sub-cta-ring${inv ? " inv" : ""}`}>
    <svg width="9" height="9" viewBox="0 0 10 10" fill="none"
      stroke={inv ? "white" : "var(--ink)"}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 5h6M5 2l3 3-3 3"/>
    </svg>
  </div>
);

const FREE_FEATURES = [
  { text: "2 portfolio templates" },
  { text: "Up to 3 portfolios" },
  { text: "Basic customisation" },
  { text: "Public portfolio link" },
];

const PRO_FEATURES = [
  { text: "Unlimited templates" },
  { text: "Unlimited portfolios" },
  { text: "Premium template collection" },
  { text: "AI Résumé Builder",        soon: true },
  { text: "AI Résumé Autofill",       soon: true },
  { text: "AI Portfolio Assistant",   soon: true },
  { text: "Priority support" },
  { text: "Portfolio analytics" },
  { text: "Custom domain" },
];

export default function Subscription() {
  const [yearly, setYearly] = useState(true);
  const currentPlan = "free"; // swap to "pro" once backend confirms

  const monthlyPrice = yearly ? 8 : 12;

  return (
    <>
      <style>{css}</style>
      <div className="sub-root">

        {/* Blobs */}
        <div className="sub-blobs" aria-hidden="true">
          <div className="sub-blob b1"/><div className="sub-blob b2"/><div className="sub-blob b3"/>
        </div>

        <div className="sub-inner">

          {/* Header */}
          <div className="sub-header">
            <div className="sub-tag">
              <span className="sub-dot"/><span className="sub-dash"/>
              Subscription
            </div>
            <h1 className="sub-h1">Choose your <span className="hollow">plan.</span></h1>
            <p className="sub-sub">Upgrade anytime — cancel anytime, no lock-in.</p>
          </div>

          <div className="sub-rule"/>

          {/* Current plan banner */}
          <div className="sub-current">
            <div className="sub-current-left">
              <div className="sub-current-icon">
                {currentPlan === "pro" ? "✦" : "🔲"}
              </div>
              <div>
                <div className="sub-current-label">Current Plan</div>
                <div className="sub-current-plan">
                  {currentPlan === "pro" ? "Pro Plan" : "Free Plan"}
                </div>
              </div>
            </div>
            <span className="sub-active-badge">● Active</span>
          </div>

          {/* Billing toggle */}
          <div className="sub-toggle-wrap">
            <span className={`sub-toggle-label${!yearly ? " active" : ""}`}>Monthly</span>
            <label className="sub-toggle-pill">
              <input type="checkbox" checked={yearly} onChange={() => setYearly(y => !y)}/>
              <div className="sub-toggle-track"/>
              <div className="sub-toggle-thumb"/>
            </label>
            <span className={`sub-toggle-label${yearly ? " active" : ""}`}>Yearly</span>
            {yearly && <span className="sub-save-badge">Save 33%</span>}
          </div>

          {/* Plan cards */}
          <div className="sub-grid">

            {/* Free */}
            <div className="sub-card sub-card-free" style={{animationDelay:"0.1s"}}>
              <div className="sub-card-head">
                <span className="sub-plan-badge badge-free">Free</span>
                <div className="sub-plan-name light">Free Plan</div>
                <div className="sub-plan-price light"><sup>$</sup>0<span>/forever</span></div>
                <div className="sub-plan-desc light">Everything you need to get started.</div>
              </div>
              <div className="sub-card-div light"/>
              <div className="sub-features">
                {FREE_FEATURES.map((f, i) => (
                  <div key={i} className="sub-feature">
                    <div className="sub-feature-check light"><CheckIcon/></div>
                    <div className="sub-feature-text light">{f.text}</div>
                  </div>
                ))}
              </div>
              <div className="sub-card-foot">
                <button className="sub-cta sub-cta-outline" disabled>
                  {currentPlan === "free" ? "Current Plan" : "Downgrade"}
                </button>
              </div>
            </div>

            {/* Pro */}
            <div className="sub-card sub-card-pro" style={{animationDelay:"0.16s"}}>
              <div className="sub-card-head">
                <span className="sub-plan-badge badge-pro">Pro</span>
                <div className="sub-plan-name dark">Pro Plan</div>
                <div className="sub-plan-price dark">
                  <sup>$</sup>{monthlyPrice}
                  <span>/month</span>
                </div>
                <div className="sub-plan-desc dark">
                  {yearly
                    ? `Billed as $${monthlyPrice * 12}/year · best value`
                    : "Billed monthly · cancel anytime"}
                </div>
              </div>
              <div className="sub-card-div dark"/>
              <div className="sub-features">
                {PRO_FEATURES.map((f, i) => (
                  <div key={i} className="sub-feature">
                    <div className="sub-feature-check dark"><CheckIcon dark/></div>
                    <div className="sub-feature-text dark">
                      {f.text}
                      {f.soon && <span className="sub-feature-soon">Soon</span>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="sub-card-foot">
                <button
                  className="sub-cta sub-cta-light"
                  onClick={() => alert("Upgrade — hook up your payment logic here")}
                >
                  {currentPlan === "pro" ? "Manage Plan" : "Upgrade to Pro"}
                  <ArrowRight inv/>
                </button>
              </div>
            </div>

          </div>

          {/* Note */}
          <div className="sub-note">
            <div className="sub-note-icon">💳</div>
            <div className="sub-note-text">
              <strong>Secure payment.</strong> We never store your card details.
              Payments are processed securely — you can cancel your subscription at any time from this page with no questions asked.
            </div>
          </div>

        </div>
      </div>
    </>
  );
}