import resumeTemplates from "./templatedata/resumeTemplates"

function ResumePreview({resume}){
    const selectTemplates = resumeTemplates.find(t=>t.id === resume.template)||resumeTemplates[0];
    const TemplateComponent = selectTemplates.component;
    console.log("current Template :", resume.template);
    return (
    <TemplateComponent
      resume={resume}
    />
  );
}

export default ResumePreview