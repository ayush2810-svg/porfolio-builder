const css = `
  .tp-section-title {
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--white);
    margin-bottom: 14px;
  }

  .tp-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .tp-card {
    background: var(--glass);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--border-md);
    border-radius: 14px;
    overflow: hidden;
    cursor: pointer;
    text-align: left;
    transition: transform 0.16s, box-shadow 0.16s, border-color 0.16s, background 0.16s;
  }
  .tp-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 32px -10px rgba(0,0,0,0.5);
    border-color: rgba(236,72,153,0.35);
    background: var(--glass-hi);
  }
  .tp-card.active {
    border-color: rgba(236,72,153,0.55);
    background: var(--glass-hi);
  }

  /* mini mock preview */
  .tp-thumb {
    height: 96px;
    background: #fff;
    position: relative;
    overflow: hidden;
    padding: 10px 11px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .tp-thumb-strip {
    height: 3px;
    border-radius: 2px;
    width: 100%;
  }
  .tp-thumb-name {
    height: 8px;
    width: 55%;
    border-radius: 2px;
    background: #1a1a1a;
    margin-top: 4px;
  }
  .tp-thumb-sub {
    height: 5px;
    width: 75%;
    border-radius: 2px;
    background: #c9c9c9;
  }
  .tp-thumb-lines {
    margin-top: 6px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .tp-thumb-line {
    height: 4px;
    border-radius: 2px;
    background: #e2e2e2;
  }
  .tp-thumb-line.w90 { width: 90%; }
  .tp-thumb-line.w65 { width: 65%; }
  .tp-thumb-line.w80 { width: 80%; }

  .tp-card-body {
    padding: 11px 13px 13px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .tp-card-label {
    font-family: 'Outfit', sans-serif;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--white);
  }
  .tp-card-badge {
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--cyan);
    flex-shrink: 0;
  }
`;

const TEMPLATES = [
  {
    id: "template1",
    label: "Template 1",
    strip: "linear-gradient(90deg,#3b82f6,#06b6d4)",
  },
  // {
  //   id: "template2",
  //   label: "Template 2",
  //   strip: "linear-gradient(90deg,#8b5cf6,#ec4899)",
  // },
];

function TemplatePanel({ resume, setResume, setActiveTab }) {

  const selectTemplate = (templateId) => {
    setResume({
      ...resume,
      template: templateId
    });

    setActiveTab("content");
  };

  return (
    <>
      <style>{css}</style>
      <div>

        <div className="tp-section-title">Templates</div>

        <div className="tp-grid">
          {TEMPLATES.map((t) => {
            const isActive = resume.template === t.id;
            return (
              <button
                key={t.id}
                className={`tp-card ${isActive ? "active" : ""}`}
                onClick={() => selectTemplate(t.id)}
              >
                <div className="tp-thumb">
                  <div className="tp-thumb-strip" style={{ background: t.strip }} />
                  <div className="tp-thumb-name" />
                  <div className="tp-thumb-sub" />
                  <div className="tp-thumb-lines">
                    <div className="tp-thumb-line w90" />
                    <div className="tp-thumb-line w65" />
                    <div className="tp-thumb-line w80" />
                  </div>
                </div>
                <div className="tp-card-body">
                  <span className="tp-card-label">{t.label}</span>
                  {isActive && <span className="tp-card-badge">Active</span>}
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </>
  );
}

export default TemplatePanel;