// import "./ContentPanel.css"; // or inline <style>{css}</style> if you're using the same pattern as other panels

const css = `
  .cp-section-title {
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--white);
    margin: 2px 0 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .cp-section-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }
  .cp-section-title:first-child { margin-top: 0; }

  .cp-input, .cp-textarea {
    width: 100%;
    border: 1px solid var(--border-md);
    border-radius: 10px;
    background: rgba(255,255,255,0.04);
    font-family: 'Outfit', sans-serif;
    font-size: 13.5px;
    font-weight: 400;
    color: var(--white);
    outline: none;
    padding: 10px 10px;
    margin-bottom: 12px;
    transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
  }
  .cp-input::placeholder, .cp-textarea::placeholder { color: rgba(255,255,255,0.25); }
  .cp-input:focus, .cp-textarea:focus {
    border-color: rgba(236,72,153,0.55);
    box-shadow: 0 0 0 3px rgba(236,72,153,0.14);
    background: rgba(255,255,255,0.06);
  }
  .cp-textarea { resize: vertical; min-height: 70px; line-height: 1.6; }

  .cp-project-card {
    border: 1px solid var(--border-md);
    border-left: 2px solid var(--pink);
    border-radius: 10px;
    padding: 12px 13px;
    margin-bottom: 10px;
    background: rgba(255,255,255,0.03);
  }
  .cp-project-card .cp-input { margin-bottom: 8px; }
  .cp-project-card .cp-textarea { margin-bottom: 0; min-height: 56px; }

  .cp-loading {
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    color: var(--txt-2);
    font-weight: 300;
  }
`;

function ContentPanel({ resume, setResume }) {

  if (!resume) {
    return (
      <>
        <style>{css}</style>
        <p className="cp-loading">Loading...</p>
      </>
    );
  }

  return (
    <>
      <style>{css}</style>
      <div>

        <div className="cp-section-title">Personal Information</div>

        <input
          className="cp-input"
          placeholder="Full name"
          value={resume.fullname || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              fullname: e.target.value
            })
          }
        />

        <textarea
          className="cp-textarea"
          placeholder="Short summary about yourself"
          value={resume.summary || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              summary: e.target.value
            })
          }
        />

        <div className="cp-section-title">Skills</div>
        <textarea
          className="cp-textarea"
          placeholder="react, node.js, mongodb..."
          value={resume.skills?.join(", ") || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              skills: e.target.value.split(",").map(skill => skill.trim())
            })
          }
        />

        <div className="cp-section-title">Experience</div>

        <textarea
          className="cp-textarea"
          placeholder="One line per experience"
          value={resume.experience?.join("\n") || ""}
          onChange={(e) => setResume({
            ...resume,
            experience: e.target.value.split("\n")
          })}
        />

        <div className="cp-section-title">Education</div>

        <textarea
          className="cp-textarea"
          placeholder="One line per education entry"
          value={resume.education?.join("\n") || ""}
          onChange={(e) => setResume({
            ...resume,
            education: e.target.value.split("\n")
          })}
        />

        <div className="cp-section-title">Projects</div>

        {resume.projects?.map((project, index) => (
          <div key={index} className="cp-project-card">

            <input
              className="cp-input"
              placeholder="Project title"
              value={project.title}
              onChange={(e) => {
                const updatedProjects = [...resume.projects];

                updatedProjects[index].title = e.target.value;

                setResume({
                  ...resume,
                  projects: updatedProjects
                });
              }}
            />

            <textarea
              className="cp-textarea"
              placeholder="Project description"
              value={project.description}
              onChange={(e) => {
                const updatedProjects = [...resume.projects];

                updatedProjects[index].description = e.target.value;

                setResume({
                  ...resume,
                  projects: updatedProjects
                });
              }}
            />
          </div>
        ))}
        <div className="cp-section-title">Certifications</div>

            <textarea
              className="cp-textarea"
              placeholder="One line per certification"
              value={resume.certifications?.join("\n") || ""}
              onChange={(e) => setResume({
                ...resume,
                certifications: e.target.value.split("\n")
              })}
            />

            <div className="cp-section-title">Languages</div>

            <textarea
              className="cp-textarea"
              placeholder="languages"
              value={resume.languages?.join(",") || ""}
              onChange={(e)=>setResume({
                ...resume,
                languages: e.target.value.split(",")
              })}
             />
      </div>
    </>
  );
}

export default ContentPanel;