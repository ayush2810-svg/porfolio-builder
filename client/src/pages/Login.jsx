import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.22; }
  }
  @keyframes drift {
    0%,100%  { transform: translate(0,0) scale(1) rotate(0deg); }
    33%      { transform: translate(40px,-30px) scale(1.08) rotate(8deg); }
    66%      { transform: translate(-30px,24px) scale(0.95) rotate(-6deg); }
  }
  @keyframes floatSlow {
    0%,100% { transform: translateY(0) rotate(0deg); }
    50%      { transform: translateY(-14px) rotate(6deg); }
  }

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
  }

  .lp-root {
    height: 100dvh;
    background: var(--bg);
    font-family: 'Outfit', sans-serif;
    display: grid;
    grid-template-columns: 1fr 1fr;
    position: relative;
    overflow: hidden;
    color: var(--white);
  }

  .lp-shapes { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .lp-shape {
    position: absolute;
    border-radius: 50%;
    filter: blur(85px);
    animation: drift var(--d,20s) ease-in-out infinite;
    animation-delay: var(--dl,0s);
  }
  .lp-shape-l {
    width: 520px; height: 520px; top: -160px; left: -180px;
    background: linear-gradient(135deg, var(--purple) 0%, var(--pink) 100%);
    opacity: 0.42; --d: 23s;
  }
  .lp-shape-r {
    width: 460px; height: 460px; bottom: -160px; right: -160px;
    background: linear-gradient(135deg, var(--blue) 0%, var(--cyan) 100%);
    opacity: 0.38; --d: 26s; --dl: -8s;
  }
  .lp-grain {
    position: absolute; inset: 0; z-index: 0; pointer-events: none;
    background-image: radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 26px 26px;
  }

  /* LEFT */
  .lp-left {
    position: relative; z-index: 2;
    padding: 40px 52px;
    display: flex; flex-direction: column; justify-content: space-between;
    border-right: 1px solid var(--border);
    animation: fadeIn 0.5s ease both;
    overflow: hidden;
  }

  .lp-logo { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
  .lp-logo-mark {
    width: 28px; height: 28px; border-radius: 8px;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    display: flex; align-items: center; justify-content: center;
  }
  .lp-logo-name {
    font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
    letter-spacing: 0.04em;
  }

  .lp-body { flex: 1; display: flex; flex-direction: column; justify-content: center; min-height: 0; position: relative; }

  .lp-deco { position: absolute; border-radius: 50%; pointer-events: none; }
  .lp-deco-1 {
    width: 12px; height: 12px; top: 4%; right: 6%;
    background: var(--pink);
    box-shadow: 0 0 20px 4px rgba(236,72,153,0.5);
    animation: floatSlow 6.5s ease-in-out infinite;
  }
  .lp-deco-2 {
    width: 30px; height: 30px; bottom: 10%; right: 14%;
    border: 1.5px solid rgba(6,182,212,0.45); background: transparent;
    animation: floatSlow 8.5s ease-in-out infinite; animation-delay: -3s;
  }

  .lp-tag {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 0.13em; text-transform: uppercase;
    color: var(--txt-2); margin-bottom: 18px;
    animation: fadeUp 0.45s 0.1s ease both;
  }
  .lp-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    flex-shrink: 0;
    animation: pulse 2.5s ease-in-out infinite;
  }

  .lp-h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(34px, 3.8vw, 54px);
    font-weight: 800; line-height: 0.98;
    letter-spacing: -0.03em;
    margin-bottom: 18px;
    animation: fadeUp 0.45s 0.17s ease both;
  }
  .lp-h1 .grad {
    background: linear-gradient(120deg, var(--purple), var(--pink) 55%, var(--blue));
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }

  .lp-rule { width: 100%; height: 1px; background: var(--border-md); margin-bottom: 16px; animation: fadeIn 0.6s 0.27s ease both; }

  .lp-p {
    font-size: 13.5px; color: var(--txt-2);
    line-height: 1.72; max-width: 300px;
    font-weight: 300; margin-bottom: 24px;
    animation: fadeUp 0.45s 0.24s ease both;
  }

  .lp-stats {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 1px; background: var(--border-md);
    border: 1px solid var(--border-md); border-radius: 14px;
    overflow: hidden; flex-shrink: 0;
    animation: fadeUp 0.45s 0.32s ease both;
  }
  .lp-stat { background: rgba(16, 13, 46, 0.5); padding: 13px 17px; backdrop-filter: blur(6px); }
  .lp-num {
    font-family: 'Syne', sans-serif; font-size: 21px; font-weight: 700;
    letter-spacing: -0.02em; line-height: 1; margin-bottom: 3px;
    background: linear-gradient(120deg, var(--purple), var(--cyan));
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .lp-lbl { font-size: 11px; color: var(--txt-2); }

  .lp-copy { font-size: 11px; color: var(--txt-3); font-weight: 300; flex-shrink: 0; animation: fadeIn 0.5s 0.4s ease both; }

  /* RIGHT */
  .lp-right { position: relative; z-index: 2; display: flex; align-items: center; justify-content: center; padding: 40px 52px; overflow: hidden; }

  .lp-card {
    width: 100%; max-width: 380px;
    background: rgba(255,255,255,0.05);
    border: 1px solid var(--border-md);
    backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    border-radius: 24px;
    padding: 32px 32px 34px;
    box-shadow: 0 30px 70px -20px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06);
    animation: fadeIn 0.5s 0.12s ease both;
  }

  .lp-eyebrow {
    font-size: 10.5px; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--txt-2); font-weight: 500;
    margin-bottom: 9px;
    display: flex; align-items: center; gap: 8px;
  }
  .lp-eyebrow i { width: 18px; height: 1px; background: var(--border-md); display: inline-block; }

  .lp-title {
    font-family: 'Syne', sans-serif; font-size: 27px; font-weight: 700;
    letter-spacing: -0.02em; margin-bottom: 5px;
    animation: fadeUp 0.4s 0.22s ease both;
  }
  .lp-sub { font-size: 13px; color: var(--txt-2); font-weight: 300; margin-bottom: 26px; animation: fadeUp 0.4s 0.28s ease both; }

  .lp-field { margin-bottom: 15px; }
  .lp-field:nth-of-type(1){ animation: fadeUp 0.4s 0.32s ease both; }
  .lp-field:nth-of-type(2){ animation: fadeUp 0.4s 0.38s ease both; }

  .lp-label {
    display: flex; justify-content: space-between; align-items: center;
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 0.07em; text-transform: uppercase;
    color: var(--white); margin-bottom: 7px;
  }
  .lp-label a {
    color: var(--txt-2); text-decoration: none; font-weight: 400;
    letter-spacing: 0; text-transform: none; font-size: 12px;
    transition: color 0.15s;
  }
  .lp-label a:hover { color: var(--white); }

  .lp-iw { position: relative; }
  .lp-iw svg {
    position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
    opacity: 0.4; pointer-events: none; transition: opacity 0.2s, color 0.2s;
    color: var(--txt-2);
  }
  .lp-iw:focus-within svg { opacity: 0.9; color: var(--pink); }

  .lp-input {
    width: 100%; height: 46px;
    padding: 0 13px 0 38px;
    border: 1px solid var(--border-md);
    border-radius: 11px;
    background: rgba(255,255,255,0.04);
    font-family: 'Outfit', sans-serif;
    font-size: 14px; font-weight: 400; color: var(--white);
    outline: none; transition: border-color 0.16s, box-shadow 0.16s, background 0.16s;
  }
  .lp-input::placeholder { color: rgba(255,255,255,0.25); }
  .lp-input:focus {
    border-color: rgba(236,72,153,0.55);
    box-shadow: 0 0 0 3px rgba(236,72,153,0.14);
    background: rgba(255,255,255,0.06);
  }

  .lp-btn {
    width: 100%; height: 48px; margin-top: 6px;
    border: none; border-radius: 11px;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    color: #fff;
    font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600;
    letter-spacing: 0.07em; text-transform: uppercase; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 10px;
    transition: transform 0.15s, box-shadow 0.2s, filter 0.2s;
    animation: fadeUp 0.4s 0.44s ease both;
  }
  .lp-btn:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 10px 26px -6px rgba(236,72,153,0.5);
    filter: brightness(1.06);
  }
  .lp-btn:active:not(:disabled) { transform: translateY(0); }
  .lp-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .lp-ring {
    width: 20px; height: 20px; border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,0.3);
    display: flex; align-items: center; justify-content: center;
  }
  .lp-spinner {
    width: 17px; height: 17px;
    border: 2px solid rgba(255,255,255,0.28); border-top-color: #fff;
    border-radius: 50%; animation: spin 0.65s linear infinite;
  }

  .lp-sep { display: flex; align-items: center; gap: 10px; margin: 18px 0; animation: fadeUp 0.4s 0.48s ease both; }
  .lp-sep-l { flex: 1; height: 1px; background: var(--border); }
  .lp-sep-t { font-size: 10.5px; letter-spacing: 0.09em; text-transform: uppercase; color: var(--txt-2); white-space: nowrap; }

  .lp-footer { text-align: center; font-size: 13.5px; color: var(--txt-2); animation: fadeUp 0.4s 0.52s ease both; }
  .lp-footer a {
    color: var(--white); text-decoration: none; font-weight: 600;
    border-bottom: 1px solid var(--border-md); padding-bottom: 1px;
    transition: border-color 0.15s;
  }
  .lp-footer a:hover { border-color: var(--pink); }

  @media (max-width: 768px) {
    html, body, #root { overflow: auto; }
    .lp-root { height: auto; min-height: 100dvh; grid-template-columns: 1fr; }
    .lp-left { border-right: none; border-bottom: 1px solid var(--border); padding: 32px 22px 28px; }
    .lp-right { padding: 32px 22px 44px; }
    .lp-h1 { font-size: 38px; }
    .lp-card { max-width: 100%; }
    .lp-title { font-size: 24px; }
    .lp-deco { display: none; }
  }
  @media (max-width: 400px) {
    .lp-left { padding: 24px 16px 22px; }
    .lp-right { padding: 24px 16px 36px; }
    .lp-h1 { font-size: 32px; }
    .lp-card { padding: 26px 20px 28px; }
  }
`;

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await API.post("/auth/login", form);
      if (res.data.token) {
        localStorage.setItem("portfolioToken", res.data.token);
        localStorage.setItem("portfolioUser", JSON.stringify(res.data.User));
        navigate("/dashboard");
      } else {
        alert(res.data.message || "Login failed");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === "Enter") handleLogin(); };

  return (
    <>
      <style>{css}</style>
      <div className="lp-root">

        <div className="lp-shapes" aria-hidden="true">
          <div className="lp-shape lp-shape-l" />
          <div className="lp-shape lp-shape-r" />
        </div>
        <div className="lp-grain" aria-hidden="true" />

        {/* LEFT */}
        <div className="lp-left">
          <div className="lp-logo">
            <div className="lp-logo-mark">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="1" width="5" height="5" fill="white"/>
                <rect x="8" y="1" width="5" height="5" fill="white" opacity="0.5"/>
                <rect x="1" y="8" width="5" height="5" fill="white" opacity="0.5"/>
                <rect x="8" y="8" width="5" height="5" fill="white"/>
              </svg>
            </div>
            <span className="lp-logo-name">DevFolio</span>
          </div>

          <div className="lp-body">
            <span className="lp-deco lp-deco-1" />
            <span className="lp-deco lp-deco-2" />

            <div className="lp-tag">
              <span className="lp-dot" />
              Portfolio Builder
            </div>
            <h1 className="lp-h1">
              Your work,<br />
              <span className="grad">shown right.</span>
            </h1>
            <div className="lp-rule" />
            <p className="lp-p">
              Create a stunning portfolio in minutes — no design skills needed. Share it and get noticed.
            </p>
            <div className="lp-stats">
              {[
                { num: "10K+", lbl: "Active users" },
                { num: "98%", lbl: "Satisfaction" },
                { num: "50K+", lbl: "Portfolios created" },
                { num: "Free", lbl: "To get started" },
              ].map((s, i) => (
                <div key={i} className="lp-stat">
                  <div className="lp-num">{s.num}</div>
                  <div className="lp-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lp-copy">© 2025 DevFolio. All rights reserved.</div>
        </div>

        {/* RIGHT */}
        <div className="lp-right">
          <div className="lp-card">
            <div className="lp-eyebrow"><i />Sign in</div>
            <div className="lp-title">Welcome back</div>
            <div className="lp-sub">Enter your credentials to continue.</div>

            <div className="lp-field">
              <label className="lp-label" htmlFor="un">Username</label>
              <div className="lp-iw">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <input id="un" className="lp-input" type="text" placeholder="your_username"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  onKeyDown={handleKey} autoComplete="username" />
              </div>
            </div>

            <div className="lp-field">
              <label className="lp-label" htmlFor="pw">
                Password <a href="#">Forgot?</a>
              </label>
              <div className="lp-iw">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input id="pw" className="lp-input" type="password" placeholder="••••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  onKeyDown={handleKey} autoComplete="current-password" />
              </div>
            </div>

            <button className="lp-btn" onClick={handleLogin} disabled={loading}>
              {loading ? <div className="lp-spinner" /> : (
                <>
                  Sign In
                  <div className="lp-ring">
                    <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 5h6M5 2l3 3-3 3"/>
                    </svg>
                  </div>
                </>
              )}
            </button>

            <div className="lp-sep">
              <div className="lp-sep-l" /><div className="lp-sep-t">New here?</div><div className="lp-sep-l" />
            </div>
            <div className="lp-footer">
              <Link to="/register">Create a free account →</Link>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}