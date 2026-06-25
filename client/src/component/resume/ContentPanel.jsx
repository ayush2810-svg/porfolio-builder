// import "./ContentPanel.css"; // or inline <style>{css}</style> if you're using the same pattern as other panels
import { useState } from "react";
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
    gap: 10px;
    padding-top: 5px;
  }
  .cp-section-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }
  .cp-section-title:first-child { margin-top: 0; }

.cp-label {
  display: block; font-size: 10.5px; font-weight: 500;
  letter-spacing: 0.07em; text-transform: uppercase;
  color: var(--white); margin-bottom: 6px;
}

.cp-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

  .cp-btn {
  height: 38px; 
  padding: 15px;
  border-radius: 10px; border: none;
  font-family: 'Syne', sans-serif; font-size: 11.5px; font-weight: 600;
  letter-spacing: 0.06em; text-transform: uppercase;
  cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
  transition: transform 0.11s, box-shadow 0.14s, filter 0.14s, background 0.14s;
  white-space: nowrap; flex-shrink: 0;
}
.cp-btn-ghost {
  background: var(--glass); color: var(--white);
  border: 1px solid var(--border-md);
}
.cp-btn-ghost:hover { background: var(--glass-hi); box-shadow: 0 4px 14px -4px rgba(0,0,0,0.4); }
.cp-btn-dark { background: linear-gradient(135deg, var(--purple), var(--pink)); color: #fff; }
.cp-btn-dark:hover { transform: translateY(-1px); box-shadow: 0 8px 22px -6px rgba(236,72,153,0.5); filter: brightness(1.06); }
.cp-btn-dark:active { transform: translateY(0); box-shadow: none; }
.cp-btn-add {
  background: rgba(236,72,153,0.14); color: #f9a8d4;
  border: 1px solid rgba(236,72,153,0.25);
}
.cp-btn-add:hover { background: rgba(236,72,153,0.22); }
.cp-btn-save {
  flex: 1; height: 44px; font-size: 12.5px;
  background: linear-gradient(135deg, var(--purple), var(--pink)); color: #fff;
}
.cp-btn-save:hover { transform: translateY(-1px); box-shadow: 0 10px 26px -6px rgba(236,72,153,0.5); filter: brightness(1.06); }
.cp-btn-save:active { transform: translateY(0); box-shadow: none; }

.cp-btn-ring { width:17px;height:17px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center; }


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

  console.log("experience =", resume.experience);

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

        <label className="cp-label">Company</label>
        {resume.experience?.map((exp, index)=>(
          <div key={index} >
            <input className="cp-input" 
            placeholder="Company name" 
            value={exp.company}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].company = e.target.value;
              setResume({
                ...resume,
                experience: updatedExperience
              });
            }} />
        
        <label className="cp-label">Role</label>

            <input className="cp-input" 
            placeholder="Enter Your Role"
            value={exp.role}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].role = e.target.value;
              setResume({
                ...resume,
                experience:updatedExperience
            });
            }}/>

        <label className="cp-label">Location</label>

            <input className="cp-input" 
            placeholder="Enter Your Location"
            value={exp.location}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].location = e.target.value;
              setResume({
                ...resume,
                experience:updatedExperience
            });
            }}/>


        <label className="cp-label">Date</label>

        <div className="cp-grid-2">

            <input className="cp-input" 
            placeholder="Start Date"
            value={exp.startDate}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].startDate = e.target.value;
              setResume({
                ...resume,
                experience:updatedExperience
            });
            }}/>
         
            <input className="cp-input" 
            placeholder="End Date"
            value={exp.endDate}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].endDate = e.target.value;
              setResume({
                ...resume,
                experience:updatedExperience
            });
            }}/>
          
        </div>

        <label className="cp-label">Description</label>


            <textarea className="cp-input" 
            placeholder="Enter Your job Description"
            value={exp.description}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].description = e.target.value;
              setResume({
                ...resume,
                experience:updatedExperience
            });
            }}/>
          </div>
        ))}
        <button className="cp-btn cp-btn-add"
        onClick={()=>
          setResume({
            ...resume,
            experience:[...(resume.experience || []),
            {
              company:"",
              role:"",
              location:"",
              startDate:"",
              endDate:"",
              description:""
            }
          ]
        })
        }>+ Add Experience  </button>


        <div className="cp-section-title">Education</div>

        <label className="cp-label">Degree</label>

        {resume.education?.map((edu, index) => (
          <div key={index}>

            <input className="cp-input" 
            placeholder="Enter your degree"
            value={edu.degree}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].degree = e.target.value;
              setResume({
                ...resume,
                education:updated
              })
            }}/>

        <label className="cp-label">Field</label>

            <input className="cp-input" 
            placeholder="Enter your field"
            value={edu.field}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].field = e.target.value
              setResume({
                ...resume,
                education:updated
              })
            }}/>

        <label className="cp-label">Institute</label>


            <input className="cp-input" 
            placeholder="Enter your institute"
            value={edu.institute}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].institute = e.target.value
              setResume({
                ...resume,
                education:updated
              })
            }}/>

        <label className="cp-label">Location</label>

            <input className="cp-input" 
            placeholder="Enter your location"
            value={edu.location}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].location = e.target.value
              setResume({
                ...resume,
                education:updated
              })
            }}/>

        <label className="cp-label">Date</label>

        <div className="cp-grid-2">

            <input className="cp-input" 
            placeholder="Start Year"
            value={edu.startYear}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].startYear = e.target.value
              setResume({
                ...resume,
                education:updated
              })
            }}/>

            <input className="cp-input" 
            placeholder="End Year"
            value={edu.endYear}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].endYear = e.target.value
              setResume({
                ...resume,
                education:updated
              })
            }}/>
        </div>

        <label className="cp-label">CGPA</label>

            <input className="cp-input" 
            placeholder="Enter your cgpa"
            value={edu.cgpa}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].cgpa = e.target.value
              setResume({
                ...resume,
                education:updated
              })
            }}/>
          </div>
        ))}

        <button 
        className="cp-btn cp-btn-add"
        onClick={()=>
          setResume({
            ...resume,
            education:[...(resume.education || []),
            {
              degree:"",
              field:"",
              institute:"",
              location:"",
              startYear:"",
              endYear:"",
              cgpa:""
            }
          ]
          })
        }> + Add Education</button>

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

        <button 
            className="cp-btn cp-btn-add"
            onClick={(e)=>
              setResume({
                ...resume,
                projects: [
                  ...(resume.projects || []),
                  {
                    title:"",
                    description:""
                  }
                ]
            })
            }>+ Add Project</button>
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