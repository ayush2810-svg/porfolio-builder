import Template1 from "./templates/Template1";
import Template2 from "./templates/Template2";
import { sampleResume } from "../../data/SampleResume";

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
    border-radius: 1px;
    padding: 2px;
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
  width: 100%;
  height: 180px;

  position: relative;
  overflow: hidden;

  background: #e5e7eb;
  border-bottom: 1px solid var(--border);
}

.tp-template-scale {
  position: absolute;

  top: 8px;
  left: 50%;

  width: 794px;

  transform: translateX(-50%) scale(0.24);
  transform-origin: top center;

  pointer-events: none;
}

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
    component: Template1,
  },
  {
    id: "template2",
    label: "Template 2",
    strip: "linear-gradient(90deg,#8b5cf6,#ec4899)",
    component: Template2,
  },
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
            const TemplateComponent = t.component; // Add more templates as needed
            return (
              <button
                key={t.id}
                className={`tp-card ${isActive ? "active" : ""}`}
                onClick={() => selectTemplate(t.id)}
              >
                <div className="tp-thumb">
                  <div className="tp-template-scale" >
                    <TemplateComponent resume={sampleResume} isPreview={true} />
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