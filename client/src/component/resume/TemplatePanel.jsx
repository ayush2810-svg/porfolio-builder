
function TemplatePanel({resume, setResume, setActiveTab}){

  const selectTemplate = (templateId) =>{
    setResume({
      ...resume,
      template:"template1"
    })

    setActiveTab("content");
  }

  return(
    <div>

      <h2>Templates</h2>

      <button onClick={selectTemplate}>
          Template1
         </button>
    </div>
  )
}

export default TemplatePanel