const css =`
.resume-preview{
    flex:1;
    padding:30px;
    overflow-y:auto;
    background:#1a1a1a;
}

.resume-paper{
    width:800px;
    min-height:1100px;

    margin:auto;

    background:white;
    color:black;

    padding:50px;

    border-radius:8px;

    box-shadow:
      0 0 20px rgba(0,0,0,0.3);
}
      .resume-paper h2{
    margin-top:30px;
    margin-bottom:10px;

    border-bottom:2px solid #333;

    padding-bottom:5px;

    font-size:20px;
    
}
    .resume-paper h1{
    font-size:48px;
    margin-bottom:5px;
}

.resume-summary{
    color:#444;
    margin-bottom:20px;
}
    .resume-section{
    margin-top:25px;
}

`

function Template1({resume}){

  return (
    <>
    <style>{css}</style>
    <div className="resume-paper">

      <h1>{resume.fullname}</h1>

      <p className="resume-summary">{resume.summary}</p>

      <h2>Skills</h2>

      <p>
        {resume.skills?.join(" • ")}
      </p>

      <h2>Experience</h2>

      {resume.experience?.map((exp,index)=>(
        <p key={index}>{exp}</p>
      ))}

      <h2>Education</h2>

      {resume.education?.map((edu,index)=>(
        <p key={index}>{edu}</p>
      ))}

      <h2>Projects</h2>

      {resume.projects?.map((project,index)=>(
        <div key={index}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
    </>
  );
}

export default Template1;