function DesignPanel({ resume, setResume }) {

  const update = (key, value) => setResume({ ...resume, [key]: value });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Syne:wght@600;700&display=swap');

        .dp-panel {
          font-family: 'Outfit', sans-serif;
          background: linear-gradient(160deg, #1a133000 0%, #120c2400 100%);
          border: 1px solid rgba(255, 255, 255, 0);
          border-radius: 0px;
          padding: 12px;
          color: #e9e6f5;
        }
        .dp-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 20px;
          color: #fff;
          letter-spacing: -0.3px;
          margin-bottom: 24px;
        }
        .dp-field { margin-bottom: 24px; }
        .dp-label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: #b388ff;
          margin-bottom: 10px;
        }
        .dp-row { display: flex; align-items: center; gap: 12px; }
        .dp-value {
          font-size: 13px;
          color: #c6c0de;
          opacity: 0.8;
          font-weight: 500;
          min-width: 32px;
          text-align: right;
        }

        /* color swatch input */
        .dp-color {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.15);
          background: transparent;
          cursor: pointer;
          padding: 0;
          overflow: hidden;
        }
        .dp-color::-webkit-color-swatch-wrapper { padding: 4px; }
        .dp-color::-webkit-color-swatch { border-radius: 8px; border: none; }

        /* select */
        .dp-select {
          width: 100%;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #e9e6f5;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 12px;
          padding: 11px 14px;
          appearance: none;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }
        .dp-select:hover, .dp-select:focus {
          border-color: rgba(179,136,255,0.5);
          background: rgba(179,136,255,0.06);
          outline: none;
        }
        .dp-select option { background: #1a1330; color: #e9e6f5; }

        /* range slider */
        .dp-range {
          flex: 1;
          -webkit-appearance: none;
          appearance: none;
          height: 4px;
          border-radius: 999px;
          background: rgba(255,255,255,0.12);
          outline: none;
        }
        .dp-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #b388ff, #ff8fd6);
          box-shadow: 0 0 10px rgba(179,136,255,0.6);
          cursor: pointer;
          border: none;
        }
        .dp-range::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #b388ff, #ff8fd6);
          box-shadow: 0 0 10px rgba(179,136,255,0.6);
          cursor: pointer;
          border: none;
        }
      `}</style>

      <div className="dp-panel">
        <h2 className="dp-title">Design Settings</h2>

        {/* Primary Color */}
        <div className="dp-field">
          <label className="dp-label">Primary Color</label>
          <input
            type="color"
            className="dp-color"
            value={resume.primaryColor || "#2563eb"}
            onChange={(e) => update("primaryColor", e.target.value)}
          />
        </div>

        {/* Secondary Color */}
        <div className="dp-field">
          <label className="dp-label">Secondary Color</label>
          <input
            type="color"
            className="dp-color"
            value={resume.secondaryColor || "#f3f4f6"}
            onChange={(e) => update("secondaryColor", e.target.value)}
          />
        </div>

        {/* Font Family */}
        <div className="dp-field">
          <label className="dp-label">Font Family</label>
          <select
            className="dp-select"
            value={resume.fontFamily || "Arial"}
            onChange={(e) => update("fontFamily", e.target.value)}
          >
            <option value="Arial">Arial</option>
            <option value="Poppins">Poppins</option>
            <option value="Inter">Inter</option>
            <option value="Roboto">Roboto</option>
            <option value="Georgia">Georgia</option>
          </select>
        </div>

        {/* Font Size */}
        <div className="dp-field">
          <label className="dp-label">Font Size</label>
          <select
            className="dp-select"
            value={resume.fontSize || "16"}
            onChange={(e) => update("fontSize", e.target.value)}
          >
            <option value="14">14px</option>
            <option value="16">16px</option>
            <option value="18">18px</option>
            <option value="20">20px</option>
          </select>
        </div>

        {/* Line Height */}
        <div className="dp-field">
          <label className="dp-label">Line Height</label>
          <div className="dp-row">
            <input
              type="range"
              className="dp-range"
              min="1"
              max="3"
              step="0.1"
              value={resume.lineHeight || "1.6"}
              onChange={(e) => update("lineHeight", e.target.value)}
            />
            <span className="dp-value">{resume.lineHeight || "1.6"}</span>
          </div>
        </div>

        {/* Section Spacing */}
        <div className="dp-field">
          <label className="dp-label">Section Spacing</label>
          <div className="dp-row">
            <input
              type="range"
              className="dp-range"
              min="10"
              max="60"
              value={resume.sectionSpacing || "25"}
              onChange={(e) => update("sectionSpacing", e.target.value)}
            />
            <span className="dp-value">{resume.sectionSpacing || "25"}px</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default DesignPanel;