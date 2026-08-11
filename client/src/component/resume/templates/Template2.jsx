import { useLayoutEffect, useMemo, useRef } from "react";
import "../templateStyles/Template2.css";
import { sampleResume } from "../../../data/SampleResume";


/* =========================================================
   TemplateSidebar — dark-sidebar, single-page resume template.
   Follows the same conventions as TemplatePro (icons, mergeData,
   sampleResume default, customization props) but instead of JS
   multi-page pagination, it uses a JS-measured SCALE-TO-FIT so
   the whole resume always renders on exactly one A4 page.
   ========================================================= */

/* ---------------- Inline icons (no external deps) ---------------- */
const IconMail = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="M3.5 6.5 12 13l8.5-6.5" />
  </svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4.5 4h3.6l1.6 4.4-2 1.6a13.5 13.5 0 0 0 6.3 6.3l1.6-2 4.4 1.6v3.6c0 1-.9 1.7-1.8 1.5A18 18 0 0 1 3 5.8C2.8 4.9 3.5 4 4.5 4Z" />
  </svg>
);
const IconPin = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.4" />
  </svg>
);
const IconLink = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9.5 14.5 14.5 9.5" />
    <path d="M11 6.5 12.6 5A4 4 0 1 1 18 10.4L16.5 12" />
    <path d="M13 17.5 11.4 19A4 4 0 1 1 6 13.6L7.5 12" />
  </svg>
);
const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
    <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3.5 9.75h3v10.75h-3V9.75Zm6.4 0h2.87v1.47h.04c.4-.75 1.38-1.55 2.84-1.55 3.04 0 3.6 2 3.6 4.6v6.23h-3v-5.52c0-1.32-.02-3-1.83-3-1.84 0-2.12 1.44-2.12 2.9v5.62h-3V9.75Z" />
  </svg>
);
const IconGithub = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
    <path d="M12 2.2c-5.5 0-10 4.5-10 10a10 10 0 0 0 6.84 9.5c.5.1.68-.22.68-.48v-1.87c-2.78.6-3.37-1.2-3.37-1.2-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.1 2.9.84.09-.65.35-1.1.63-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.28.1-2.67 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.9-1.3 2.75-1.02 2.75-1.02.55 1.4.2 2.42.1 2.67.64.7 1.03 1.6 1.03 2.7 0 3.85-2.34 4.7-4.57 4.94.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.48A10 10 0 0 0 22 12.2c0-5.5-4.5-10-10-10Z" />
  </svg>
);

/* ---------------- Realistic default sample data ---------------- */
const DEFAULT_DATA = sampleResume; // imported from SampleResume.js

/* ---------------- Helpers ---------------- */
function hexWithAlpha(hex, alphaHex) {
  if (!hex || typeof hex !== "string" || hex[0] !== "#") return hex;
  const clean = hex.length === 4
    ? "#" + [...hex.slice(1)].map((c) => c + c).join("")
    : hex;
  return `${clean}${alphaHex}`;
}

function mergeData(resume = {}) {
  return {
    fullname: resume.fullname || DEFAULT_DATA.fullname,
    title: resume.title || DEFAULT_DATA.title,
    profileImage: resume.profileImage || null,
    email: resume.email ?? DEFAULT_DATA.email,
    phone: resume.phone ?? DEFAULT_DATA.phone,
    location: resume.location ?? DEFAULT_DATA.location,
    portfolio: resume.portfolio ?? DEFAULT_DATA.portfolio,
    linkedin: resume.linkedin ?? DEFAULT_DATA.linkedin,
    github: resume.github ?? DEFAULT_DATA.github,
    summary: resume.summary ?? DEFAULT_DATA.summary,
    skills: resume.skills?.length ? resume.skills : DEFAULT_DATA.skills,
    experience: resume.experience?.length ? resume.experience : DEFAULT_DATA.experience,
    projects: resume.projects?.length ? resume.projects : DEFAULT_DATA.projects,
    education: resume.education?.length ? resume.education : DEFAULT_DATA.education,
    certification: resume.certification?.length ? resume.certification : DEFAULT_DATA.certification,
    languages: resume.languages?.length ? resume.languages : DEFAULT_DATA.languages,
    // No dedicated "hobbies" field exists in SampleResume yet, so we fall back
    // to achievements for the sidebar's "Hobbies" section. Pass resume.hobbies
    // once you add that field to your data model and this will pick it up.
    hobbies: resume.hobbies?.length ? resume.hobbies : (DEFAULT_DATA.achievements || []),
  };
}

/* ---------------- Small presentational pieces ---------------- */
function SidebarSectionTitle({ text }) {
  return (
    <h3 className="rps-sidebar-title">
      {text}
      <span className="rps-sidebar-bar" />
    </h3>
  );
}

function MainSectionTitle({ text, ink }) {
  return (
    <h2 className="rps-main-title" style={{ color: ink }}>
      {text}
      <span className="rps-main-bar" style={{ background: ink }} />
    </h2>
  );
}

function ContactRow({ icon, text }) {
  if (!text) return null;
  return (
    <div className="rps-contact-row">
      <span className="rps-contact-icon">{icon}</span>
      <span className="rps-contact-text">{text}</span>
    </div>
  );
}

function Sidebar({ data, primary }) {
  const initials = data.fullname
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
    console.log("data.profileImage:",data.profileImage);

  return (
    <aside className="rps-sidebar" style={{ background: primary }}>
      <div className="rps-avatar-wrap">
        {data.profileImage ? (
          
          <img className="rps-avatar" src={data.profileImage} alt={data.fullname} />
        ) : (
          <div className="rps-avatar rps-avatar-fallback">{initials}</div>
        )}
      </div>

      <div className="rps-sidebar-block">
        <SidebarSectionTitle text="Contact" />
        <ContactRow icon={<IconPin />} text={data.location} />
        <ContactRow icon={<IconPhone />} text={data.phone} />
        <ContactRow icon={<IconMail />} text={data.email} />
        <ContactRow icon={<IconLink />} text={data.portfolio} />
        <ContactRow icon={<IconLinkedIn />} text={data.linkedin} />
        <ContactRow icon={<IconGithub />} text={data.github} />
      </div>

      {data.skills?.length ? (
        <div className="rps-sidebar-block">
          <SidebarSectionTitle text="Skills" />
          <ul className="rps-sidebar-list">
            {data.skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {data.languages?.length ? (
        <div className="rps-sidebar-block">
          <SidebarSectionTitle text="Languages" />
          <ul className="rps-sidebar-list">
            {data.languages.map((l, i) => (
              <li key={i}>{typeof l === "string" ? l : [l.name, l.level].filter(Boolean).join(" — ")}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {data.hobbies?.length ? (
        <div className="rps-sidebar-block">
          <SidebarSectionTitle text="Hobbies" />
          <ul className="rps-sidebar-list">
            {data.hobbies.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </aside>
  );
}

function HeaderBlock({ data, ink }) {
  return (
    <div className="rps-header">
      <h1 style={{ color: ink }}>{data.fullname}</h1>
      {data.title && <div className="rps-role">{data.title}</div>}
    </div>
  );
}

function ProfileBlock({ text, ink }) {
  
  if (!text) return null;
  return (
    <div className="rps-main-block">
      <MainSectionTitle text="Profile" ink={ink} />
      <p className="rps-summary">{text}</p>
    </div>
  );
}

function ExperienceEntry({ exp, ink }) {
  return (
    <div className="rps-entry">
      <div className="rps-entry-head">
        <h4 style={{ color: ink }}>{exp.role}</h4>
        {(exp.startDate || exp.endDate) && (
          <span className="rps-entry-date">{[exp.startDate, exp.endDate].filter(Boolean).join(" – ")}</span>
        )}
      </div>
      {(exp.company || exp.location) && (
        <div className="rps-entry-sub">{[exp.company, exp.location].filter(Boolean).join(" – ")}</div>
      )}
      {exp.responsibilities?.length ? (
        <ul className="rps-bullets">
          {exp.responsibilities.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      ) : exp.description ? (
        <p className="rps-entry-desc">{exp.description}</p>
      ) : null}
    </div>
  );
}

function EducationEntry({ edu, ink }) {
  return (
    <div className="rps-entry">
      <div className="rps-entry-head">
        <h4 style={{ color: ink }}>{[edu.degree, edu.field].filter(Boolean).join(", ")}</h4>
        {(edu.startYear || edu.endYear) && (
          <span className="rps-entry-date">{[edu.startYear, edu.endYear].filter(Boolean).join(" – ")}</span>
        )}
      </div>
      {(edu.institute || edu.location) && (
        <div className="rps-entry-sub">{[edu.institute, edu.location].filter(Boolean).join(" – ")}</div>
      )}
    </div>
  );
}

/* ---------------- Main component ---------------- */
function TemplateSidebar({ resume = {} }) {
  const data = useMemo(() => mergeData(resume), [JSON.stringify(resume)]);

  const primary = resume.primaryColor || "#1c2431"; // sidebar background
  const ink = resume.secondaryColor || "#15181d"; // main heading color
  const fontFamily = resume.fontFamily || "'Poppins', 'Segoe UI', system-ui, sans-serif";
  const fontSize = resume.fontSize || 13.5;
  const lineHeight = resume.lineHeight || 1.5;

  const visible = {
    summary: true,
    experience: true,
    education: true,
    projects: true,
    certification: true,
    ...(resume.visibleSections || {}),
  };

  const pageRef = useRef(null);
  const contentRef = useRef(null);

  /* ---- Scale the whole resume down (never up) so it always fits one page ---- */
  useLayoutEffect(() => {
    const timer = setTimeout(() => {
      const pageEl = pageRef.current;
      const contentEl = contentRef.current;
      if (!pageEl || !contentEl) return;

      contentEl.style.transform = "scale(1)";
      contentEl.style.width = "100%";

      const availableHeight = pageEl.clientHeight;
      const neededHeight = contentEl.scrollHeight;

      if (neededHeight > availableHeight) {
        const scale = availableHeight / neededHeight;
        contentEl.style.transformOrigin = "top left";
        contentEl.style.transform = `scale(${scale})`;
        contentEl.style.width = `${100 / scale}%`;
      }
    }, 80);

    return () => clearTimeout(timer);
  }, [data, fontFamily, fontSize, lineHeight]);

  const rootStyle = { fontFamily, fontSize: `${fontSize}px`, lineHeight };

  return (
    <div className="templatesidebar-preview-wrapper">
      <div className="templatesidebar-root" style={rootStyle}>
        <div className="templatesidebar-page" ref={pageRef}>
          <div className="templatesidebar-scale-content" ref={contentRef}>
            <div className="templatesidebar-inner">
              <Sidebar data={data} primary={primary} />

              <main className="rps-main">
                <HeaderBlock data={data} ink={ink} />

                {visible.summary && <ProfileBlock text={data.summary} ink={ink} />}

                {visible.experience && data.experience?.length ? (
                  <div className="rps-main-block">
                    <MainSectionTitle text="Work Experience" ink={ink} />
                    {data.experience.map((exp, i) => (
                      <ExperienceEntry key={i} exp={exp} ink={ink} />
                    ))}
                  </div>
                ) : null}

                {visible.projects && data.projects?.length ? (
                  <div className="rps-main-block">
                    <MainSectionTitle text="Projects" ink={ink} />
                    {data.projects.map((proj, i) => (
                      <div className="rps-entry" key={i}>
                        <div className="rps-entry-head">
                          <h4 style={{ color: ink }}>{proj.title}</h4>
                        </div>
                        {proj.description && <p className="rps-entry-desc">{proj.description}</p>}
                      </div>
                    ))}
                  </div>
                ) : null}

                {visible.education && data.education?.length ? (
                  <div className="rps-main-block">
                    <MainSectionTitle text="Education" ink={ink} />
                    {data.education.map((edu, i) => (
                      <EducationEntry key={i} edu={edu} ink={ink} />
                    ))}
                  </div>
                ) : null}

                {visible.certification && data.certification?.length ? (
                  <div className="rps-main-block">
                    <MainSectionTitle text="Certifications" ink={ink} />
                    {data.certification.map((c, i) => (
                      <div className="rps-entry" key={i}>
                        <div className="rps-entry-head">
                          <h4 style={{ color: ink }}>{typeof c === "string" ? c : c.title}</h4>
                          {typeof c !== "string" && c.year && <span className="rps-entry-date">{c.year}</span>}
                        </div>
                        {typeof c !== "string" && c.issuer && <div className="rps-entry-sub">{c.issuer}</div>}
                      </div>
                    ))}
                  </div>
                ) : null}
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TemplateSidebar;