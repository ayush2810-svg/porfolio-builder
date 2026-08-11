import { useEffect, useRef, useState } from "react";

function Neo(props) {
  console.log("Neo Props:", props);
  const canvasRef = useRef(null);
  const preview = props.preview;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];

    function resize() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
      particles = Array.from({ length: 50 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        vy: Math.random() * 0.25 + 0.05,
        o: Math.random() * 0.5 + 0.1,
      }));
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168,130,255,${p.o})`;
        ctx.fill();
        p.y -= p.vy;
        if (p.y < 0) p.y = canvas.height;
      });
      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const contactMap = [
    ["Email", props.contact?.email],
    ["Phone", props.contact?.phone],
    ["GitHub", props.contact?.github],
    ["LinkedIn", props.contact?.linkedin],
  ].filter(([, v]) => v);

  const achList = Array.isArray(props.achievements)
    ? props.achievements
    : props.achievements
    ? [props.achievements]
    : [];

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const firstName = props.title ? props.title.split(" ")[0] : "Your";
  const restName = props.title ? props.title.split(" ").slice(1).join(" ") : "Name";

  // --- Resume upload / download logic ---
  const resumeUrl =  props.resume;
  const resumeName = "resume.pdf";
  const hasResume = Boolean(resumeUrl);

  const handleResumeDownload = () => {
    if (!resumeUrl) return;
    const a = document.createElement("a");
    a.href = resumeUrl;
    a.download = resumeName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Syne:wght@500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .neo-root{
          font-family:'Outfit',sans-serif;
          background:radial-gradient(120% 100% at 15% 0%,
              #2a1257 0%,
              #160a33 35%,
              #0b0620 65%,
              #060414 100%);
          color:#e9e6f5;
          position:relative;
          overflow:hidden;
      }
        .neo-particles { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }

        .neo-orb { position: absolute; border-radius: 50%; filter: blur(2px); pointer-events: none; z-index: 0; }
        .neo-orb-1 { width: 180px; height: 180px; top: 8%; right: 8%; background: radial-gradient(circle at 35% 30%, rgba(140,110,255,0.55), rgba(80,40,200,0.05) 70%); }
        .neo-orb-2 { width: 130px; height: 130px; top: 38%; right: 22%; background: radial-gradient(circle at 35% 30%, rgba(255,120,200,0.4), rgba(150,60,200,0.04) 70%); border: 1px solid rgba(255,255,255,0.08); }
        .neo-orb-3 { width: 90px; height: 90px; top: 18%; left: 4%; background: radial-gradient(circle at 35% 30%, rgba(110,170,255,0.4), rgba(60,80,200,0.03) 70%); }
        .neo-orb-4 { width: 220px; height: 220px; bottom: -60px; left: 50%; background: radial-gradient(circle at 35% 30%, rgba(120,90,255,0.25), transparent 70%); }

        .neo-nav { position: sticky; top: 0; left: 0; right: 0; z-index: 10; background: rgba(10,6,28,0.55); backdrop-filter: blur(14px); border-bottom: 1px solid rgba(255,255,255,0.07); display: flex; align-items: center; justify-content: space-between; padding: 0 48px; height: 76px; }
        .neo-brand { display: flex; align-items: center; gap: 10px; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; color: #fff; letter-spacing: 0.5px; }
        .neo-brand-icon { width: 30px; height: 30px; border-radius: 9px; background: linear-gradient(135deg, #7c5cff, #c668ff); display: flex; align-items: center; justify-content: center; font-size: 15px; box-shadow: 0 0 18px rgba(140,100,255,0.5); }
        .neo-nav-links { display: flex; gap: 36px; }
        .neo-nav-links a { font-size: 14px; font-weight: 500; color: #cfc8ea; opacity: 0.75; letter-spacing: 0.2px; text-decoration: none; cursor: pointer; transition: opacity 0.2s, color 0.2s; }
        .neo-nav-links a:hover { opacity: 1; color: #fff; }
        .neo-nav-cta { font-size: 13px; font-weight: 600; padding: 10px 22px; border-radius: 999px; background: #fff; color: #18102f; border: none; cursor: pointer; white-space: nowrap; }
        @media (max-width: 760px) { .neo-nav-links { display: none; } }

        .neo-inner { position: relative; z-index: 1; padding: 110px 48px 70px; max-width: 980px; margin: 0 auto; }
        section { position: relative; margin-bottom: 90px; }

        .neo-hero-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500; color: #c9b8ff; background: rgba(140,100,255,0.12); border: 1px solid rgba(160,120,255,0.25); padding: 6px 16px; border-radius: 999px; margin-bottom: 28px; letter-spacing: 0.3px; }
        .neo-hero-tag .dot { width: 6px; height: 6px; border-radius: 50%; background: #b388ff; box-shadow: 0 0 8px #b388ff; }

        .neo-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: clamp(42px, 6.4vw, 72px); line-height: 1.08; color: #fff; letter-spacing: -1px; margin-bottom: 22px; max-width: 680px; }
        .neo-name .accent { background: linear-gradient(135deg, #b388ff, #ff8fd6); -webkit-background-clip: text; background-clip: text; color: transparent; }

        .neo-desc { font-size: 17px; color: #c6c0de; opacity: 0.85; line-height: 1.7; max-width: 480px; margin-bottom: 8px; font-weight: 300; }
        .neo-loc { font-size: 13px; color: #9b93c0; opacity: 0.7; margin-top: 14px; letter-spacing: 0.3px; }

        .neo-hero-actions { display: flex; gap: 14px; margin-top: 34px; flex-wrap: wrap; align-items: center; }
        .btn-primary { font-size: 14px; font-weight: 600; padding: 14px 28px; border-radius: 999px; background: #fff; color: #18102f; border: none; cursor: pointer; transition: transform 0.15s, box-shadow 0.15s; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(255,255,255,0.15); }
        .btn-ghost { font-size: 14px; font-weight: 600; padding: 14px 28px; border-radius: 999px; background: transparent; color: #fff; border: 1px solid rgba(255,255,255,0.25); cursor: pointer; transition: border-color 0.15s, background 0.15s; }
        .btn-ghost:hover { border-color: rgba(255,255,255,0.6); background: rgba(255,255,255,0.05); }
        .btn-icon { display: inline-flex; align-items: center; gap: 8px; }

        .neo-profile-wrap { position: relative; width: 230px; height: 280px; margin-top: 10px; }
        .neo-profile-blob { position: absolute; top: -18px; right: -18px; width: 100%; height: 100%; border-radius: 28px; background: linear-gradient(135deg, #8c5cff, #ff7fd1); z-index: 0; }
        .neo-profile-img { position: relative; z-index: 1; width: 100%; height: 100%; object-fit: cover; border-radius: 24px; filter: saturate(1.05); display: block; }

        .neo-hero-grid { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; flex-wrap: wrap; }

        .glass-card { background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 28px; backdrop-filter: blur(10px); }

        .section-label { font-size: 12px; font-weight: 600; letter-spacing: 2.5px; color: #b388ff; text-transform: uppercase; margin-bottom: 10px; }
        .section-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 32px; color: #fff; letter-spacing: -0.5px; margin: 0 0 30px; }

        .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; }
        .contact-item { border-radius: 16px; padding: 18px 20px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); transition: border-color 0.2s, background 0.2s; }
        .contact-item:hover { border-color: rgba(179,136,255,0.4); background: rgba(179,136,255,0.06); }
        .c-key { font-size: 11px; color: #b388ff; opacity: 0.85; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 6px; font-weight: 600; }
        .c-val { font-size: 14px; color: #e9e6f5; word-break: break-all; }

        .skills-group { margin-bottom: 30px; }
        .skills-group-title { font-size: 12px; letter-spacing: 1.5px; color: #9b93c0; text-transform: uppercase; margin-bottom: 14px; font-weight: 600; }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 10px; }
        .skill-tag { font-size: 13px; font-weight: 500; padding: 9px 18px; border-radius: 999px; color: #e9e6f5; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); cursor: default; transition: background 0.2s, border-color 0.2s, transform 0.15s; }
        .skill-tag:hover { background: linear-gradient(135deg, rgba(140,92,255,0.25), rgba(255,127,209,0.18)); border-color: rgba(179,136,255,0.5); transform: translateY(-2px); }

        .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
        .project-card { border-radius: 18px; padding: 24px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); transition: background 0.2s, border-color 0.2s, transform 0.2s; cursor: default; }
        .project-card:hover { background: rgba(255,255,255,0.07); border-color: rgba(179,136,255,0.35); transform: translateY(-4px); }
        .project-idx { font-size: 12px; font-weight: 700; color: #b388ff; opacity: 0.7; letter-spacing: 1px; margin-bottom: 12px; }
        .project-name { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 700; color: #fff; margin-bottom: 6px; }
        .project-role { font-size: 12.5px; color: #b388ff; opacity: 0.85; margin-bottom: 4px; font-weight: 500; }
        .project-duration { font-size: 12px; color: #9b93c0; opacity: 0.7; margin-bottom: 12px; }
        .project-desc { font-size: 14px; color: #c6c0de; opacity: 0.75; line-height: 1.65; font-weight: 300; margin-bottom: 10px; }
        .project-tech { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
        .project-tech span { font-size: 11px; padding: 4px 10px; border-radius: 999px; background: rgba(179,136,255,0.12); border: 1px solid rgba(179,136,255,0.25); color: #d6c9ff; }
        .project-features { list-style: none; padding: 0; margin-bottom: 10px; }
        .project-features li { font-size: 13px; color: #c6c0de; opacity: 0.8; padding: 3px 0; display: flex; gap: 8px; }
        .project-features li::before { content: '–'; color: #b388ff; flex-shrink: 0; }
        .project-links { display: flex; gap: 14px; margin-top: 8px; }
        .project-links a { font-size: 12.5px; color: #b388ff; text-decoration: none; font-weight: 600; }
        .project-links a:hover { color: #fff; }

        .edu-exp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .edu-exp-block { border-radius: 16px; padding: 22px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); }
        .edu-exp-block h4 { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 4px; }
        .edu-exp-sub { font-size: 13.5px; color: #b388ff; font-weight: 500; margin-bottom: 2px; }
        .edu-exp-meta { font-size: 12.5px; color: #9b93c0; opacity: 0.75; margin-bottom: 10px; display: flex; gap: 10px; flex-wrap: wrap; }
        .edu-exp-block p { font-size: 14.5px; color: #c6c0de; opacity: 0.85; line-height: 1.75; white-space: pre-line; font-weight: 300; }
        .edu-exp-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
        .edu-exp-tags span { font-size: 11px; padding: 4px 10px; border-radius: 999px; background: rgba(179,136,255,0.12); border: 1px solid rgba(179,136,255,0.25); color: #d6c9ff; }
        .edu-exp-bullets { list-style: none; padding: 0; margin-top: 8px; }
        .edu-exp-bullets li { font-size: 13.5px; color: #c6c0de; opacity: 0.85; padding: 3px 0; display: flex; gap: 8px; }
        .edu-exp-bullets li::before { content: '✦'; font-size: 10px; color: #b388ff; margin-top: 3px; flex-shrink: 0; }
        .badge-current { font-size: 10.5px; font-weight: 700; letter-spacing: 0.5px; padding: 3px 9px; border-radius: 999px; background: rgba(140,255,170,0.12); border: 1px solid rgba(140,255,170,0.3); color: #8cffaa; text-transform: uppercase; }

        .achievements-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 2px; }
        .achievements-list li { font-size: 15px; color: #d9d4ec; opacity: 0.9; padding: 16px 4px; border-bottom: 1px solid rgba(255,255,255,0.07); display: flex; align-items: flex-start; gap: 14px; font-weight: 300; }
        .achievements-list li:last-child { border-bottom: none; }
        .achievements-list li::before { content: '✦'; font-size: 13px; color: #b388ff; margin-top: 2px; flex-shrink: 0; }

        .body-text { font-size: 15px; color: #c6c0de; opacity: 0.85; line-height: 1.8; font-weight: 300; white-space: pre-line; }

        .resume-box { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
        .resume-info { display: flex; align-items: center; gap: 16px; }
        .resume-icon { width: 52px; height: 52px; border-radius: 14px; background: linear-gradient(135deg, #7c5cff, #c668ff); display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; box-shadow: 0 0 18px rgba(140,100,255,0.35); }
        .resume-filename { font-size: 14.5px; color: #fff; font-weight: 600; margin-bottom: 3px; word-break: break-all; }
        .resume-sub { font-size: 12.5px; color: #9b93c0; opacity: 0.8; }
        .resume-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .resume-empty { font-size: 14.5px; color: #9b93c0; opacity: 0.8; }
        input[type="file"] { display: none; }

        @media (max-width: 700px) {
          .edu-exp-grid { grid-template-columns: 1fr; }
          .neo-nav { padding: 0 22px; }
          .neo-inner { padding: 90px 22px 40px; }
          .neo-hero-grid { flex-direction: column; align-items: flex-start; }
          .resume-box { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="  neo-root" 
      style={  preview
            ?{}:{
                width: "1550px",
                minHeight: "400vh",
            } 
            }>
        {!preview && (
          <canvas ref={canvasRef} className="neo-particles" />
        )}
        <div className="neo-orb neo-orb-1" />
        <div className="neo-orb neo-orb-2" />
        <div className="neo-orb neo-orb-3" />
        <div className="neo-orb neo-orb-4" />

        {!preview && (
          <nav className="neo-nav">
          <div className="neo-brand">
            <span className="neo-brand-icon">✦</span>
            {firstName}
          </div>
          <div className="neo-nav-links">
            {["hero", "contact", "skills", "projects", "background", "resume", "achievements"].map((s) => (
              <a key={s} onClick={() => scrollTo(s)}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            ))}
          </div>
          <button
            className="neo-nav-cta"
            onClick={() => (hasResume ? handleResumeDownload() : scrollTo("contact"))}
          >
            {hasResume ? "Download CV" : "Get in touch"}
          </button>
          </nav>
        )}
        <div className="neo-inner"
        style={
        preview
            ? {
                padding: 25,
            }
            : {}
    }>

          {/* HERO */}
          <section id="hero">
            <div className="neo-hero-grid">
              <div style={{ flex: "1 1 420px" }}>
                <div className="neo-hero-tag"><span className="dot" /> Available for new projects</div>
                <h1 className="neo-name">
                  I'm {firstName}{restName ? <> <span className="accent">{restName}</span></> : null}
                  {!restName && ","}
                </h1>
                <p className="neo-desc">{props.description}</p>
                {props.location && <p className="neo-loc">📍 {props.location}</p>}
                <div className="neo-hero-actions">
                  <button className="btn-primary" onClick={() => scrollTo("projects")}>View work</button>
                  {hasResume ? (
                    <button className="btn-ghost btn-icon" onClick={handleResumeDownload}>
                      ⬇ Download Resume
                    </button>
                  ) : (
                    <button className="btn-ghost" onClick={() => scrollTo("contact")}>Hire me</button>
                  )}
                </div>
              </div>
              {props.profileImage && (
                <div className="neo-profile-wrap">
                  <div className="neo-profile-blob" />
                  <img src={props.profileImage} alt="profile" className="neo-profile-img" />
                </div>
              )}
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact">
            <p className="section-label">Get in touch</p>
            <h2 className="section-title">Contact</h2>
            <div className="contact-grid">
              {contactMap.map(([key, val]) => (
                <div className="contact-item" key={key}>
                  <div className="c-key">{key}</div>
                  <div className="c-val">{val}</div>
                </div>
              ))}
            </div>
          </section>

          {/* SKILLS */}
          <section id="skills">
            <p className="section-label">What I bring</p>
            <h2 className="section-title">Skills</h2>
            {[
              ["Technical", props.skills?.technical],
              ["Non-Technical", props.skills?.nonTechnical],
              ["Tools", props.skills?.tools],
            ].map(([label, items]) =>
              items?.length ? (
                <div className="skills-group" key={label}>
                  <div className="skills-group-title">{label}</div>
                  <div className="skill-tags">
                    {items.map((s, i) => (
                      <span className="skill-tag" key={i}>{s}</span>
                    ))}
                  </div>
                </div>
              ) : null
            )}
          </section>

          {/* PROJECTS */}
          <section id="projects">
            <p className="section-label">Selected work</p>
            <h2 className="section-title">Projects</h2>
            <div className="projects-grid">
              {props.projects?.map((p, i) => (
                <div className="project-card" key={i}>
                  <div className="project-idx">{String(i + 1).padStart(2, "0")}</div>
                  <div className="project-name">{p.name}</div>
                  {p.role && <div className="project-role">{p.role}</div>}
                  {(p.startDate || p.endDate) && (
                    <div className="project-duration">
                      {p.startDate} {p.startDate && p.endDate && "–"} {p.endDate}
                    </div>
                  )}
                  <div className="project-desc">{p.description}</div>

                  {p.technologies?.length > 0 && (
                    <div className="project-tech">
                      {p.technologies.map((t, ti) => <span key={ti}>{t}</span>)}
                    </div>
                  )}

                  {p.features?.length > 0 && (
                    <ul className="project-features">
                      {p.features.map((f, fi) => <li key={fi}>{f}</li>)}
                    </ul>
                  )}

                  <div className="project-links">
                    {(p.Github || p.github) && (
                      <a href={p.Github || p.github} target="_blank" rel="noopener noreferrer">GitHub →</a>
                    )}
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer">Live demo →</a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EDUCATION + EXPERIENCE */}
          <section id="background">
            <p className="section-label">My journey</p>
            <h2 className="section-title">Background</h2>
            <div className="edu-exp-grid">
              <div>
                <div className="skills-group-title">Education</div>
                {props.education?.map((edu, index) => (
                  <div key={index} className="edu-exp-block" style={{ marginBottom: "12px" }}>
                    <h4>{edu.degree} {edu.field}</h4>
                    <div className="edu-exp-sub">{edu.institute}</div>
                    <div className="edu-exp-meta">
                      <span>{edu.location}</span>
                      <span>{edu.startYear} – {edu.endYear || "Present"}</span>
                      {edu.cgpa && <span>CGPA: {edu.cgpa}</span>}
                    </div>
                    {edu.description && <p>{edu.description}</p>}
                    {edu.coursework?.length > 0 && (
                      <div className="edu-exp-tags">
                        {edu.coursework.map((c, ci) => <span key={ci}>{c}</span>)}
                      </div>
                    )}
                    {edu.achievements?.length > 0 && (
                      <ul className="edu-exp-bullets">
                        {edu.achievements.map((a, ai) => <li key={ai}>{a}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
              <div>
                <div className="skills-group-title">Experience</div>
                {props.experience?.map((exp, index) => (
                  <div key={index} className="edu-exp-block" style={{ marginBottom: "12px" }}>
                    <h4>
                      {exp.role} {exp.isCurrent && <span className="badge-current">Current</span>}
                    </h4>
                    <div className="edu-exp-sub">{exp.company}</div>
                    <div className="edu-exp-meta">
                      <span>{exp.location}</span>
                      {exp.employmentType && <span>{exp.employmentType}</span>}
                      <span>{exp.startYear} – {exp.isCurrent ? "Present" : exp.endYear}</span>
                    </div>
                    {exp.description && <p>{exp.description}</p>}
                    {exp.responsibilities?.length > 0 && (
                      <ul className="edu-exp-bullets">
                        {exp.responsibilities.map((r, ri) => <li key={ri}>{r}</li>)}
                      </ul>
                    )}
                    {exp.technologies?.length > 0 && (
                      <div className="edu-exp-tags">
                        {exp.technologies.map((t, ti) => <span key={ti}>{t}</span>)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CAREER OBJECTIVE */}
          {props.careerObjective && (
            <section id="career-objective">
              <p className="section-label">Looking ahead</p>
              <h2 className="section-title">Career Objective</h2>
              <div className="glass-card">
                <p className="body-text">{props.careerObjective}</p>
              </div>
            </section>
          )}

          {/* RESUME UPLOAD / DOWNLOAD */}
          <section id="resume">
            <p className="section-label">Full details</p>
            <h2 className="section-title">Resume</h2>
            <div className="glass-card resume-box">
              {hasResume ? (
                <>
                  <div className="resume-info">
                    <div className="resume-icon">📄</div>
                    <div>
                      <div className="resume-filename">{resumeName}</div>
                      <div className="resume-sub">PDF · ready to download</div>
                    </div>
                  </div>
                  <div className="resume-actions">
                    <button className="btn-primary" onClick={handleResumeDownload}>⬇ Download</button>
                    {props.allowResumeReplace && (
                      <button className="btn-ghost" onClick={() => fileInputRef.current?.click()}>
                        Replace
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="resume-empty">No resume uploaded yet.</div>
                  {props.allowResumeUpload && (
                    <button className="btn-primary" onClick={() => fileInputRef.current?.click()}>
                      ⬆ Upload Resume
                    </button>
                  )}
                </>
              )}
              
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          <section id="achievements">
            <p className="section-label">Milestones</p>
            <h2 className="section-title">Achievements</h2>
            <ul className="achievements-list">
              {achList.map((a, i) => <li key={i}>
              <strong>{a.title}</strong>

              {a.description && (
                <>
                  {a.description}
                </>
              )}
            </li>)}
            </ul>
          </section>

          {/* CERTIFICATIONS */}
          {props.certifications && (
            <section id="certifications">
              <p className="section-label">Credentials</p>
              <h2 className="section-title">Certifications</h2>
              <div className="glass-card">
                <p className="body-text">{props.certifications}</p>
              </div>
            </section>
          )}

          {/* LANGUAGES */}
          {props.languages && (
            <section id="languages">
              <p className="section-label">Communication</p>
              <h2 className="section-title">Languages</h2>
              <div className="glass-card">
                <p className="body-text">{props.languages}</p>
              </div>
            </section>
          )}

        </div>
      </div>
    </>
  );
}

export default Neo;