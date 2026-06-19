import resumeTemplates from "./templatedata/resumeTemplates"

function ResumePreview({resume}){
    const selectTemplates = resumeTemplates.find(t=>t.id === resume.template)||resumeTemplates[0];
    const TemplateComponent = selectTemplates.component;
    return (
    <TemplateComponent
      resume={resume}
    />
  );
    return (
        <>
        <div className="resume-paper">

            <h1>{resume.fullname}</h1>

            <p className="resume-summary">
                {resume.summary}
            </p>

            <h2>Education</h2>

                {resume.education?.map((edu, index)=>(
                    <p key={index}>{edu}</p>
                ))}

            <h2>Work Experience</h2>

                {resume.experience?.map((exp, index)=>(
                    <p key={index}>{exp}</p>
                ))}

                <h2>Skills</h2>
                <p>{resume.skills?.join(" • ")}</p>

                <h2>Projects</h2>

                {resume.projects?.map((project,index)=>(
                    <div key={index}>

                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                    </div>
                ))}
        </div>

        </>
    )
}

export default ResumePreview