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
  @keyframes lineGrow {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }

  html, body, #root { height: 100%; overflow: hidden; }

  :root {
    --bg:        #000000;
    --purple:    #8b5cf6;
    --pink:      #00fff2;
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
    --orange:    #f0974b;
    --yellow:    #e0c25c;
    --green:     #34d399;
  }
    

  .rp-root {
    height: 100dvh;
    background: var(--bg);
    font-family: 'Outfit', sans-serif;
    display: grid;
    grid-template-columns: 1fr 1fr;
    position: relative;
    overflow: hidden;
    color: var(--white);
  }

  .rp-shapes { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .rp-shape {
    position: absolute;
    border-radius: 50%;
    filter: blur(85px);
    animation: drift var(--d,20s) ease-in-out infinite;
    animation-delay: var(--dl,0s);
  }
  .rp-shape-l {
    width: 480px; height: 480px; top: -150px; left: -160px;
    background: linear-gradient(135deg, var(--pink) 100%);
    opacity: 0.4; --d: 24s;
  }
  .rp-shape-r {
    width: 420px; height: 420px; bottom: -130px; right: -130px;
    background: linear-gradient(135deg, var(--blue), var(--cyan) 100%);
    opacity: 0.36; --d: 27s; --dl: -9s;
  }
  .rp-grain {
    position: absolute; inset: 0; z-index: 0; pointer-events: none;
    background-image: radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 26px 26px;
  }

  /* LEFT */
  .rp-left {
    position: relative; z-index: 2;
    padding: 36px 48px;
    display: flex; flex-direction: column; justify-content: space-between;
    border-right: 1px solid var(--border);
    animation: fadeIn 0.5s ease both;
    overflow: hidden;
  }

  .rp-logo { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
  .rp-logo-mark {
    width: 28px; height: 28px; border-radius: 8px;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    display: flex; align-items: center; justify-content: center;
  }
  .rp-logo-name {
    font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700;
    letter-spacing: 0.04em;
  }

  .rp-body { flex: 1; display: flex; flex-direction: column; justify-content: center; min-height: 0; position: relative; }

  .rp-deco { position: absolute; border-radius: 50%; pointer-events: none; }
  .rp-deco-1 {
    width: 12px; height: 12px; top: 2%; right: 8%;
    background: var(--cyan);
    box-shadow: 0 0 20px 4px rgba(6,182,212,0.5);
    animation: floatSlow 6.5s ease-in-out infinite;
  }
  .rp-deco-2 {
    width: 28px; height: 28px; bottom: 6%; right: 16%;
    border: 1.5px solid rgba(236,72,153,0.45); background: transparent;
    animation: floatSlow 8s ease-in-out infinite; animation-delay: -3s;
  }

  .rp-tag {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 0.13em; text-transform: uppercase;
    color: var(--txt-2); margin-bottom: 16px;
    animation: fadeUp 0.45s 0.1s ease both;
  }
  .rp-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    flex-shrink: 0;
    animation: pulse 2.5s ease-in-out infinite;
  }

  .rp-h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(30px, 3.4vw, 48px);
    font-weight: 800; line-height: 0.98;
    letter-spacing: -0.03em;
    margin-bottom: 16px;
    animation: fadeUp 0.45s 0.17s ease both;
  }
  .rp-h1 .grad {
    background: linear-gradient(120deg, var(--purple), var(--pink) 55%, var(--blue));
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }

  .rp-rule {
    width: 100%; height: 1px; background: var(--border-md);
    margin-bottom: 14px; transform-origin: left;
    animation: lineGrow 0.7s 0.28s ease both;
  }

  .rp-p {
    font-size: 13px; color: var(--txt-2);
    line-height: 1.72; max-width: 290px;
    font-weight: 300; margin-bottom: 22px;
    animation: fadeUp 0.45s 0.24s ease both;
  }

  .rp-steps { display: flex; flex-direction: column; gap: 12px; animation: fadeUp 0.45s 0.32s ease both; flex-shrink: 0; }
  .rp-step { display: flex; align-items: flex-start; gap: 12px; }
  .rp-step-num {
    font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700;
    letter-spacing: 0.06em; color: var(--white);
    background: rgba(255,255,255,0.07);
    border: 1px solid var(--border-md);
    width: 22px; height: 22px; border-radius: 7px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; margin-top: 1px;
  }
  .rp-step-text { font-size: 13px; color: var(--txt-2); line-height: 1.5; font-weight: 300; }
  .rp-step-text strong { color: var(--white); font-weight: 500; display: block; font-size: 13px; }

  .rp-copy { font-size: 11px; color: var(--txt-3); font-weight: 300; flex-shrink: 0; animation: fadeIn 0.5s 0.4s ease both; }

  /* RIGHT */
  .rp-right { position: relative; z-index: 2; display: flex; align-items: center; justify-content: center; padding: 36px 48px; overflow-y: auto; }

  .rp-card {
    width: 100%; max-width: 400px;
    background: rgba(255,255,255,0.05);
    border: 1px solid var(--border-md);
    backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    border-radius: 24px;
    padding: 30px 30px 32px;
    box-shadow: 0 30px 70px -20px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06);
    animation: fadeIn 0.5s 0.12s ease both;
  }

  .rp-eyebrow {
    font-size: 10.5px; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--txt-2); font-weight: 500;
    margin-bottom: 9px;
    display: flex; align-items: center; gap: 8px;
  }
  .rp-eyebrow i { width: 18px; height: 1px; background: var(--border-md); display: inline-block; }

  .rp-title {
    font-family: 'Syne', sans-serif; font-size: 25px; font-weight: 700;
    letter-spacing: -0.02em; margin-bottom: 4px;
    animation: fadeUp 0.4s 0.22s ease both;
  }
  .rp-sub { font-size: 13px; color: var(--txt-2); font-weight: 300; margin-bottom: 22px; animation: fadeUp 0.4s 0.28s ease both; }

  .rp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

  .rp-field { margin-bottom: 14px; }
  .rp-field.anim-1 { animation: fadeUp 0.4s 0.30s ease both; }
  .rp-field.anim-2 { animation: fadeUp 0.4s 0.36s ease both; }
  .rp-field.anim-3 { animation: fadeUp 0.4s 0.42s ease both; }
  .rp-field.anim-4 { animation: fadeUp 0.4s 0.48s ease both; }
  .rp-field.anim-5 { animation: fadeUp 0.4s 0.54s ease both; }

  .rp-label {
    display: flex; justify-content: space-between; align-items: center;
    font-size: 10.5px; font-weight: 500;
    letter-spacing: 0.07em; text-transform: uppercase;
    color: var(--white); margin-bottom: 7px;
  }
  .rp-label-hint {
    color: var(--txt-2); font-size: 10px;
    letter-spacing: 0; text-transform: none; font-weight: 400;
  }

  .rp-iw { position: relative; }
  .rp-iw svg {
    position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
    opacity: 0.4; pointer-events: none; transition: opacity 0.2s, color 0.2s;
    color: var(--txt-2);
  }
  .rp-iw:focus-within svg { opacity: 0.9; color: var(--pink); }

  .rp-input {
    width: 100%; height: 44px;
    padding: 0 13px 0 38px;
    border: 1px solid var(--border-md);
    border-radius: 11px;
    background: rgba(255,255,255,0.04);
    font-family: 'Outfit', sans-serif;
    font-size: 14px; font-weight: 400; color: var(--white);
    outline: none; transition: border-color 0.16s, box-shadow 0.16s, background 0.16s;
  }
  .rp-input::placeholder { color: rgba(255,255,255,0.25); }
  .rp-input:focus {
    border-color: rgba(236,72,153,0.55);
    box-shadow: 0 0 0 3px rgba(236,72,153,0.14);
    background: rgba(255,255,255,0.06);
  }
  .rp-input.no-icon { padding-left: 13px; }

  .rp-strength { margin-top: 6px; display: flex; gap: 3px; }
  .rp-seg { flex: 1; height: 2px; border-radius: 2px; background: var(--border-md); transition: background 0.25s; }
  .rp-seg.s1 { background: var(--red); }
  .rp-seg.s2 { background: var(--orange); }
  .rp-seg.s3 { background: var(--yellow); }
  .rp-seg.s4 { background: var(--green); }

  .rp-btn {
    width: 100%; height: 48px; margin-top: 4px;
    border: none; border-radius: 11px;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    color: #fff;
    font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600;
    letter-spacing: 0.07em; text-transform: uppercase; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 10px;
    transition: transform 0.15s, box-shadow 0.2s, filter 0.2s;
    animation: fadeUp 0.4s 0.58s ease both;
  }
  .rp-btn:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 10px 26px -6px rgba(236,72,153,0.5);
    filter: brightness(1.06);
  }
  .rp-btn:active:not(:disabled) { transform: translateY(0); }
  .rp-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .rp-ring {
    width: 20px; height: 20px; border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,0.3);
    display: flex; align-items: center; justify-content: center;
  }
  .rp-spinner {
    width: 17px; height: 17px;
    border: 2px solid rgba(255,255,255,0.28); border-top-color: #fff;
    border-radius: 50%; animation: spin 0.65s linear infinite;
  }

  .rp-sep { display: flex; align-items: center; gap: 10px; margin: 16px 0; animation: fadeUp 0.4s 0.62s ease both; }
  .rp-sep-l { flex: 1; height: 1px; background: var(--border); }
  .rp-sep-t { font-size: 10.5px; letter-spacing: 0.09em; text-transform: uppercase; color: var(--txt-2); white-space: nowrap; }

  .rp-footer { text-align: center; font-size: 13px; color: var(--txt-2); animation: fadeUp 0.4s 0.66s ease both; }
  .rp-footer a {
    color: var(--white); text-decoration: none; font-weight: 600;
    border-bottom: 1px solid var(--border-md); padding-bottom: 1px;
    transition: border-color 0.15s;
  }
  .rp-footer a:hover { border-color: var(--pink); }

  @media (max-width: 768px) {
    html, body, #root { overflow: auto; }
    .rp-root { height: auto; min-height: 100dvh; grid-template-columns: 1fr; }
    .rp-left { border-right: none; border-bottom: 1px solid var(--border); padding: 28px 20px 24px; }
    .rp-right { padding: 28px 20px 44px; overflow-y: visible; }
    .rp-h1 { font-size: 34px; }
    .rp-card { max-width: 100%; }
    .rp-title { font-size: 22px; }
    .rp-deco { display: none; }
  }
  @media (max-width: 400px) {
    .rp-left { padding: 22px 16px 20px; }
    .rp-right { padding: 22px 16px 36px; }
    .rp-h1 { font-size: 28px; }
    .rp-grid { grid-template-columns: 1fr; }
    .rp-card { padding: 24px 18px 26px; }
  }
`;

function getStrength(pw) {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9!@#$%^&*]/.test(pw)) s++;
  return s;
}

const strengthMeta = [
  null,
  { label: "Too weak", color: "#f15a52" },
  { label: "Getting there", color: "#f0974b" },
  { label: "Almost solid", color: "#e0c25c" },
  { label: "Strong", color: "#34d399" },
];

export default function Register() {
  const [form, setForm] = useState({
    name: "", username: "", email: "", password: "", confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const pwStrength = getStrength(form.password);
  const meta = pwStrength > 0 ? strengthMeta[pwStrength] : null;
  const passwordsMatch = form.confirmPassword.length > 0 && form.password === form.confirmPassword;
  const passwordsMismatch = form.confirmPassword.length > 0 && form.password !== form.confirmPassword;

  const handleRegister = async () => {
    setLoading(true);
    try {
      const res = await API.post("auth/register", form);
      alert(res.data.message || "Registration successful");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const up = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const IconUser = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  );
  const IconAt = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>
    </svg>
  );
  const IconLock = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  );
  const IconHash = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/>
      <line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>
    </svg>
  );

  return (
    <>
      <style>{css}</style>
      <div className="rp-root">

        <div className="rp-shapes" aria-hidden="true">
          <div className="rp-shape rp-shape-l" />
          <div className="rp-shape rp-shape-r" />
        </div>
        <div className="rp-grain" aria-hidden="true" />

        {/* LEFT */}
        <div className="rp-left">
          <div className="rp-logo">
            <div className="rp-logo-mark">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="1" width="5" height="5" fill="white"/>
                <rect x="8" y="1" width="5" height="5" fill="white" opacity="0.5"/>
                <rect x="1" y="8" width="5" height="5" fill="white" opacity="0.5"/>
                <rect x="8" y="8" width="5" height="5" fill="white"/>
              </svg>
            </div>
            <span className="rp-logo-name">DevFolio</span>
          </div>

          <div className="rp-body">
            <span className="rp-deco rp-deco-1" />
            <span className="rp-deco rp-deco-2" />

            <div className="rp-tag">
              <span className="rp-dot" />
              Create Account
            </div>

            <h1 className="rp-h1">
              Build your<br />
              <span className="grad">portfolio today.</span>
            </h1>

            <div className="rp-rule" />

            <p className="rp-p">
              Join 12,000+ creators who showcase their best work and land opportunities through DevFolio.
            </p>

            <div className="rp-steps">
              {[
                { n: "01", title: "Fill in your details", desc: "Name, username & email" },
                { n: "02", title: "Set a secure password", desc: "Keep your account safe" },
                { n: "03", title: "Start building", desc: "Your portfolio goes live instantly" },
              ].map((s) => (
                <div key={s.n} className="rp-step">
                  <div className="rp-step-num">{s.n}</div>
                  <div className="rp-step-text">
                    <strong>{s.title}</strong>
                    {s.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rp-copy">© 2025 DevFolio. All rights reserved.</div>
        </div>

        {/* RIGHT */}
        <div className="rp-right">
          <div className="rp-card">
            <div className="rp-eyebrow"><i />Create account</div>
            <div className="rp-title">Get started free</div>
            <div className="rp-sub">No credit card required.</div>

            <div className="rp-grid">
              <div className="rp-field anim-1">
                <label className="rp-label" htmlFor="name">Full Name</label>
                <div className="rp-iw">
                  <IconUser />
                  <input id="name" className="rp-input" type="text" placeholder="Jane Smith"
                    value={form.name} onChange={up("name")} autoComplete="name" />
                </div>
              </div>
              <div className="rp-field anim-2">
                <label className="rp-label" htmlFor="username">Username</label>
                <div className="rp-iw">
                  <IconHash />
                  <input id="username" className="rp-input" type="text" placeholder="jane_dev"
                    value={form.username} onChange={up("username")} autoComplete="username" />
                </div>
              </div>
            </div>

            <div className="rp-field anim-3">
              <label className="rp-label" htmlFor="email">Email</label>
              <div className="rp-iw">
                <IconAt />
                <input id="email" className="rp-input" type="email" placeholder="jane@example.com"
                  value={form.email} onChange={up("email")} autoComplete="email" />
              </div>
            </div>

            <div className="rp-field anim-4">
              <label className="rp-label" htmlFor="password">
                Password
                {meta && (
                  <span className="rp-label-hint" style={{ color: meta.color }}>{meta.label}</span>
                )}
              </label>
              <div className="rp-iw">
                <IconLock />
                <input id="password" className="rp-input" type="password" placeholder="Min. 8 characters"
                  value={form.password} onChange={up("password")} autoComplete="new-password" />
              </div>
              {form.password.length > 0 && (
                <div className="rp-strength">
                  {[1,2,3,4].map((i) => (
                    <div
                      key={i}
                      className={`rp-seg${i <= pwStrength ? " s" + pwStrength : ""}`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="rp-field anim-5">
              <label className="rp-label" htmlFor="confirm">
                Confirm Password
                {passwordsMatch && (
                  <span className="rp-label-hint" style={{ color: "var(--green)" }}>✓ Matches</span>
                )}
                {passwordsMismatch && (
                  <span className="rp-label-hint" style={{ color: "var(--red)" }}>✗ No match</span>
                )}
              </label>
              <div className="rp-iw">
                <IconLock />
                <input id="confirm" className="rp-input" type="password" placeholder="Repeat password"
                  value={form.confirmPassword} onChange={up("confirmPassword")} autoComplete="new-password" />
              </div>
            </div>

            <button className="rp-btn" onClick={handleRegister} disabled={loading}>
              {loading ? <div className="rp-spinner" /> : (
                <>
                  Create Account
                  <div className="rp-ring">
                    <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 5h6M5 2l3 3-3 3"/>
                    </svg>
                  </div>
                </>
              )}
            </button>

            <div className="rp-sep">
              <div className="rp-sep-l" />
              <div className="rp-sep-t">Already have an account?</div>
              <div className="rp-sep-l" />
            </div>

            <div className="rp-footer">
              <Link to="/login">Sign in instead →</Link>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}