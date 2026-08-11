import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import "../templateStyles/TemplatePro.css";
import {sampleResume} from "../../../data/SampleResume";
/* =========================================================
   TemplatePro — premium, ATS-friendly, print-perfect A4
   resume template with true JS-measured pagination.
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
    achievements: resume.achievements?.length ? resume.achievements : DEFAULT_DATA.achievements,
  };
}

/* ---------------- Small presentational pieces ---------------- */
function SectionTitle({ text, primary }) {
  return (
    <h2 className="rp-section-title">
      <span className="rp-section-bar" style={{ background: primary }} />
      {text}
    </h2>
  );
}

function ContactItem({ icon, text }) {
  if (!text) return null;
  return (
    <span className="rp-contact-item">
      <span className="rp-contact-icon">{icon}</span>
      {text}
    </span>
  );
}

function HeaderBlock({ data, primary, ink }) {
  const initials = data.fullname
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="rp-block rp-header">
      <div className="rp-header-row">
        {data.profileImage ? (
          <img className="rp-avatar" src={data.profileImage} alt={data.fullname} />
        ) : (
          <div className="rp-avatar rp-avatar-fallback" style={{ background: hexWithAlpha(primary, "1f"), color: primary }}>
            {initials}
          </div>
        )}
        <div className="rp-header-text">
          <h1 style={{ color: ink }}>{data.fullname}</h1>
          {data.title && <div className="rp-title" style={{ color: primary }}>{data.title}</div>}
        </div>
      </div>
      <div className="rp-contact-row">
        <ContactItem icon={<IconMail />} text={data.email} />
        <ContactItem icon={<IconPhone />} text={data.phone} />
        <ContactItem icon={<IconPin />} text={data.location} />
        <ContactItem icon={<IconLink />} text={data.portfolio} />
        <ContactItem icon={<IconLinkedIn />} text={data.linkedin} />
        <ContactItem icon={<IconGithub />} text={data.github} />
      </div>
      <div className="rp-header-rule" style={{ background: primary }} />
    </div>
  );
}

function SummaryBlock({ text, primary }) {
  return (
    <div className="rp-block">
      <SectionTitle text="About Me" primary={primary} />
      <p className="rp-summary">{text}</p>
    </div>
  );
}

function SkillsBlock({ skills, primary }) {
  return (
    <div className="rp-block">
      <SectionTitle text="Skills" primary={primary} />
      <div className="rp-skills-wrap">
        {skills.map((s, i) => (
          <span
            className="rp-skill-pill"
            key={i}
            style={{ borderColor: hexWithAlpha(primary, "40"), background: hexWithAlpha(primary, "0d"), color: primary }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function TimelineEntry({ title, subtitle, dateRange, bullets, description, tags, isFirst, sectionLabel, primary, isLast }) {
  return (
    <div className="rp-block">
      {isFirst && <SectionTitle text={sectionLabel} primary={primary} />}
      <div className={`rp-timeline-item${isLast ? " rp-timeline-item-last" : ""}`}>
        <div className="rp-timeline-rail">
          <span className="rp-timeline-dot" style={{ background: primary }} />
          <span className="rp-timeline-line" />
        </div>
        <div className="rp-timeline-content">
          <div className="rp-entry-head">
            <h3>{title}</h3>
            {dateRange && <span className="rp-entry-date">{dateRange}</span>}
          </div>
          {subtitle && <div className="rp-entry-sub">{subtitle}</div>}
          {bullets?.length ? (
            <ul className="rp-bullets">
              {Array.isArray(bullets) && bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          ) : description ? (
            <p className="rp-entry-desc">{description}</p>
          ) : null}
          {tags?.length ? (
            <div className="rp-tag-row">
              {tags.map((t, i) => (
                <span className="rp-tag-chip" key={i} style={{ color: primary, borderColor: hexWithAlpha(primary, "35") }}>
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ProjectEntry({ project, isFirst, primary }) {
  return (
    <div className="rp-block">
      {isFirst && <SectionTitle text="Projects" primary={primary} />}
      <div className="rp-project-card" style={{ borderColor: "var(--rp-line)" }}>
        <div className="rp-entry-head">
          <h3>{project.title}</h3>
        </div>
        {project.description && <p className="rp-entry-desc">{project.description}</p>}
        {project.technologies?.length ? (
          <div className="rp-tag-row">
            {project.technologies.map((t, i) => (
              <span className="rp-tag-chip" key={i} style={{ color: primary, borderColor: hexWithAlpha(primary, "35") }}>
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ListSectionBlock({ label, primary, items, render }) {
  return (
    <div className="rp-block">
      <SectionTitle text={label} primary={primary} />
      <div className="rp-list-section">{items.map(render)}</div>
    </div>
  );
}

/* ---------------- Main component ---------------- */
function TemplatePro({ resume = {} }) {
  const data = useMemo(() => mergeData(resume), [JSON.stringify(resume)]);

  const primary = resume.primaryColor || "#0f6e5c";
  const secondary = resume.secondaryColor || "#141b26"; // used as ink for name/headings
  const fontFamily = resume.fontFamily || "'Inter', system-ui, sans-serif";
  const fontSize = resume.fontSize || 15;
  const lineHeight = resume.lineHeight || 1.55;
  const sectionSpacing = resume.sectionSpacing ?? 26;

  const visible = {
    summary: true,
    skills: true,
    experience: true,
    projects: true,
    education: true,
    certification: true,
    languages: true,
    achievements: true,
    ...(resume.visibleSections || {}),
  };

  /* ---- Build the atomic, unsplittable content blocks ---- */
  const blocks = useMemo(() => {
    const list = [];

    list.push({
      id: "header",
      pad: 0,
      node: <HeaderBlock data={data} primary={primary} ink={secondary} />,
    });

    if (visible.summary && data.summary) {
      list.push({ id: "summary", pad: sectionSpacing, node: <SummaryBlock text={data.summary} /> });
    }

    if (visible.skills && data.skills?.length) {
      list.push({ id: "skills", pad: sectionSpacing, node: <SkillsBlock skills={data.skills} primary={primary} /> });
    }

    if (visible.experience && data.experience?.length) {
      data.experience.forEach((exp, i) => {
        list.push({
          id: `exp-${i}`,
          pad: i === 0 ? sectionSpacing : 16,
          node: (
            <TimelineEntry
              title={exp.role}
              subtitle={[exp.company, exp.employmentType, exp.location].filter(Boolean).join(" · ")}
              dateRange={[exp.startDate, exp.endDate].filter(Boolean).join(" — ")}
              bullets={exp.responsibilities}
              description={exp.description}
              tags={exp.technologies}
              isFirst={i === 0}
              isLast={i === data.experience.length - 1}
              sectionLabel="Experience"
              primary={primary}
            />
          ),
        });
      });
    }

    if (visible.projects && data.projects?.length) {
      data.projects.forEach((proj, i) => {
        list.push({
          id: `proj-${i}`,
          pad: i === 0 ? sectionSpacing : 14,
          node: <ProjectEntry project={proj} isFirst={i === 0} primary={primary} />,
        });
      });
    }

    if (visible.education && data.education?.length) {
      data.education.forEach((edu, i) => {
        list.push({
          id: `edu-${i}`,
          pad: i === 0 ? sectionSpacing : 16,
          node: (
            <TimelineEntry
              title={[edu.degree, edu.field].filter(Boolean).join(", ")}
              subtitle={[edu.institute, edu.location].filter(Boolean).join(" · ")}
              dateRange={[edu.startYear, edu.endYear].filter(Boolean).join(" — ")}
              bullets={edu.coursework?.length ? [`Coursework: ${edu.coursework.join(", ")}`] : undefined}
              description={edu.cgpa ? `CGPA: ${edu.cgpa}` : undefined}
              isFirst={i === 0}
              isLast={i === data.education.length - 1}
              sectionLabel="Education"
              primary={primary}
            />
          ),
        });
      });
    }

    if (visible.certification && data.certification?.length) {
      list.push({
        id: "certifications",
        pad: sectionSpacing,
        node: (
          <ListSectionBlock
            label="Certifications"
            primary={primary}
            items={data.certification}
            render={(c, i) => (
              <div className="rp-simple-row" key={i}>
                <span className="rp-simple-title">{typeof c === "string" ? c : c.title}</span>
                {typeof c !== "string" && (c.issuer || c.year) && (
                  <span className="rp-simple-meta">{[c.issuer, c.year].filter(Boolean).join(" · ")}</span>
                )}
              </div>
            )}
          />
        ),
      });
    }

    if (visible.languages && data.languages?.length) {
      list.push({
        id: "languages",
        pad: sectionSpacing,
        node: (
          <ListSectionBlock
            label="Languages"
            primary={primary}
            items={data.languages}
            render={(l, i) => (
              <div className="rp-simple-row" key={i}>
                <span className="rp-simple-title">{typeof l === "string" ? l : l.name}</span>
                {typeof l !== "string" && l.level && <span className="rp-simple-meta">{l.level}</span>}
              </div>
            )}
          />
        ),
      });
    }

    if (visible.achievements && data.achievements?.length) {
      list.push({
        id: "achievements",
        pad: sectionSpacing,
        node: (
          <div className="rp-block">
            <SectionTitle text="Achievements" primary={primary} />
            <ul className="rp-bullets rp-achievement-list">
              {data.achievements.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        ),
      });
    }

    return list;
  }, [data, primary, secondary, sectionSpacing, JSON.stringify(visible)]);

  /* ---- Measure + paginate ---- */
  const measurerRef = useRef(null);
  const metricsRef = useRef(null);
  const blockRefs = useRef({});
  const [pageGroups, setPageGroups] = useState([blocks.map((b) => b.id)]);

  useLayoutEffect(() => {
    const timer = setTimeout(() => {
      const maxHeight = metricsRef.current?.clientHeight;
      if (!maxHeight) return;

      const pages = [];
      let current = [];
      let currentHeight = 0;

      blocks.forEach((block) => {
        const el = blockRefs.current[block.id];
        const h = el ? el.offsetHeight : 0;
        if (currentHeight + h > maxHeight && current.length > 0) {
          pages.push(current);
          current = [block.id];
          currentHeight = h;
        } else {
          current.push(block.id);
          currentHeight += h;
        }
      });
      if (current.length) pages.push(current);

      setPageGroups(pages.length ? pages : [blocks.map((b) => b.id)]);
    }, 120);

    return () => clearTimeout(timer);
  }, [blocks, fontFamily, fontSize, lineHeight]);

  const rootStyle = { fontFamily, fontSize: `${fontSize}px`, lineHeight, "--rp-primary": primary, "--rp-ink": secondary };

  return (
    <div className="resumepro-preview-wrapper">
      <div className="resumepro-root" style={rootStyle}>
        {/* Hidden measurer — same width as a real page's content area */}
        <div className="resumepro-measurer" ref={measurerRef} aria-hidden="true">
          <div className="resumepro-page-metrics" ref={metricsRef} />
          {blocks.map((block) => (
            <div
              key={block.id}
              ref={(el) => (blockRefs.current[block.id] = el)}
              style={{ paddingTop: block.pad }}
            >
              {block.node}
            </div>
          ))}
        </div>

        {/* Visible, paginated A4 pages */}
        {pageGroups.map((ids, pageIndex) => (
          <div className="resumepro-page" key={pageIndex}>
            <div className="resumepro-page-inner">
              {ids.map((id) => {
                const block = blocks.find((b) => b.id === id);
                if (!block) return null;
                return (
                  <div key={id} style={{ paddingTop: block.pad }}>
                    {block.node}
                  </div>
                );
              })}
            </div>
            {pageGroups.length > 1 && (
              <div className="resumepro-page-number">
                {pageIndex + 1} / {pageGroups.length}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TemplatePro;