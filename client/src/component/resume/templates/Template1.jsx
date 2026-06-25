const css = `
.resume-preview{
    flex:1;
    padding:30px;
    overflow:auto;
    display:flex;
}

.resume-paper-modern{
    width:800px;
    min-height:900px;
    margin:auto;
    background:white;
    color:#1f2937;
    display:flex;
    border-radius:8px;
    overflow:hidden;
    box-shadow:0 0 20px rgba(0,0,0,0.3);
}

.resume-sidebar1{
    width:400px;
    padding:40px 28px;
    color:white;
}

.resume-main{
    flex:1;
    padding:40px 36px;
}

.resume-sidebar1 h1{
    font-size:26px;
    font-weight:700;
    margin-bottom:4px;
    line-height:1.2;
}

.resume-sidebar1 .role{
    font-size:13px;
    opacity:0.85;
    margin-bottom:30px;
    letter-spacing:0.5px;
    text-transform:uppercase;
}

.resume-sidebar1 h3{
    font-size:12px;
    text-transform:uppercase;
    letter-spacing:1px;
    opacity:0.7;
    margin-bottom:12px;
    margin-top:28px;
    border-bottom:1px solid rgba(255,255,255,0.25);
    padding-bottom:6px;
}

.resume-sidebar1 .skill-pill{
    display:inline-block;
    background:rgba(255,255,255,0.15);
    padding:4px 10px;
    border-radius:12px;
    font-size:12px;
    margin:0 6px 6px 0;
}

.resume-sidebar1 p{
    font-size:13px;
    margin-bottom:6px;
    opacity:0.9;
}

.resume-main h2{
    font-size:14px;
    text-transform:uppercase;
    letter-spacing:1px;
    font-weight:700;
    margin-bottom:14px;
    padding-bottom:8px;
    display:flex;
    align-items:center;
    gap:8px;
}

.resume-main h2::before{
    content:"";
    width:18px;
    height:3px;
    border-radius:2px;
    display:inline-block;
}

.resume-summary{
    color:#4b5563;
    font-size:14px;
    margin-bottom:10px;
}

.resume-entry{
    margin-bottom:16px;
}

.resume-entry h3{
    font-size:15px;
    font-weight:600;
    margin-bottom:2px;
    color:#111827;
}

.resume-entry p{
    font-size:13.5px;
    color:#4b5563;
    margin:0;
}

.resume-section{
    margin-bottom:30px;
}
`;

function Template1({ resume }) {
  const primary = resume.primaryColor || "#2563eb";
  const secondary = resume.secondaryColor || "#1e293b";
  const spacing = resume.sectionSpacing || 25;

  const sectionTitleStyle = {
    color: primary,
  };
  const sectionDotStyle = {
    background: primary,
  };

  return (
    <>
      <style>{css}</style>
      <div
        className="resume-paper-modern"
        style={{
          fontSize: `${resume.fontSize || 16}px`,
          fontFamily: resume.fontFamily || "Arial",
          lineHeight: resume.lineHeight || 1.6,
        }}
      >
        {/* Sidebar */}
        <div className="resume-sidebar1" style={{ background: secondary }}>
          <h1>{resume.fullname}</h1>
          {resume.title && <div className="role">{resume.title}</div>}

          {(resume.email || resume.phone || resume.location) && (
            <>
              <h3>Contact</h3>
              {resume.email && <p>{resume.email}</p>}
              {resume.phone && <p>{resume.phone}</p>}
              {resume.location && <p>{resume.location}</p>}
            </>
          )}

          {resume.skills?.length > 0 && (
            <>
              <h3>Skills</h3>
              <div>
                {resume.skills.map((skill, i) => (
                  <span className="skill-pill" key={i}>{skill}</span>
                ))}
              </div>
            </>
          )}

          {resume.languages?.length > 0 && (
            <>
              <h3>Languages</h3>
              {resume.languages.map((lang, i) => (
                <p key={i}>{lang}</p>
              ))}
            </>
          )}

          {resume.certifications?.length > 0 && (
            <>
              <h3>Certifications</h3>
              {resume.certifications.map((cert, i) => (
                <p key={i}>{cert}</p>
              ))}
            </>
          )}
        </div>

        {/* Main content */}
        <div className="resume-main">
          {resume.summary && (
            <div className="resume-section" style={{ marginTop: 0 }}>
              <h2 style={sectionTitleStyle}>
                <span style={sectionDotStyle}></span>
                About
              </h2>
              <p className="resume-summary">{resume.summary}</p>
            </div>
          )}

          {resume.experience?.length > 0 && (
            <div className="resume-section" style={{ marginTop: `${spacing}px` }}>
              <h2 style={sectionTitleStyle}>
                <span style={sectionDotStyle}></span>
                Experience
              </h2>
              {resume.experience.map((exp, i) => (
                <div className="resume-entry" key={i}>
                  <h3>{exp.company}</h3>
                  <p>{exp.role}</p>
                  <p>{exp.location}</p>
                  <p>{exp.startDate}</p>
                  <p>{exp.endDate}</p>
                  <p>{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {resume.projects?.length > 0 && (
            <div className="resume-section" style={{ marginTop: `${spacing}px` }}>
              <h2 style={sectionTitleStyle}>
                <span style={sectionDotStyle}></span>
                Projects
              </h2>
              {resume.projects.map((project, i) => (
                <div className="resume-entry" key={i}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              ))}
            </div>
          )}

          {resume.education?.length > 0 && (
            <div className="resume-section" style={{ marginTop: `${spacing}px` }}>
              <h2 style={sectionTitleStyle}>
                <span style={sectionDotStyle}></span>
                Education
              </h2>
              {resume.education.map((edu, i) => (
                <div className="resume-entry" key={i}>
                  <p>{edu.degree}</p>
                  <p>{edu.field}</p>
                  <p>{edu.location}</p>
                  <p>{edu.startYear}</p>
                  <p>{edu.endYear}</p>
                  <p>{edu.cgpa}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Template1;