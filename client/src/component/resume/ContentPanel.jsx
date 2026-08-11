// import "./ContentPanel.css"; // or inline <style>{css}</style> if you're using the same pattern as other panels
import { useState } from "react";
import API from "../../services/api";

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
    
    .vb-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    /* Overlay */
.ai-overlay{
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.45);
    backdrop-filter: blur(4px);
    display:flex;
    justify-content:center;
    align-items:center;
    z-index:9999;
    animation:fadeIn .25s ease;
}

.cp-file-label {
    padding: 1px 90px;
    border-radius: 4px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    transition: all 0.15s ease;
}

.cp-file-label:hover {
    display: inline-flex; 
    align-items: center; 
    gap: 4px; 
    cursor: pointer; 
    transition: all 0.15s ease; 
}
.cp-file-input { display: none; }
.cp-field { margin-bottom: 10px; animation: fadeUp 0.4s ease both; }
`;
const UploadIcon   = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>;
  
function ContentPanel({ 
    resume, 
    setResume,

    showAIModal,
    setShowAIModal,

    aiSuggestion,
    setAiSuggestion,

    loadingAI,
    setLoadingAI
  }) {
    const[profileImage, setProfileImage] = useState(null);
    const[imageName, setImageName] = useState(null);

    const handleImageChange = (e) => {
      const file = (e.target.files[0]);
      console.log("file:", file);
      if(!file) return;

      setProfileImage(file);
      const preview = URL.createObjectURL(file);
      setImageName(file.name);
      setResume({
        ...resume,
        profileImage: preview,
      });
    };

  if (!resume) {
    return (
      <>
        <style>{css}</style>
        <p className="cp-loading">Loading...</p>
      </>
    );
  }

  console.log("experience =", resume.experience);

  const displayExperience = 
    resume.experience?.length > 0 ?
    resume.experience : [
      {
        company: "",
          role: "",
          employmentType: "",
          location: "",
          startDate: "",
          endDate: "",
          responsibilities: [],
          technologies: [],
      },
    ];
  const displayEducation = 
    resume.education?.length > 0 ?
    resume.education:[
      {
         degree: "",
          field: "",
          institute: "",
          location: "",
          startYear: "",
          endYear: "",
          cgpa: "",
          coursework: [],
      },
    ];
  const displayProject =
    resume.projects?.length > 0 ?
    resume.projects: [
      {
        title:"",
        description:"",
        technologies:[]
      }
    ]

  const  improveSummary = async() => {
    if(!resume.summary){
      return
    };
    try {
      setLoadingAI(true);

      const res = await API.post("/ai/improveSummary", {
        summary: resume.summary
      });

      console.log("Ai Response:" ,res.data);

      setAiSuggestion(res.data.summary);
      setShowAIModal(true);
    } catch (error) {
      
      console.error(error);
    }finally{
      setLoadingAI(false);
    }
  };

  return (
    <>
      <style>{css}</style>
      <div>
        <div className="cp-section-title" style={{animationDelay:"0.05s"}}>add Profile Image</div>
        <div className="cp-input" style={{animationDelay:"0.08s"}}>
        <label className="cp-file-label">
                <UploadIcon/>
                {imageName ? imageName : "Upload profile photo"}
         <input className="cp-file-input"   
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        />
        </label>
        </div>

        <div className="cp-section-title">Personal Information</div>
        <label className="cp-label">Your Name</label>
        <input
          className="cp-input"
          placeholder="Aditi Sharma"
          value={resume.fullname || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              fullname: e.target.value
            })
          }
        />
        <label className="cp-label">Job Title</label>
        <input
          className="cp-input"
          placeholder="Senior Frontend Engineer"
          value={resume.title || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              title: e.target.value
            })
          }
        />
        <label className="cp-section-title">additional infomation</label>
        <div className="vb-grid-2">
          
        <input
          className="cp-input"
          placeholder="email"
          value={resume.email || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              email: e.target.value
            })
          }
        />
        <input
          className="cp-input"
          placeholder="phone"
          value={resume.phone || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              phone: e.target.value
            })
          }
        />
        <input
          className="cp-input"
          placeholder="location"
          value={resume.location || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              location: e.target.value
            })
          }
        />
        <input
          className="cp-input"
          placeholder="portfolio"
          value={resume.portfolio || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              portfolio: e.target.value
            })
          }
        />
        <input
          className="cp-input"
          placeholder="linkedin"
          value={resume.linkedin || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              linkedin: e.target.value
            })
          }
        />
        <input
          className="cp-input"
          placeholder="github"
          value={resume.github || ""}
          onChange={(e) =>
            setResume({
              ...resume,
              github: e.target.value
            })
          }
        />
        </div>
        <div className="cp-section-title">
          summary

          <button
        className="cp-btn cp-btn-add"
        onClick={improveSummary}
        disabled={loadingAI}
        style={{ marginLeft: "auto" }}
    >
        {loadingAI ? "Thinking..." : "✨"}
    </button>
        </div>
        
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
          placeholder="Seperate your skills with a comma. e.g. React, Node.js, MongoDB"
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
        {displayExperience?.map((exp, index)=>(
          <div key={index} >
            <input className="cp-input" 
            placeholder="Kestrel Fintech" 
            value={exp.company}
            onChange={(e)=>{
              const updatedExperience =resume.experience?.length ?
                 [...resume.experience] 
                 : [
                  {
                    company: "",
                    role: "",
                    employmentType: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    responsibilities: [],
                    technologies: [],
                  },
                 ];
              updatedExperience[index].company = e.target.value;
              setResume({
                ...resume,
                experience: updatedExperience
              });
            }} />
        
        <label className="cp-label">Role</label>

            <input className="cp-input" 
            placeholder="Frontend Engineer"
            value={exp.role}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].role = e.target.value;
              setResume({
                ...resume,
                experience:updatedExperience
            });
            }}/>

            <label className="cp-label">Employment type</label>

            <input className="cp-input" 
            placeholder="Full-time"
            value={exp.employmentType}
            onChange={(e)=>{
              const updatedExperience = resume.experience?.length ? [...resume.experience] 
              : [{
                    company: "",
                    role: "",
                    employmentType: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    responsibilities: [],
                    technologies: [],
              }];
              updatedExperience[index].employmentType = e.target.value;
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

        <label className="cp-label">responsibilities</label>

            <textarea className="cp-input" 
            placeholder="Enter Your job Responsibilities"
            value={exp.responsibilities?.join(",") || ""}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].responsibilities = e.target.value.split(",").map(responsibilities => responsibilities.trim());
              setResume({
                ...resume,
                experience:updatedExperience
            });
            }}/>

            <label className="cp-label">technologies</label>

            <input className="cp-input" 
            placeholder="React, Redux, Jest, Sass"
            value={exp.technologies?.join(",") || ""}
            onChange={(e)=>{
              const updatedExperience = [...resume.experience];
              updatedExperience[index].technologies = e.target.value.split(",").map(technologies => technologies.trim());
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
              company: "",
              role: "",
              employmentType: "",
              location: "",
              startDate: "",
              endDate: "",
              responsibilities: [],
              technologies: [],
            }
          ]
        })
        }>+ Add Experience  </button>


        <div className="cp-section-title">Education</div>

        <label className="cp-label">Degree</label>

        {displayEducation?.map((edu, index) => (
          <div key={index}>

            <input className="cp-input" 
            placeholder="B.Tech"
            value={edu.degree}
            onChange={(e)=>{
              const updated = resume.education?.length ? 
              [...resume.education] : [
                {
                  degree: "",
                  field: "",
                  institute: "",
                  location: "",
                  startYear: "",
                  endYear: "",
                  cgpa: "",
                  coursework: [],
                }
              ]
              updated[index].degree = e.target.value;
              setResume({
                ...resume,
                education:updated
              })
            }}/>

        <label className="cp-label">Field</label>

            <input className="cp-input" 
            placeholder="Computer Science & Engineering"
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
            placeholder="Manipal Institute of Technology"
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
            placeholder="Manipal, India"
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
            placeholder="8.7 / 10"
            value={edu.cgpa}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].cgpa = e.target.value
              setResume({
                ...resume,
                education:updated
              })
            }}/>

            <label className="cp-label">Coures Work</label>

            <input className="cp-input" 
            placeholder="Data Structures, Distributed Systems, Human-Computer Interaction"
            value={edu.coursework.join(",") || ""}
            onChange={(e)=>{
              const updated = [...resume.education]
              updated[index].coursework = e.target.value.split(",").map(cw => cw.trim());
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
              degree: "",
              field: "",
              institute: "",
              location: "",
              startYear: "",
              endYear: "",
              cgpa: "",
              coursework: [],

            }
          ]
          })
        }> + Add Education</button>

        <div className="cp-section-title">Projects</div>
        {displayProject?.map((project, index) => (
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

            <input
              className="cp-input"
              placeholder="Technologies used"
              value={project.technologies.join(", ") || ""}
              onChange={(e) => {
                const updatedProjects = resume.projects?.length ? 
                [...resume.projects] : [
                  {
                    title:"",
                    description:"",
                    technologies:[]
                  }
                ];
                updatedProjects[index].technologies = e.target.value.split(",").map(tech => tech.trim());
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
                    description:"",
                    technologies:[]
                  }
                ]
            })
            }>+ Add Project</button>
        <div className="cp-section-title">Certifications</div>

            <textarea
              className="cp-textarea"
              placeholder="One line per certification"
              value={resume.certification?.join("\n") || ""}
              onChange={(e) => setResume({
                ...resume,
                certification: e.target.value.split("\n")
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

             <div className="cp-section-title">Achievements</div>

             <textarea 
             className="cp-textarea"
             placeholder="Achievements"
             value={resume.achievements.join(",") || ""}
             onChange={(e)=>setResume({
              ...resume,
              achievements: e.target.value.split(",")
             })}/>
      </div>
    </>
  );
}

export default ContentPanel;