import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import API from "../services/api";
import Preview from "../component/Preview";
import { FiCopy, FiCheck} from "react-icons/fi";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

@keyframes fadeUp  { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn  { from{opacity:0} to{opacity:1} }
@keyframes pulse   { 0%,100%{opacity:1} 50%{opacity:0.2} }
@keyframes spin    { to{transform:rotate(360deg)} }
@keyframes tagPop  { 0%{transform:scale(0) rotate(-6deg);opacity:0} 70%{transform:scale(1.07) rotate(1deg);opacity:1} 100%{transform:scale(1) rotate(0)} }
@keyframes drift   { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 40%{transform:translate(28px,-20px) scale(1.05) rotate(6deg)} 70%{transform:translate(-20px,14px) scale(0.96) rotate(-4deg)} }
@keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
@keyframes slideIn { from{transform:translateX(-100%);opacity:0} to{transform:translateX(0);opacity:1} }

html, body, #root { height:100%; overflow:hidden; }

:root {
  --bg:        #0f172a;
  --purple:    #8b5cf6;
  --pink:      #ec4899;
  --blue:      #3b82f6;
  --cyan:      #06b6d4;
  --white:     #ffffff;
  --txt-2:     rgba(255,255,255,0.62);
  --txt-3:     rgba(255,255,255,0.38);
  --border:    rgba(255,255,255,0.09);
  --border-md: rgba(255,255,255,0.14);
  --glass:     rgba(255,255,255,0.05);
  --glass-hi:  rgba(255,255,255,0.08);
  --red:       #f15a52;
  --panel-w:   380px;
}

/* ── Shell ── */
.vb-root {
  height: 100dvh;
  display: flex;
  font-family: 'Outfit', sans-serif;
  background: var(--bg);
  position: relative;
  overflow: hidden;
  color: var(--white);
}

/* Blobs — behind everything */
.vb-blobs { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
.vb-blob  { position:absolute;border-radius:50%;filter:blur(90px);opacity:0.36;animation:drift var(--d,20s) ease-in-out infinite;animation-delay:var(--dl,0s); }
.bb1 { width:540px;height:540px;top:-160px;left:-70px; background:linear-gradient(135deg,var(--purple) 0%,var(--pink) 100%);--d:24s; }
.bb2 { width:400px;height:400px;bottom:-100px;right:8%; background:linear-gradient(135deg,var(--blue) 0%,var(--cyan) 100%);--d:21s;--dl:-6s; }
.bb3 { width:320px;height:320px;top:32%;right:3%;      background:radial-gradient(circle,var(--purple) 0%,transparent 70%);opacity:0.16;--d:27s;--dl:-9s; }

/* ══════════════════════════════
   LEFT PANEL — EDITOR
══════════════════════════════ */
.vb-editor {
  width: var(--panel-w);
  flex-shrink: 0;
  height: 100dvh;
  background: rgba(15,23,42,0.7);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border-right: 1px solid var(--border-md);
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 5;
  overflow: hidden;
  transition: width 0.3s cubic-bezier(0.4,0,0.2,1);
}

.vb-editor.collapsed { width: 0; min-width: 0; overflow: hidden; }

/* Editor topbar */
.vb-ed-top {
  flex-shrink: 0;
  height: 54px;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 20px;
  border-bottom: 1px solid var(--border);
  background: rgba(15,23,42,0.8);
}
.vb-ed-top-logo {
  display: flex; align-items: center; gap: 9px;
}
.vb-ed-logo-mark {
  width: 26px; height: 26px; border-radius: 7px;
  background: linear-gradient(135deg, var(--purple), var(--pink));
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.vb-ed-title {
  font-family: 'Syne', sans-serif;
  font-size: 13px; font-weight: 700;
  letter-spacing: 0.04em; text-transform: uppercase; color: var(--white);
}
.vb-ed-subtitle { font-size: 10.5px; color: var(--txt-2); font-weight: 300; }

/* Scrollable form body */
.vb-ed-body {
  flex: 1; overflow-y: auto; overflow-x: hidden;
  padding: 20px 18px 40px;
}
.vb-ed-body::-webkit-scrollbar { width: 3px; }
.vb-ed-body::-webkit-scrollbar-thumb { background: var(--border-md); border-radius: 2px; }

/* Save footer */
.vb-ed-foot {
  flex-shrink: 0;
  padding: 14px 18px;
  border-top: 1px solid var(--border);
  background: rgba(15,23,42,0.8);
  display: flex; gap: 8px;
}

/* ── Section label ── */
.vb-sec {
  font-size: 10px; font-weight: 600;
  letter-spacing: 0.13em; text-transform: uppercase;
  color: var(--txt-2);
  margin-top: 18px; margin-bottom: 8px;
  display: flex; align-items: center; gap: 8px;
  animation: fadeUp 0.4s ease both;
}
.vb-sec::after { content:''; flex:1; height:1px; background:var(--border); }
.vb-sec:first-child { margin-top: 0; }

/* ── Form controls ── */
.vb-field { margin-bottom: 10px; animation: fadeUp 0.4s ease both; }

.vb-label {
  display: block; font-size: 10.5px; font-weight: 500;
  letter-spacing: 0.07em; text-transform: uppercase;
  color: var(--white); margin-bottom: 6px;
}

.vb-input, .vb-textarea, .vb-select {
  width: 100%;
  border: 1px solid var(--border-md);
  border-radius: 10px;
  background: rgba(255,255,255,0.04);
  backdrop-filter: blur(6px);
  font-family: 'Outfit', sans-serif;
  font-size: 13.5px; font-weight: 400; color: var(--white);
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
  padding: 9px 12px;
  margin-bottom:15px;
}
.vb-input::placeholder, .vb-textarea::placeholder { color: rgba(255,255,255,0.25); }
.vb-input:focus, .vb-textarea:focus, .vb-select:focus {
  border-color: rgba(236,72,153,0.55); box-shadow: 0 0 0 3px rgba(236,72,153,0.14); background: rgba(255,255,255,0.06);
}
.vb-textarea { resize: vertical; min-height: 72px; line-height: 1.6; }
.vb-select {
  appearance: none; cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23ffffff' opacity='.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 11px center;
  background-color: rgba(255,255,255,0.04); padding-right: 28px;
}
.vb-select option { background: var(--bg); color: var(--white); }

/* Grid */
.vb-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

/* File upload */
.vb-file-label {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  width: 100%; height: 44px;
  border: 1.5px dashed var(--border-md); border-radius: 10px;
  background: rgba(255,255,255,0.03); cursor: pointer;
  font-size: 12px; font-weight: 500; color: var(--txt-2);
  letter-spacing: 0.04em;
  transition: border-color 0.15s, background 0.15s, color 0.15s;
}
.vb-file-label:hover { border-color: rgba(236,72,153,0.4); background: var(--glass); color: var(--white); }
.vb-file-input { display: none; }

/* Skill row */
.vb-skill-row { display: flex; gap: 6px; }
.vb-skill-row .vb-input { flex: 1; }
.vb-skill-row .vb-select { width: 118px; flex-shrink: 0; }

/* Tags */
.vb-tag-group { margin-bottom: 10px; }
.vb-tag-group-label {
  font-size: 9.5px; font-weight: 600; letter-spacing: 0.1em;
  text-transform: uppercase; color: var(--txt-2); margin-bottom: 5px;
}
.vb-tag-list { display: flex; flex-wrap: wrap; gap: 5px; }
.vb-tag {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 10px;
  background: var(--glass-hi); border: 1px solid var(--border-md);
  border-radius: 7px;
  font-size: 12px; font-weight: 400; color: var(--white);
  animation: tagPop 0.25s cubic-bezier(0.23,1,0.32,1) both;
}
.vb-tag-x {
  background: none; border: none; cursor: pointer;
  color: var(--txt-2); font-size: 11px; padding: 0; line-height: 1;
  transition: color 0.15s;
}
.vb-tag-x:hover { color: var(--red); }

/* Project items */
.vb-project-item {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 11px 13px; margin-bottom: 7px;
  background: rgba(255,255,255,0.03); border: 1px solid var(--border-md);
  border-left: 2px solid var(--pink); border-radius: 10px;
  animation: fadeUp 0.3s ease both;
}
.vb-project-body { flex: 1; min-width: 0; }
.vb-project-name { font-size: 13px; font-weight: 600; color: var(--white); margin-bottom: 2px; }
.vb-project-desc { font-size: 12px; color: var(--txt-2); font-weight: 300; line-height: 1.5; }

/* ── Buttons ── */
.vb-btn {
  height: 38px; padding: 0 16px;
  border-radius: 10px; border: none;
  font-family: 'Syne', sans-serif; font-size: 11.5px; font-weight: 600;
  letter-spacing: 0.06em; text-transform: uppercase;
  cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
  transition: transform 0.11s, box-shadow 0.14s, filter 0.14s, background 0.14s;
  white-space: nowrap; flex-shrink: 0;
}
.vb-btn-ghost {
  background: var(--glass); color: var(--white);
  border: 1px solid var(--border-md);
}
.vb-btn-ghost:hover { background: var(--glass-hi); box-shadow: 0 4px 14px -4px rgba(0,0,0,0.4); }
.vb-btn-dark { background: linear-gradient(135deg, var(--purple), var(--pink)); color: #fff; }
.vb-btn-dark:hover { transform: translateY(-1px); box-shadow: 0 8px 22px -6px rgba(236,72,153,0.5); filter: brightness(1.06); }
.vb-btn-dark:active { transform: translateY(0); box-shadow: none; }
.vb-btn-add {
  background: rgba(236,72,153,0.14); color: #f9a8d4;
  border: 1px solid rgba(236,72,153,0.25);
}
.vb-btn-add:hover { background: rgba(236,72,153,0.22); }
.vb-btn-save {
  flex: 1; height: 44px; font-size: 12.5px;
  background: linear-gradient(135deg, var(--purple), var(--pink)); color: #fff;
}
.vb-btn-save:hover { transform: translateY(-1px); box-shadow: 0 10px 26px -6px rgba(236,72,153,0.5); filter: brightness(1.06); }
.vb-btn-save:active { transform: translateY(0); box-shadow: none; }

.vb-btn-ring { width:17px;height:17px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center; }

.publish-overlay {
  position: fixed;
  inset: 0;
  background: rgba(2,6,15,0.8);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeIn 0.2s ease both;
}

@keyframes fadeIn { from{opacity:0} to{opacity:1} }
@keyframes scaleIn { from{opacity:0;transform:scale(0.95)} to{opacity:1;transform:scale(1)} }
.publish-overlay {
  position: fixed;
  inset: 0;
  background: rgba(2,6,15,0.8);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeIn 0.2s ease both;
}

@keyframes fadeIn { from{opacity:0} to{opacity:1} }
@keyframes scaleIn { from{opacity:0;transform:scale(0.95)} to{opacity:1;transform:scale(1)} }
@keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }

.publish-modal {
  width: 500px;
  max-width: 90%;
  background: rgba(15,23,42,0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-md);
  border-radius: 22px;
  padding: 34px 30px;
  text-align: center;
  box-shadow: 0 30px 70px -20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06);
  position: relative;
  overflow: hidden;
  animation: scaleIn 0.22s ease both;
  color: var(--white);
  font-family: 'Outfit', sans-serif;
}
.publish-modal::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--purple), var(--pink), var(--cyan), var(--purple));
  background-size: 200% 100%;
  animation: shimmer 3s linear infinite;
}

.publish-modal h2 {
  font-family: 'Syne', sans-serif;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.01em;
  margin-bottom: 6px;
}

.publish-modal p {
  font-size: 13.5px;
  color: var(--txt-2);
  font-weight: 300;
}

.publish-input {
  width: 100%;
  padding: 12px 14px;
  margin: 20px 0;
  border-radius: 11px;
  border: 1px solid var(--border-md);
  background: rgba(255,255,255,0.04);
  color: var(--white);
  font-family: 'Outfit', sans-serif;
  font-size: 13.5px;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
}
.publish-input:focus {
  border-color: rgba(236,72,153,0.55);
  box-shadow: 0 0 0 3px rgba(236,72,153,0.14);
  background: rgba(255,255,255,0.06);
}

/* ── Action row (Copy Link + View Portfolio) ── */
.publish-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.publish-actions button,
.publish-actions a {
  flex: 1;
  height: 42px;
  padding: 0 16px;
  border-radius: 10px;
  border: none;
  font-family: 'Syne', sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.11s, box-shadow 0.14s, filter 0.14s, background 0.14s;
}

.publish-actions button {
  background: var(--glass-hi);
  color: var(--white);
  border: 1px solid var(--border-md);
}
.publish-actions button:hover {
  background: rgba(255,255,255,0.12);
  box-shadow: 0 4px 14px -4px rgba(0,0,0,0.4);
}

.publish-actions a {
  background: linear-gradient(135deg, var(--purple), var(--pink));
  color: #fff;
}
.publish-actions a:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 22px -6px rgba(236,72,153,0.5);
  filter: brightness(1.06);
}

.publish-actions button:active,
.publish-actions a:active {
  transform: translateY(0) !important;
  box-shadow: none !important;
}
  .publish-link{
    display:flex;
    align-items:center;
    gap:10px;
}

.publish-link input{
    flex:1;
}

.publish-link{
    position: relative;
    width: 100%;
}

.publish-input{
    width: 100%;
    padding-right: 55px;   /* leave space for the icon */
}

.copy-btn{
    position: absolute;
    top: 50%;
    right: 10px;
    transform: translateY(-50%);
    z-index

    width: 34px;
    height: 34px;

    border: none;
    border-radius: 8px;

    display: flex;
    align-items: center;
    justify-content: center;

    background: transparent;
    color: rgba(255,255,255,0.7);

    cursor: pointer;
    transition: all .2s ease;
}

.copy-btn:hover{
    background: rgba(48, 12, 12, 0.09);
    color: white;
}

/* ── Bottom "Go To Dashboard" button ── */
.publish-modal > button:last-child {
  width: 100%;
  height: 44px;
  margin-top: 18px;
  border: 1px solid var(--border-md);
  border-radius: 11px;
  background: transparent;
  color: var(--txt-2);
  font-family: 'Syne', sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.13s, color 0.13s, border-color 0.13s;
}
.publish-modal > button:last-child:hover {
  background: var(--glass);
  color: var(--white);
}
`;


function Builder() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [portfolioId, setPortfolioId] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [profilePreview, setProfilePreview] = useState(false);
  const [title,        setTitle]        = useState("");
  const [subtitle,     setSubtitle]     = useState("");
  const [description,  setDescription]  = useState("");
  const [location,     setLocation]     = useState("");
  const [image,        setImage]        = useState(null);
  const [imageName,    setImageName]    = useState("");
  const [resume,       setResume]       = useState(null);
  const [education,    setEducation]    = useState([
    {
        degree:"",
        field:"",
        institute:"",
        location:"",
        startYear:"",
        endYear:"",
        cgpa:""
    }
  ]);
  const [experience,   setExperience]   = useState([
    {
      company:"",
      role:"",
      location:"",
      startDate:"",
      endDate:"",
      description:""
    }
  ]);
  const [achievements, setAchievements] = useState([
    {title:"", description:""}
  ]);
  const [careerObjective, setCareerObjective] = useState("");
  const [contact,      setContact]      = useState({ email:"", phone:"", github:"", linkedin:"" });
  const [skills,       setSkills]       = useState({ technical:[], nonTechnical:[], tools:[] });
  const [skillInput,   setSkillInput]   = useState("");
  const [skillType,    setSkillType]    = useState("technical");
  const [projects,     setProjects]     = useState([]);
  const [projectName,  setProjectName]  = useState("");
  const [projectDesc,  setProjectDesc]  = useState("");
  const [projectLink,  setProjectLink]  = useState("");
  const [template,     setTemplate]     = useState("neo");
  const [livePreview,  setLivePreview]  = useState(true);
  const [saving,       setSaving]       = useState(false);
  const [certifications, setCertifications] = useState(""); 
  const [languages, setLanguages] = useState("");
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [portfolioLink, setPortfolioLink] = useState("");
  const [copied, setCopied] = useState("");

  /* load template from URL */
  useEffect(() => {
    const t = searchParams.get("template");
    if (t) setTemplate(t);
  }, [searchParams]);

  /* load portfolio if editing */
  useEffect(() => {
    if (!id) return;
    const load = async () => {
      const res = await API.get("/portfolio/my-portfolio");
      const p = res.data.find(p => p._id === id);
      if (!p) return;
      setTitle(p.title);
      setDescription(p.description);
      setSkills(p.skills);
      setProjects(p.projects);
      setTemplate(p.template);
    };
    load();
  }, [id]);

  const addSkill = () => {
    if (!skillInput.trim()) return;
    setSkills(prev => ({ ...prev, [skillType]: [...prev[skillType], skillInput.trim()] }));
    setSkillInput("");
  };
  const removeSkill = (type, i) => setSkills(prev => ({ ...prev, [type]: prev[type].filter((_,idx) => idx !== i) }));

  const addProject = () => {
    if (!projectName.trim() || !projectDesc.trim()) return;
    setProjects(prev => [...prev, { name: projectName.trim(), description: projectDesc.trim() }]);
    setProjectName(""); setProjectDesc("");
  };
  const removeProject = i => setProjects(prev => prev.filter((_,idx) => idx !== i));

  const handleSave = async () => {
    setSaving(true);
    const formData = new FormData();
    formData.append("title",        title);
    formData.append("description",  description);
    formData.append("location",     location);
    formData.append("template",     template);
    formData.append("skills",       JSON.stringify(skills));
    formData.append("projects",     JSON.stringify(projects));
    formData.append("contact",      JSON.stringify(contact));
    formData.append("education",    JSON.stringify(education));
    formData.append("experience",   JSON.stringify(experience));
    formData.append("careerObjective", careerObjective);
    formData.append("achievements", JSON.stringify(achievements));
    if (profileImage) formData.append("profileImage", profileImage);
    if (resume) formData.append("resume",resume);
    try {
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }
      let res;
      if (id){ 
        res = await API.put(`/portfolio/update/${id}`, formData);
    }else{   
         res = await API.post("/portfolio/create",      formData);
    }
      const portfolioLink = `${window.location.origin}/portfolio/${res.data._id}`;
      
      console.log(res.data);
      setPortfolioId(res.data._id);
      setPortfolioLink(portfolioLink);
      setShowPublishModal(true);
    } catch (err) {
      console.error(err.response?.data);
      console.log(err);
      alert(err.response?.data?.error || "Save failed — please try again.");
    } finally {   
      setSaving(false);
    }
  };
  
  const handleGenerateResume = async (portfolioId) => {
    try {
      console.log("portfolioId:", portfolioId);
       const res = await API.post(`/resume/generate/${portfolioId}`);
       navigate(`/resume/edit/${res.data.resume._id}`)
    } catch (error) {
      console.log(error)
    }
  };

  const copyLink = async()=> {
    await navigator.clipboard.writeText(portfolioLink);
    setCopied(true);
    setTimeout(() => {
        setCopied(false);
    }, 2000);
  }

  /* ── Icon helpers ── */
  const ArrowRight   = () => <svg width="9"  height="9"  viewBox="0 0 10 10" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 5h6M5 2l3 3-3 3"/></svg>;
  const PlusIcon     = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>;
  const UploadIcon   = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>;
  const SpinIcon     = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{animation:"spin 0.7s linear infinite"}}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>;

  return (
    <>
      <style>{css}</style>
      <div className="vb-root">

        {/* Blobs */}
        <div className="vb-blobs" aria-hidden="true">
          <div className="vb-blob bb1"/><div className="vb-blob bb2"/><div className="vb-blob bb3"/>
        </div>

        {/* ══════════════════════════════
            LEFT — EDITOR
        ══════════════════════════════ */}
        <div className={`vb-editor${livePreview ? "" : " collapsed"}`}>

          {/* Editor top bar */}
          <div className="vb-ed-top">
            <div className="vb-ed-top-logo">
              <div className="vb-ed-logo-mark">
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="1" width="5" height="5" fill="white"/>
                  <rect x="8" y="1" width="5" height="5" fill="white" opacity="0.42"/>
                  <rect x="1" y="8" width="5" height="5" fill="white" opacity="0.42"/>
                  <rect x="8" y="8" width="5" height="5" fill="white"/>
                </svg>
              </div>
              <div>
                <div className="vb-ed-title">{isEdit ? "Edit Folio" : "New Folio"}</div>
                <div className="vb-ed-subtitle">{isEdit ? "Update your portfolio" : "Build your portfolio"}</div>
              </div>
            </div>
            <button
              className="vb-btn vb-btn-ghost"
              style={{ height:32,padding:"0 12px",fontSize:11 }}
              onClick={() => navigate("/dashboard")}
            >← Back</button>
          </div>

          {/* Scrollable form */}
          <div className="vb-ed-body">

            {/* ── Portrait ── */}
            <div className="vb-sec" style={{animationDelay:"0.05s"}}>Portrait</div>
            <div className="vb-field" style={{animationDelay:"0.08s"}}>
              <label className="vb-file-label">
                <UploadIcon/>
                {imageName ? imageName : "Upload profile photo"}
                <input className="vb-file-input" type="file" accept="image/*"
                  onChange={e => { 
                    const file = (e.target.files[0]);
                    setProfileImage(file); 
                    setImageName(file?.name || "");

                    if(file){
                      setProfilePreview(URL.createObjectURL(file));
                    }
                   }}/>
              </label>
            </div>

             {/* ── Resume upload ── */}
            <div className="vb-sec" style={{animationDelay:"0.5s"}}>Résumé</div>
            <div className="vb-field" style={{animationDelay:"0.52s"}}>
              <label className="vb-file-label">
                <UploadIcon/>
                {resume ? resume.name : "Upload résumé (PDF / DOC)"}
                <input className="vb-file-input" type="file" accept=".pdf,.doc,.docx"
                  onChange={e=>setResume(e.target.files[0])}/>
              </label>
            </div>

            {/* ── Identity ── */}
            <div className="vb-sec" style={{animationDelay:"0.1s"}}>Identity</div>
            <div className="vb-field" style={{animationDelay:"0.12s"}}>
              <label className="vb-label">Full Name</label>
              <input className="vb-input" placeholder="Jane Smith" value={title} onChange={e=>setTitle(e.target.value)}/>
            </div>
            <div className="vb-field" style={{animationDelay:"0.14s"}}>
              <label className="vb-label">Bio / Summary</label>
              <textarea className="vb-textarea" placeholder="A short professional bio…" value={description} onChange={e=>setDescription(e.target.value)}/>
            </div>
            <div className="vb-field" style={{animationDelay:"0.16s"}}>
              <label className="vb-label">Location</label>
              <input className="vb-input" placeholder="City, Country" value={location} onChange={e=>setLocation(e.target.value)}/>
            </div>

            {/* ── Contact ── */}
            <div className="vb-sec" style={{animationDelay:"0.18s"}}>Contact</div>
            <div className="vb-grid-2" style={{gap:8,marginBottom:10}}>
              {[
                {ph:"Email",    k:"email"},
                {ph:"Phone",    k:"phone"},
                {ph:"GitHub",   k:"github"},
                {ph:"LinkedIn", k:"linkedin"},
              ].map(({ph,k})=>(
                <div key={k} className="vb-field" style={{marginBottom:0}}>
                  <input className="vb-input" placeholder={ph}
                    value={contact[k]} onChange={e=>setContact(c=>({...c,[k]:e.target.value}))}/>
                </div>
              ))}
            </div>

            {/* ── Skills ── */}
            <div className="vb-sec" style={{animationDelay:"0.22s"}}>Skills</div>
            <div className="vb-field" style={{animationDelay:"0.24s"}}>
              <div className="vb-skill-row" style={{marginBottom:8}}>
                <input className="vb-input" placeholder="Add a skill…"
                  value={skillInput} onChange={e=>setSkillInput(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&addSkill()}/>
                <select className="vb-select" value={skillType} onChange={e=>setSkillType(e.target.value)}>
                  <option value="technical">Technical</option>
                  <option value="nonTechnical">Soft Skills</option>
                  <option value="tools">Tools</option>
                </select>
                <button className="vb-btn vb-btn-add" onClick={addSkill}><PlusIcon/></button>
              </div>
              {["technical","nonTechnical","tools"].map(type=>
                skills[type]?.length > 0 ? (
                  <div key={type} className="vb-tag-group">
                    <div className="vb-tag-group-label">
                      {type==="nonTechnical"?"Soft Skills":type.charAt(0).toUpperCase()+type.slice(1)}
                    </div>
                    <div className="vb-tag-list">
                      {skills[type].map((s,i)=>(
                        <span key={i} className="vb-tag" style={{animationDelay:`${i*0.05}s`}}>
                          {s}
                          <button className="vb-tag-x" onClick={()=>removeSkill(type,i)}>✕</button>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null
              )}
            </div>

            {/* ── Projects ── */}
            <div className="vb-sec" style={{animationDelay:"0.28s"}}>Projects</div>
            <div className="vb-field" style={{animationDelay:"0.3s"}}>
              <label className="vb-label">Project Title</label>
              <input className="vb-input" placeholder="My Awesome Project" value={projectName} onChange={e=>setProjectName(e.target.value)}/>
            </div>
            <div className="vb-field" style={{animationDelay:"0.32s"}}>
              <label className="vb-label">Description</label>
              <textarea className="vb-textarea" style={{minHeight:60}} placeholder="What did you build?" value={projectDesc} onChange={e=>setProjectDesc(e.target.value)}/>
            </div>
            <div className="vb-field" style={{animationDelay:"0.32s"}}>
              <label className="vb-label">Github</label>
              <input className="vb-input" placeholder="Add your github link" value={projectLink} onChange={e=>setProjectLink(e.target.value)}/>
            </div>
            <button className="vb-btn vb-btn-add" style={{marginBottom:12}} onClick={addProject}>
              <PlusIcon/> Add Project
            </button>
            {projects.map((p,i)=>(
              <div key={i} className="vb-project-item">
                <div className="vb-project-body">
                  <div className="vb-project-name">{p.name}</div>
                  <div className="vb-project-desc">{p.description}</div>
                </div>
                <button className="vb-tag-x" style={{fontSize:14,marginTop:2}} onClick={()=>removeProject(i)}>✕</button>
              </div>
            ))}

            {/* ── Education ── */}

            
            
            <div className="vb-sec" style={{animationDelay:"0.36s"}}>Education</div>
            <div className="vb-field" style={{animationDelay:"0.38s"}}>

             {education.map((edu,index)=>(
              <div key={index} >
                <label className="vb-label">Degree</label>
                <input
                 className="vb-input" 
                  placeholder="Ex: Bachelor of Technology in Computer Science"
                  value={edu.degree}
                  onChange={(e)=>{
                    const updated = [...education];
                    updated[index].degree = e.target.value;
                    setEducation(updated)
                  }}
                />
                <label className="vb-label">Field</label>
                <input
                className="vb-input"
                  placeholder="Ex: Computer Science and Engineering"
                  value={edu.field}
                  onChange={(e)=>{
                    const updated = [...education];
                    updated[index].field = e.target.value;
                    setEducation(updated)
                  }}
                />

                <label className="vb-label">Institute</label>
                <input
                className="vb-input"
                  placeholder="Ex: Massachusetts Institute of Technology (MIT)"
                  value={edu.institute}
                  onChange={(e)=>{
                    const updated = [...education];
                    updated[index].institute = e.target.value;
                    setEducation(updated)
                  }}
                />
                <label className="vb-label">Location</label>
                <input
                className="vb-input"
                  placeholder="Ex: Boston, Massachusetts"
                  value={edu.location}
                  onChange={(e)=>{
                    const updated = [...education];
                    updated[index].location = e.target.value;
                    setEducation(updated)
                  }}
                />
                <label className="vb-label">Year</label> 
                <div className="vb-grid-2">
                <input
                className="vb-input"
                  placeholder="Start Year"
                  value={edu.startYear}
                  onChange={(e)=>{
                    const updated = [...education];
                    updated[index].startYear = e.target.value;
                    setEducation(updated)
                  }}
                />
                <input
                className="vb-input"
                  placeholder="End Year"
                  value={edu.endYear}
                  onChange={(e)=>{
                    const updated = [...education];
                    updated[index].endYear = e.target.value;
                    setEducation(updated)
                  }}
                />
                </div>
                <label className="vb-label">CGPA</label> 
                <input
                className="vb-input"
                  placeholder="Ex: 8.5"
                  value={edu.cgpa}
                  onChange={(e)=>{
                    const updated = [...education];
                    updated[index].cgpa = e.target.value;
                    setEducation(updated)
                  }}
                />

              </div>
            ))}
            </div>
            <button className="vb-btn vb-btn-add" style={{marginBottom:12}}
              onClick={()=>
                setEducation([
                  ...education,
                  {
                    degree:"",
                    field:"",
                    institute:"",
                    location:"",
                    startYear:"",
                    endYear:"",
                    cgpa:""
                  }
                ])
              }
            >
              + Add Education
            </button>

            {/* ── Experience ── */}
            <div className="vb-sec" style={{animationDelay:"0.4s"}}>Experience</div>
            <div className="vb-field" style={{animationDelay:"0.42s"}}>
              {experience.map((exp,index)=>(
              <div key={index} >
                <label className="vb-label">Company</label> 
                <input
                 className="vb-input" 
                  placeholder="Ex: Google LLC"
                  value={exp.company}
                  onChange={(e)=>{
                    const updated = [...experience];
                    updated[index].company = e.target.value;
                    setExperience(updated)
                  }}
                />
                <label className="vb-label">Role</label> 
                <input
                className="vb-input"
                  placeholder="Ex: Software Engineer"
                  value={exp.role}
                  onChange={(e)=>{
                    const updated = [...experience];
                    updated[index].role = e.target.value;
                    setExperience(updated)
                  }}
                />
                <label className="vb-label">Location</label> 
                <input
                className="vb-input"
                  placeholder="Ex: San Francisco, California"
                  value={exp.location}
                  onChange={(e)=>{
                    const updated = [...experience];
                    updated[index].location = e.target.value;
                    setExperience(updated)
                  }}
                />
                <label className="vb-label">Year</label> 
                <div className="vb-grid-2">
                <input
                className="vb-input"
                  placeholder="Start Year"
                  value={exp.startYear}
                  onChange={(e)=>{
                    const updated = [...experience];
                    updated[index].startYear = e.target.value;
                    setExperience(updated)
                  }}
                />

                <input
                className="vb-input"
                  placeholder="End Year"
                  value={exp.endYear}
                  onChange={(e)=>{
                    const updated = [...experience];
                    updated[index].endYear = e.target.value;
                    setExperience(updated)
                  }}
                />
                </div>
                <label className="vb-label">Description</label> 
                <textarea
                  className="vb-textarea"
                  style={{ minHeight: 80 }}
                  placeholder="Ex: Developed and optimized RESTful APIs using Node.js, reducing latency by 15%."
                  value={exp.description}
                  onChange={(e)=>{
                    const updated = [...experience];
                    updated[index].description = e.target.value;
                    setExperience(updated)
                  }}
                />
              </div>
            ))}
            </div>
            <button className="vb-btn vb-btn-add" style={{marginBottom:12}}
              onClick={()=>
                setExperience([
                  ...experience,
                  {
                    company:"",
                    role:"",
                    location:"",
                    startDate:"",
                    endDate:"",
                    description:""
                  }
                ])
              }
            >
              + Add Experience
            </button>

                        {/* ── Career Objective ── */}
            <div className="vb-sec">Career Objective</div>

            <div className="vb-field">
              <textarea
                className="vb-textarea"
                style={{ minHeight: 80 }}
                placeholder="Tell employers about your career goals and what you're looking for..."
                value={careerObjective}
                onChange={(e) => setCareerObjective(e.target.value)}
              />
            </div>

            {/* ── Achievements ── */}
            <div className="vb-sec" style={{animationDelay:"0.44s"}}>Achievements</div>
            <div className="vb-field" style={{animationDelay:"0.46s"}}>
              {achievements.map((a, i)=>(

              <div key={i}>
               <label className="vb-label">Title</label> 
                <input
                  className="vb-input"
                  placeholder="Got a certificate"
                  value={a.title}
                  onChange={(e)=>{
                    const updated = [...achievements];
                    updated[i].title = e.target.value;
                    setAchievements(updated)
                  }}
                />

                <label className="vb-label">Description</label> 
                <textarea
                  className="vb-textarea"
                  style={{ minHeight: 80 }}
                  placeholder="Got a certificate"
                  value={a.description}
                  onChange={(e)=>{
                    const updated = [...achievements];
                    updated[i].description = e.target.value;
                    setAchievements(updated)
                  }}
                />
              </div>

              
            ))}
            </div>
            <button className="vb-btn vb-btn-add" style={{marginBottom:12}}
              onClick={()=>
                setAchievements([
                  ...achievements,
                  {
                    title:"", 
                    description:""
                  }
                ])
              }
            >
              + Add Achievements
            </button>

             {/* -- certifications -- */}
            <div className="vb-sec" style={{animationDelay:"0.48s"}}>Certifications</div>
            <div className="vb-field" style={{animationDelay:"0.5s"}}>
              <textarea className="vb-textarea" style={{minHeight:60}} placeholder="List your certifications, courses, or training programs…" value={certifications} onChange={e=>setCertifications(e.target.value)}/>
            </div>
            {/* -- languages -- */}
            <div className="vb-sec" style={{animationDelay:"0.52s"}}>Languages</div>
            <div className="vb-field" style={{animationDelay:"0.54s"}}>
              <textarea className="vb-textarea" style={{minHeight:60}} placeholder="List the languages you speak and your proficiency level…" value={languages} onChange={e=>setLanguages(e.target.value)}/>
            </div>
          </div>
          {/* Save footer */}
          <div className="vb-ed-foot">
            <button className="vb-btn vb-btn-save" onClick={handleSave} disabled={saving}>
              {saving ? <><SpinIcon/> Saving…</> : <>{isEdit?"Update Portfolio":"Publish Portfolio"}<div className="vb-btn-ring"><ArrowRight/></div></>}
            </button>
          </div>
        </div>
        <Preview
              portfolioId = {portfolioId}
              template={template}
              setTemplate={setTemplate}
              livePreview={livePreview}
              setLivePreview={setLivePreview}
              profileImage={profilePreview}
              title={title}
              description={description}
              location={location}
              skills={skills}
              projects={projects}
              contact={contact}
              education={education}
              experience={experience}
              careerObjective={careerObjective}
              achievements={achievements}
              certifications={certifications}
              languages={languages}
              resume={resume}
            />  
      </div>
      {showPublishModal && (
        <div className="publish-overlay">
          <div className="publish-modal">
            <h2>🎉 Portfolio Published!</h2>
            <p>Your portfolio is now live</p>
            <div className="publish-link">
            <input
              className="vb-input publish-input"
              value={portfolioLink}
              readOnly
            />

            <button
              className="copy-btn"
              onClick={copyLink}
            >
              {copied ? <FiCheck /> : <FiCopy />}
            </button>
          </div>
             
             <div className="publish-actions">
              <button
                className="vb-btn vb-btn-ghost"
                onClick={()=>handleGenerateResume(portfolioId)}
              >
                Generate Resume
              </button>

              <a href={portfolioLink}
              target="_blank"
              rel="noreferrer">
                view Portfolio
              </a>
             </div>
              
              <button
                onClick={()=>{
                  setShowPublishModal(false);
                  navigate("/dashboard");
                }}
              >
                Go To Dashboard
              </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Builder;