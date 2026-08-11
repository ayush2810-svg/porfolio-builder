import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api"; 

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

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

/* ── Section block ── */
.as-block {
  background: var(--glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-md);
  border-radius: 16px;
  padding: 22px 22px;
  margin-bottom: 12px;
  font-family: 'Outfit', sans-serif;
  color: var(--white);
}

.as-block-title {
  font-family: 'Syne', sans-serif;
  font-size: 13px; font-weight: 700;
  color: var(--white); letter-spacing: 0.01em;
  margin-bottom: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; gap: 8px;
}
.as-block-title svg { opacity: 0.6; }

/* ── Row layout ── */
.as-row {
  display: flex; align-items: center;
  justify-content: space-between; gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
}
.as-row:last-child { border-bottom: none; padding-bottom: 0; }
.as-row:first-of-type { padding-top: 0; }

.as-row-label {
  font-size: 13.5px; font-weight: 400; color: var(--white);
}
.as-row-sub {
  font-size: 11.5px; color: var(--txt-2); font-weight: 300; margin-top: 2px;
}

/* ── Buttons ── */
.as-btn {
  height: 34px; padding: 0 16px;
  border-radius: 9px; border: none;
  font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600;
  letter-spacing: 0.06em; text-transform: uppercase;
  cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
  transition: transform 0.11s, box-shadow 0.14s, filter 0.14s, background 0.14s;
  white-space: nowrap; flex-shrink: 0;
}
.as-btn-ghost {
  background: var(--glass-hi); color: var(--white);
  border: 1px solid var(--border-md);
}
.as-btn-ghost:hover { background: rgba(255,255,255,0.12); box-shadow: 0 4px 14px -4px rgba(0,0,0,0.4); }
.as-btn-danger {
  background: rgba(241,90,82,0.12); color: var(--red);
  border: 1px solid rgba(241,90,82,0.25);
}
.as-btn-danger:hover { background: rgba(241,90,82,0.2); }
.as-btn:active { transform: translateY(1px); }

/* ── Toggle switch ── */
.as-toggle {
  position: relative; display: inline-block;
  width: 40px; height: 22px; flex-shrink: 0;
}
.as-toggle input { opacity: 0; width: 0; height: 0; }
.as-slider {
  position: absolute; inset: 0; cursor: pointer;
  background: var(--border-md); border-radius: 22px;
  transition: background 0.2s;
}
.as-slider::before {
  content: '';
  position: absolute; width: 16px; height: 16px;
  left: 3px; top: 3px; border-radius: 50%;
  background: #fff;
  transition: transform 0.2s;
  box-shadow: 0 1px 4px rgba(0,0,0,0.4);
}
.as-toggle input:checked + .as-slider { background: linear-gradient(135deg, var(--purple), var(--pink)); }
.as-toggle input:checked + .as-slider::before { transform: translateX(18px); }

/* ── Select ── */
.as-select {
  height: 34px; padding: 0 30px 0 12px;
  border: 1px solid var(--border-md); border-radius: 9px;
  background-color: rgba(255,255,255,0.06);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23ffffff' opacity='.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 10px center;
  font-family: 'Outfit', sans-serif; font-size: 13px; color: var(--white);
  outline: none; cursor: pointer; appearance: none;
  transition: border-color 0.15s, box-shadow 0.15s, background-color 0.15s;
  flex-shrink: 0;
}
.as-select:focus { border-color: rgba(236,72,153,0.55); box-shadow: 0 0 0 3px rgba(236,72,153,0.14); background-color: rgba(255,255,255,0.08); }
.as-select option { background: var(--bg); color: var(--white); }

/* ── Soon badge ── */
.as-soon {
  font-size: 9px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
  padding: 2px 7px; border-radius: 4px;
  background: var(--glass-hi); color: var(--txt-2);
  flex-shrink: 0;
}

/* Danger block */
.as-block-danger {
  border-color: rgba(241,90,82,0.25);
  background: rgba(241,90,82,0.04);
}
.as-block-danger .as-block-title { color: var(--red); border-bottom-color: rgba(241,90,82,0.2); }

/* Mobile */
@media (max-width: 480px) {
  .as-row { flex-direction: column; align-items: flex-start; gap: 10px; }
}
`;

const IconLock     = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const IconSettings = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
const IconAlert    = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01"/></svg>;

export default function AccountSet() {
  const [notifications, setNotifications] = useState(true);
  const [portfolioUpdates, setPortfolioUpdates] = useState(false);
  const [theme, setTheme] = useState("light");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDeleteAccount = async () => {
  const confirmDelete = window.confirm(
    "Are you sure? This action cannot be undone."
  );

  if (!confirmDelete) return;

  try {
    await API.delete("/auth/delete"); 

    localStorage.removeItem("token");
    navigate("/register");
  } catch (error) {
    console.error(error);
    alert("Failed to delete account.");
  }
};
  return (
    <>
      <style>{css}</style>

      {/* ── Security ── */}
      <div className="as-block">
        <div className="as-block-title"><IconLock/> Security</div>

        <div className="as-row">
          <div>
            <div className="as-row-label">Password</div>
            <div className="as-row-sub">Last changed 3 months ago</div>
          </div>
          <button
            className="as-btn as-btn-ghost"
            onClick={() => alert("Change password — hook up your logic here")}
          >
            Change Password
          </button>
        </div>

        <div className="as-row">
          <div>
            <div className="as-row-label">Two-Factor Authentication</div>
            <div className="as-row-sub">Add an extra layer of security</div>
          </div>
          <span className="as-soon">Coming Soon</span>
        </div>
      </div>

      {/* ── Preferences ── */}
      <div className="as-block">
        <div className="as-block-title"><IconSettings/> Preferences</div>

        <div className="as-row">
          <div>
            <div className="as-row-label">Theme</div>
            <div className="as-row-sub">Choose your interface colour scheme</div>
          </div>
          <select
            className="as-select"
            value={theme}
            onChange={e => setTheme(e.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>

        <div className="as-row">
          <div>
            <div className="as-row-label">Email Notifications</div>
            <div className="as-row-sub">Receive updates about your account</div>
          </div>
          <label className="as-toggle">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(n => !n)}
            />
            <span className="as-slider"/>
          </label>
        </div>

        <div className="as-row">
          <div>
            <div className="as-row-label">Portfolio View Alerts</div>
            <div className="as-row-sub">Get notified when someone views your portfolio</div>
          </div>
          <label className="as-toggle">
            <input
              type="checkbox"
              checked={portfolioUpdates}
              onChange={() => setPortfolioUpdates(n => !n)}
            />
            <span className="as-slider"/>
          </label>
        </div>
      </div>

      {/* ── Danger zone ── */}
      <div className="as-block as-block-danger">
        <div className="as-block-title"><IconAlert/> Danger Zone</div>

        <div className="as-row">
          <div>
            <div className="as-row-label">Delete Account</div>
            <div className="as-row-sub">Permanently remove your account and all data. This cannot be undone.</div>
          </div>
          <button
            className="as-btn as-btn-danger"
            onClick={() => {
              handleDeleteAccount();
            }}
          >
            Delete Account
          </button>
        </div>
      </div>
      <button
            className="as-btn as-btn-danger"
            onClick={() => {
              if (window.confirm("logout to your account ? ")) {
                handleLogout();
              }
            }}
          >
            Logout Account
          </button>
    </>
  );
}