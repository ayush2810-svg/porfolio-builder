import { useEffect, useRef, useState } from "react";

/* ---------- tiny inline icon set (monoline, no external deps) ---------- */
const Icon = ({ name, size = 18 }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 4 6 4 9s-1.5 6.3-4 9c-2.5-2.7-4-6-4-9s1.5-6.3 4-9Z" /></>,
    device: <><rect x="6" y="2.5" width="12" height="19" rx="2.2" /><path d="M10.5 18h3" /></>,
    cloud: <path d="M7 18h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.6A3.7 3.7 0 0 0 7 18Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 6.5 8 6 8-6" /></>,
    phone: <path d="M6.6 3h3l1.4 4.3-2 1.6a13 13 0 0 0 6.1 6.1l1.6-2 4.3 1.4v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z" />,
    github: <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.6-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.6 1 1.5 1 2.6 0 3.8-2.4 4.6-4.6 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M7.5 10v6.2M7.5 7.3v.1M11.8 16.2V13c0-1.5.7-2.6 2.1-2.6 1.3 0 1.9 1 1.9 2.6v3.2" /></>,
    arrow: <path d="M6 12h12M13 6l6 6-6 6" />,
    down: <path d="m6 9 6 6 6-6" />,
    doc: <><path d="M7 2.5h7l4 4V21a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z" /><path d="M14 2.5V7h4" /></>,
    star: <path d="m12 3 2.5 5.6L20 9.3l-4 4 1 6.2L12 16.6 7 19.5l1-6.2-4-4 5.5-.7Z" />,
  };
  return <svg {...p}>{paths[name] || null}</svg>;
};

function Executive(props) {
  const preview = props.preview;
  const rootRef = useRef(null);
  const fileInputRef = useRef(null);
  const [navOpen, setNavOpen] = useState(false);
  const [booted, setBooted] = useState(preview ? true : false);

  /* boot / intro sequence */
  useEffect(() => {
    if (preview) return;
    const t = setTimeout(() => setBooted(true), 650);
    return () => clearTimeout(t);
  }, [preview]);

  /* scroll reveal */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = root.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [props]);

  const scrollTo = (id) => {
    setNavOpen(false);
    rootRef.current?.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const firstName = props.title ? props.title.split(" ")[0] : "Your";
  const restName = props.title ? props.title.split(" ").slice(1).join(" ") : "Name";
  const words = (props.title || "Your Name").split(" ");

  const contactMap = [
    ["Email", props.contact?.email, "mail"],
    ["Phone", props.contact?.phone, "phone"],
    ["GitHub", props.contact?.github, "github"],
    ["LinkedIn", props.contact?.linkedin, "linkedin"],
  ].filter(([, v]) => v);

  const achList = Array.isArray(props.achievements)
    ? props.achievements
    : props.achievements
    ? [props.achievements]
    : [];

  const allSkills = [
    ...(props.skills?.technical || []),
    ...(props.skills?.tools || []),
    ...(props.skills?.nonTechnical || []),
  ];

  const resumeUrl = props.resume;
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

  const aboutServices = [
    { icon: "globe", label: "Website Development" },
    { icon: "device", label: "App Development" },
    { icon: "cloud", label: "Website Hosting" },
  ];

  const stats = [
    { n: "120+", l: "Completed Projects" },
    { n: "95%", l: "Client Satisfaction" },
    { n: "10+", l: "Years of Experience" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .halo-root, .halo-root *{ box-sizing:border-box; }
        .halo-root{
          font-family:'Inter',sans-serif;
          background:
            radial-gradient(60% 45% at 82% 8%, rgba(255,94,58,0.14), transparent 60%),
            radial-gradient(40% 30% at 6% 70%, rgba(255,165,82,0.08), transparent 60%),
            #0a0a0b;
          color:#efece7;
          position:relative;
          overflow:hidden;
        }
        .halo-noise{ position:absolute; inset:0; z-index:0; pointer-events:none; opacity:0.035;
          background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

        .halo-boot{ position:fixed; inset:0; z-index:50; background:#0a0a0b; display:flex; align-items:center; justify-content:center;
          animation: haloBootOut 0.6s ease 0.65s forwards; }
        .halo-boot span{ font-family:'JetBrains Mono',monospace; font-size:13px; letter-spacing:4px; color:#ff8f5e; text-transform:uppercase;
          animation: haloBootPulse 0.65s ease forwards; }
        @keyframes haloBootPulse{ 0%{opacity:0;} 60%{opacity:1;} 100%{opacity:0.4;} }
        @keyframes haloBootOut{ to{ opacity:0; visibility:hidden; } }

        .halo-nav{ position:sticky; top:0; z-index:20; display:flex; align-items:center; justify-content:space-between;
          padding:0 52px; height:78px; background:rgba(10,10,11,0.6); backdrop-filter:blur(16px); border-bottom:1px solid rgba(255,255,255,0.06); }
        .halo-brand{ font-family:'Bricolage Grotesque',sans-serif; font-weight:700; font-size:19px; color:#fff; letter-spacing:0.2px; display:flex; align-items:center; gap:9px; }
        .halo-brand .dot{ width:8px; height:8px; border-radius:50%; background:#ff5e3a; box-shadow:0 0 10px #ff5e3a; }
        .halo-links{ display:flex; gap:38px; }
        .halo-links a{ font-size:13.5px; font-weight:500; color:#b9b4ac; letter-spacing:0.3px; cursor:pointer; position:relative; text-decoration:none; transition:color .2s; }
        .halo-links a::after{ content:''; position:absolute; left:0; bottom:-6px; width:0; height:1.5px; background:#ff5e3a; transition:width .25s ease; }
        .halo-links a:hover{ color:#fff; }
        .halo-links a:hover::after{ width:100%; }
        .halo-burger{ display:none; flex-direction:column; gap:5px; background:none; border:none; cursor:pointer; padding:6px; }
        .halo-burger span{ width:22px; height:1.6px; background:#efece7; display:block; }
        .halo-mobile-menu{ position:fixed; top:78px; left:0; right:0; z-index:19; background:#0d0d0e; border-bottom:1px solid rgba(255,255,255,0.08);
          display:flex; flex-direction:column; padding:14px 24px 22px; gap:4px; }
        .halo-mobile-menu a{ padding:12px 4px; font-size:15px; color:#efece7; border-bottom:1px solid rgba(255,255,255,0.05); cursor:pointer; }

        .halo-inner{ position:relative; z-index:1; max-width:1080px; margin:0 auto; padding:0 52px 90px; }
        section{ position:relative; margin-top:110px; }

        .reveal{ opacity:0; transform:translateY(26px); transition:opacity .7s cubic-bezier(.2,.7,.2,1), transform .7s cubic-bezier(.2,.7,.2,1); }
        .reveal-in{ opacity:1; transform:translateY(0); }

        /* HERO */
        .halo-hero{ display:flex; align-items:center; justify-content:space-between; gap:50px; flex-wrap:wrap; padding-top:64px; margin-top:0; }
        .halo-hero-copy{ flex:1 1 440px; }
        .halo-eyebrow{ font-family:'JetBrains Mono',monospace; font-size:13px; color:#ff8f5e; letter-spacing:2px; display:flex; align-items:center; gap:10px; margin-bottom:22px; }
        .halo-eyebrow::before{ content:''; width:26px; height:1px; background:#ff5e3a; }
        .halo-cursor{ display:inline-block; width:7px; height:15px; background:#ff5e3a; animation:haloBlink 1s step-end infinite; margin-left:2px; }
        @keyframes haloBlink{ 50%{ opacity:0; } }

        .halo-title{ font-family:'Bricolage Grotesque',sans-serif; font-weight:700; font-size:clamp(40px,6vw,68px); line-height:1.04; letter-spacing:-1.5px; color:#fff; margin-bottom:6px; }
        .halo-title .word{ display:inline-block; opacity:0; transform:translateY(24px); animation:haloWordIn .7s cubic-bezier(.2,.8,.2,1) forwards; }
        @keyframes haloWordIn{ to{ opacity:1; transform:translateY(0); } }
        .halo-role{ font-family:'Bricolage Grotesque',sans-serif; font-weight:600; font-size:clamp(22px,3vw,30px); color:transparent; -webkit-text-stroke:1px rgba(255,143,94,0.85); letter-spacing:-0.3px; margin:10px 0 24px; }

        .halo-desc{ font-size:16px; line-height:1.75; color:#b9b4ac; max-width:460px; font-weight:300; margin-bottom:10px; }
        .halo-loc{ font-size:12.5px; color:#8b867e; margin-top:14px; letter-spacing:0.3px; }

        .halo-cta{ display:flex; gap:14px; margin-top:32px; flex-wrap:wrap; }
        .btn-solid{ font-size:14px; font-weight:600; padding:14px 26px; border-radius:10px; background:#ff5e3a; color:#0a0a0b; border:none; cursor:pointer; display:inline-flex; align-items:center; gap:8px; transition:transform .18s ease, box-shadow .18s ease, background .18s; }
        .btn-solid:hover{ transform:translateY(-2px); box-shadow:0 14px 30px rgba(255,94,58,0.28); background:#ff7050; }
        .btn-outline{ font-size:14px; font-weight:600; padding:14px 26px; border-radius:10px; background:transparent; color:#efece7; border:1px solid rgba(255,255,255,0.18); cursor:pointer; transition:border-color .18s, background .18s; display:inline-flex; align-items:center; gap:8px; }
        .btn-outline:hover{ border-color:rgba(255,255,255,0.5); background:rgba(255,255,255,0.04); }

        /* HERO PHOTO w/ glow rings */
        .halo-photo-wrap{ position:relative; width:250px; height:250px; flex-shrink:0; display:flex; align-items:center; justify-content:center; }
        .halo-ring{ position:absolute; border-radius:50%; border:1px solid rgba(255,110,60,0.35); }
        .halo-ring-1{ width:100%; height:100%; animation:haloPulse 3.2s ease-in-out infinite; }
        .halo-ring-2{ width:118%; height:118%; border-color:rgba(255,110,60,0.18); animation:haloPulse 3.2s ease-in-out 0.6s infinite; }
        .halo-glow{ position:absolute; width:80%; height:80%; border-radius:50%; background:radial-gradient(circle, rgba(255,94,58,0.55), transparent 70%); filter:blur(18px); animation:haloGlow 3.2s ease-in-out infinite; }
        @keyframes haloPulse{ 0%,100%{ transform:scale(1); opacity:0.7; } 50%{ transform:scale(1.06); opacity:0.25; } }
        @keyframes haloGlow{ 0%,100%{ opacity:0.55; } 50%{ opacity:0.9; } }
        .halo-photo{ position:relative; z-index:1; width:78%; height:78%; border-radius:50%; object-fit:cover; border:3px solid rgba(255,255,255,0.9); }

        /* SECTION HEAD */
        .halo-eyebrow-sm{ font-family:'JetBrains Mono',monospace; font-size:11.5px; letter-spacing:2.5px; color:#ff8f5e; text-transform:uppercase; margin-bottom:10px; }
        .halo-h2{ font-family:'Bricolage Grotesque',sans-serif; font-weight:700; font-size:34px; color:#fff; letter-spacing:-0.6px; margin:0 0 32px; }

        /* ABOUT */
        .halo-about-grid{ display:grid; grid-template-columns:1.15fr 0.85fr; gap:40px; align-items:start; }
        .halo-service-row{ display:flex; align-items:center; gap:14px; padding:16px 4px; border-bottom:1px solid rgba(255,255,255,0.07); }
        .halo-service-row:last-child{ border-bottom:none; }
        .halo-service-icon{ width:38px; height:38px; border-radius:10px; background:rgba(255,94,58,0.1); border:1px solid rgba(255,94,58,0.25); color:#ff8f5e; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .halo-service-label{ font-size:14.5px; font-weight:500; color:#e5e1da; }
        .halo-about-desc{ font-size:15px; color:#b9b4ac; line-height:1.8; font-weight:300; margin-bottom:22px; }

        .halo-stats{ display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
        .halo-stat{ background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:20px 14px; text-align:center; transition:border-color .2s, transform .2s; }
        .halo-stat:hover{ border-color:rgba(255,110,60,0.4); transform:translateY(-3px); }
        .halo-stat-n{ font-family:'Bricolage Grotesque',sans-serif; font-weight:700; font-size:26px; color:#ff8f5e; }
        .halo-stat-l{ font-size:11.5px; color:#9b968d; margin-top:6px; letter-spacing:0.2px; }

        /* CONTACT */
        .contact-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:14px; }
        .contact-item{ display:flex; align-items:center; gap:14px; border-radius:14px; padding:16px 18px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); transition:border-color .2s, background .2s; }
        .contact-item:hover{ border-color:rgba(255,110,60,0.35); background:rgba(255,94,58,0.05); }
        .contact-ic{ width:34px; height:34px; border-radius:9px; background:rgba(255,94,58,0.1); color:#ff8f5e; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .c-key{ font-size:10.5px; color:#8b867e; letter-spacing:1.2px; text-transform:uppercase; margin-bottom:3px; }
        .c-val{ font-size:13.5px; color:#efece7; word-break:break-all; }

        /* SKILLS MARQUEE */
        .halo-marquee-mask{ overflow:hidden; -webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent); mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent); }
        .halo-marquee-track{ display:flex; gap:14px; width:max-content; animation:haloMarquee 26s linear infinite; }
        .halo-marquee-mask:hover .halo-marquee-track{ animation-play-state:paused; }
        @keyframes haloMarquee{ from{ transform:translateX(0); } to{ transform:translateX(-50%); } }
        .skill-tag{ font-size:13px; font-weight:500; padding:10px 20px; border-radius:999px; color:#e5e1da; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); white-space:nowrap; }

        /* PROJECTS */
        .projects-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:20px; }
        .project-card{ border-radius:18px; padding:26px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); transition:transform .25s ease, border-color .25s ease, background .25s ease; }
        .project-card:hover{ transform:translateY(-6px); border-color:rgba(255,110,60,0.4); background:rgba(255,255,255,0.05); }
        .project-idx{ font-family:'JetBrains Mono',monospace; font-size:12px; color:#ff8f5e; opacity:0.85; margin-bottom:14px; }
        .project-name{ font-family:'Bricolage Grotesque',sans-serif; font-size:20px; font-weight:700; color:#fff; margin-bottom:6px; }
        .project-role{ font-size:12.5px; color:#ff8f5e; margin-bottom:4px; font-weight:500; }
        .project-duration{ font-size:12px; color:#8b867e; margin-bottom:14px; }
        .project-desc{ font-size:14px; color:#b9b4ac; line-height:1.7; font-weight:300; margin-bottom:12px; }
        .project-tech{ display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px; }
        .project-tech span{ font-size:11px; padding:4px 10px; border-radius:999px; background:rgba(255,94,58,0.1); border:1px solid rgba(255,94,58,0.22); color:#ffb08a; }
        .project-features{ list-style:none; padding:0; margin-bottom:10px; }
        .project-features li{ font-size:13px; color:#b9b4ac; padding:3px 0; display:flex; gap:8px; }
        .project-features li::before{ content:'—'; color:#ff5e3a; flex-shrink:0; }
        .project-links{ display:flex; gap:16px; margin-top:10px; }
        .project-links a{ font-size:12.5px; color:#ff8f5e; text-decoration:none; font-weight:600; display:inline-flex; align-items:center; gap:5px; }
        .project-links a:hover{ color:#fff; }

        /* TIMELINE (education / experience) */
        .halo-edu-exp-grid{ display:grid; grid-template-columns:1fr 1fr; gap:26px; }
        .halo-timeline{ position:relative; padding-left:22px; border-left:1px solid rgba(255,255,255,0.1); }
        .halo-tl-item{ position:relative; padding-bottom:26px; }
        .halo-tl-item:last-child{ padding-bottom:0; }
        .halo-tl-dot{ position:absolute; left:-27px; top:3px; width:9px; height:9px; border-radius:50%; background:#ff5e3a; box-shadow:0 0 0 4px rgba(255,94,58,0.15); }
        .halo-tl-item h4{ font-family:'Bricolage Grotesque',sans-serif; font-size:15.5px; font-weight:700; color:#fff; margin-bottom:3px; }
        .halo-tl-sub{ font-size:13px; color:#ff8f5e; font-weight:500; margin-bottom:2px; }
        .halo-tl-meta{ font-size:12px; color:#8b867e; margin-bottom:8px; display:flex; gap:10px; flex-wrap:wrap; }
        .halo-tl-item p{ font-size:13.5px; color:#b9b4ac; line-height:1.7; font-weight:300; white-space:pre-line; }
        .halo-tl-tags{ display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
        .halo-tl-tags span{ font-size:10.5px; padding:3px 9px; border-radius:999px; background:rgba(255,94,58,0.1); border:1px solid rgba(255,94,58,0.22); color:#ffb08a; }
        .halo-tl-bullets{ list-style:none; padding:0; margin-top:8px; }
        .halo-tl-bullets li{ font-size:13px; color:#b9b4ac; padding:2px 0; display:flex; gap:7px; }
        .halo-tl-bullets li::before{ content:'▸'; font-size:10px; color:#ff5e3a; margin-top:3px; }
        .badge-current{ font-size:10px; font-weight:700; letter-spacing:0.4px; padding:2px 8px; border-radius:999px; background:rgba(140,255,170,0.1); border:1px solid rgba(140,255,170,0.3); color:#8cffaa; text-transform:uppercase; margin-left:8px; }

        .glass-card{ background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:18px; padding:26px; }
        .body-text{ font-size:14.5px; color:#b9b4ac; line-height:1.8; font-weight:300; white-space:pre-line; }

        /* ACHIEVEMENTS */
        .achievements-list{ list-style:none; padding:0; display:flex; flex-direction:column; gap:0; }
        .achievements-list li{ font-size:14.5px; color:#d9d4c8; padding:16px 4px; border-bottom:1px solid rgba(255,255,255,0.07); display:flex; align-items:flex-start; gap:14px; font-weight:300; }
        .achievements-list li:last-child{ border-bottom:none; }
        .ach-ic{ color:#ff8f5e; flex-shrink:0; margin-top:2px; }

        /* RESUME */
        .resume-box{ display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap; }
        .resume-info{ display:flex; align-items:center; gap:16px; }
        .resume-icon{ width:52px; height:52px; border-radius:14px; background:rgba(255,94,58,0.12); border:1px solid rgba(255,94,58,0.25); color:#ff8f5e; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .resume-filename{ font-size:14.5px; color:#fff; font-weight:600; margin-bottom:3px; word-break:break-all; }
        .resume-sub{ font-size:12.5px; color:#8b867e; }
        .resume-actions{ display:flex; gap:12px; flex-wrap:wrap; }
        .resume-empty{ font-size:14.5px; color:#8b867e; }
        input[type="file"]{ display:none; }

        /* FOOTER CONTACT CTA */
        .halo-footer{ margin-top:120px; text-align:center; padding:56px 20px 10px; border-top:1px solid rgba(255,255,255,0.07); }
        .halo-footer h3{ font-family:'Bricolage Grotesque',sans-serif; font-size:28px; color:#fff; margin-bottom:18px; }
        .halo-footer p{ font-size:12.5px; color:#736e66; margin-top:26px; }

        @media (max-width: 860px){
          .halo-about-grid, .halo-edu-exp-grid{ grid-template-columns:1fr; }
          .halo-stats{ grid-template-columns:1fr 1fr 1fr; }
        }
        @media (max-width: 760px){
          .halo-links{ display:none; }
          .halo-burger{ display:flex; }
          .halo-nav{ padding:0 22px; }
          .halo-inner{ padding:0 22px 60px; }
          .halo-hero{ padding-top:44px; flex-direction:column-reverse; }
          .halo-cta{ width:100%; }
          .halo-stats{ grid-template-columns:1fr 1fr 1fr; gap:10px; }
          .halo-stat{ padding:14px 8px; }
          .halo-stat-n{ font-size:20px; }
          section{ margin-top:80px; }
        }
      `}</style>

      <div
        ref={rootRef}
        className="halo-root"
        style={preview ? {} : { width: "1550px", minHeight: "400vh" }}
      >
        <div className="halo-noise" />
        {!preview && !booted && (
          <div className="halo-boot"><span>{firstName}.dev</span></div>
        )}

        {!preview && (
          <nav className="halo-nav">
            <div className="halo-brand"><span className="dot" />{firstName}</div>
            <div className="halo-links">
              {["hero", "about", "skills", "projects", "background", "contact"].map((s) => (
                <a key={s} onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
              ))}
            </div>
            <button className="halo-burger" onClick={() => setNavOpen((v) => !v)} aria-label="Menu">
              <span /><span /><span />
            </button>
          </nav>
        )}
        {!preview && navOpen && (
          <div className="halo-mobile-menu">
            {["hero", "about", "skills", "projects", "background", "contact"].map((s) => (
              <a key={s} onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
            ))}
          </div>
        )}

        <div className="halo-inner" style={preview ? { padding: 25 } : {}}>

          {/* HERO */}
          <section id="hero">
            <div className="halo-hero">
              <div className="halo-hero-copy">
                <div className="halo-eyebrow">Hello<span className="halo-cursor" /></div>
                <h1 className="halo-title">
                  {["I'm", ...words].map((w, i) => (
                    <span className="word" key={i} style={{ animationDelay: `${0.15 + i * 0.09}s`, marginRight: "0.28em" }}>{w}</span>
                  ))}
                </h1>
                <div className="halo-role">Software Developer</div>
                <p className="halo-desc">{props.description}</p>
                {props.location && <p className="halo-loc">📍 {props.location}</p>}
                <div className="halo-cta">
                  <button className="btn-solid" onClick={() => scrollTo("contact")}>Get in touch <Icon name="arrow" size={15} /></button>
                  {hasResume && (
                    <button className="btn-outline" onClick={handleResumeDownload}>My Resume <Icon name="down" size={15} /></button>
                  )}
                </div>
              </div>
              {props.profileImage && (
                <div className="halo-photo-wrap">
                  <div className="halo-glow" />
                  <div className="halo-ring halo-ring-1" />
                  <div className="halo-ring halo-ring-2" />
                  <img src={props.profileImage} alt="profile" className="halo-photo" />
                </div>
              )}
            </div>
          </section>

          {/* ABOUT */}
          <section id="about" className="reveal">
            <p className="halo-eyebrow-sm">Get to know me</p>
            <h2 className="halo-h2">About me</h2>
            <div className="halo-about-grid">
              <div>
                <p className="halo-about-desc">{props.careerObjective || props.description}</p>
                {aboutServices.map((s) => (
                  <div className="halo-service-row" key={s.label}>
                    <div className="halo-service-icon"><Icon name={s.icon} size={17} /></div>
                    <div className="halo-service-label">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="halo-stats">
                {stats.map((s) => (
                  <div className="halo-stat" key={s.l}>
                    <div className="halo-stat-n">{s.n}</div>
                    <div className="halo-stat-l">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT */}
          {contactMap.length > 0 && (
            <section id="contact" className="reveal">
              <p className="halo-eyebrow-sm">Get in touch</p>
              <h2 className="halo-h2">Contact</h2>
              <div className="contact-grid">
                {contactMap.map(([key, val, ic]) => (
                  <div className="contact-item" key={key}>
                    <div className="contact-ic"><Icon name={ic} size={16} /></div>
                    <div>
                      <div className="c-key">{key}</div>
                      <div className="c-val">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* SKILLS */}
          {allSkills.length > 0 && (
            <section id="skills" className="reveal">
              <p className="halo-eyebrow-sm">What I bring</p>
              <h2 className="halo-h2">Skills</h2>
              <div className="halo-marquee-mask">
                <div className="halo-marquee-track">
                  {[...allSkills, ...allSkills].map((s, i) => (
                    <span className="skill-tag" key={i}>{s}</span>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* PROJECTS */}
          {props.projects?.length > 0 && (
            <section id="projects" className="reveal">
              <p className="halo-eyebrow-sm">Selected work</p>
              <h2 className="halo-h2">Projects</h2>
              <div className="projects-grid">
                {props.projects.map((p, i) => (
                  <div className="project-card" key={i}>
                    <div className="project-idx">{String(i + 1).padStart(2, "0")}</div>
                    <div className="project-name">{p.name}</div>
                    {p.role && <div className="project-role">{p.role}</div>}
                    {(p.startDate || p.endDate) && (
                      <div className="project-duration">{p.startDate} {p.startDate && p.endDate && "–"} {p.endDate}</div>
                    )}
                    <div className="project-desc">{p.description}</div>
                    {p.technologies?.length > 0 && (
                      <div className="project-tech">{p.technologies.map((t, ti) => <span key={ti}>{t}</span>)}</div>
                    )}
                    {p.features?.length > 0 && (
                      <ul className="project-features">{p.features.map((f, fi) => <li key={fi}>{f}</li>)}</ul>
                    )}
                    <div className="project-links">
                      {(p.Github || p.github) && (
                        <a href={p.Github || p.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={13} />Code</a>
                      )}
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer"><Icon name="arrow" size={13} />Live</a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* EDUCATION + EXPERIENCE */}
          {(props.education?.length > 0 || props.experience?.length > 0) && (
            <section id="background" className="reveal">
              <p className="halo-eyebrow-sm">My journey</p>
              <h2 className="halo-h2">Background</h2>
              <div className="halo-edu-exp-grid">
                {props.education?.length > 0 && (
                  <div>
                    <p className="halo-eyebrow-sm" style={{ marginBottom: 18 }}>Education</p>
                    <div className="halo-timeline">
                      {props.education.map((edu, i) => (
                        <div key={i} className="halo-tl-item">
                          <span className="halo-tl-dot" />
                          <h4>{edu.degree} {edu.field}</h4>
                          <div className="halo-tl-sub">{edu.institute}</div>
                          <div className="halo-tl-meta">
                            <span>{edu.location}</span>
                            <span>{edu.startYear} – {edu.endYear || "Present"}</span>
                            {edu.cgpa && <span>CGPA {edu.cgpa}</span>}
                          </div>
                          {edu.description && <p>{edu.description}</p>}
                          {edu.coursework?.length > 0 && (
                            <div className="halo-tl-tags">{edu.coursework.map((c, ci) => <span key={ci}>{c}</span>)}</div>
                          )}
                          {edu.achievements?.length > 0 && (
                            <ul className="halo-tl-bullets">{edu.achievements.map((a, ai) => <li key={ai}>{a}</li>)}</ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {props.experience?.length > 0 && (
                  <div>
                    <p className="halo-eyebrow-sm" style={{ marginBottom: 18 }}>Experience</p>
                    <div className="halo-timeline">
                      {props.experience.map((exp, i) => (
                        <div key={i} className="halo-tl-item">
                          <span className="halo-tl-dot" />
                          <h4>{exp.role}{exp.isCurrent && <span className="badge-current">Current</span>}</h4>
                          <div className="halo-tl-sub">{exp.company}</div>
                          <div className="halo-tl-meta">
                            <span>{exp.location}</span>
                            {exp.employmentType && <span>{exp.employmentType}</span>}
                            <span>{exp.startYear} – {exp.isCurrent ? "Present" : exp.endYear}</span>
                          </div>
                          {exp.description && <p>{exp.description}</p>}
                          {exp.responsibilities?.length > 0 && (
                            <ul className="halo-tl-bullets">{exp.responsibilities.map((r, ri) => <li key={ri}>{r}</li>)}</ul>
                          )}
                          {exp.technologies?.length > 0 && (
                            <div className="halo-tl-tags">{exp.technologies.map((t, ti) => <span key={ti}>{t}</span>)}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* RESUME */}
          <section id="resume" className="reveal">
            <p className="halo-eyebrow-sm">Full details</p>
            <h2 className="halo-h2">Resume</h2>
            <div className="glass-card resume-box">
              {hasResume ? (
                <>
                  <div className="resume-info">
                    <div className="resume-icon"><Icon name="doc" size={22} /></div>
                    <div>
                      <div className="resume-filename">{resumeName}</div>
                      <div className="resume-sub">PDF · ready to download</div>
                    </div>
                  </div>
                  <div className="resume-actions">
                    <button className="btn-solid" onClick={handleResumeDownload}><Icon name="down" size={15} />Download</button>
                    {props.allowResumeReplace && (
                      <button className="btn-outline" onClick={() => fileInputRef.current?.click()}>Replace</button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="resume-empty">No resume uploaded yet.</div>
                  {props.allowResumeUpload && (
                    <button className="btn-solid" onClick={() => fileInputRef.current?.click()}>Upload Resume</button>
                  )}
                </>
              )}
              <input ref={fileInputRef} type="file" accept="application/pdf" />
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          {achList.length > 0 && (
            <section id="achievements" className="reveal">
              <p className="halo-eyebrow-sm">Milestones</p>
              <h2 className="halo-h2">Achievements</h2>
              <ul className="achievements-list">
                {achList.map((a, i) => (
                  <li key={i}>
                    <span className="ach-ic"><Icon name="star" size={15} /></span>
                    <span><strong>{a.title}</strong>{a.description && <> — {a.description}</>}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* CERTIFICATIONS */}
          {props.certifications && (
            <section id="certifications" className="reveal">
              <p className="halo-eyebrow-sm">Credentials</p>
              <h2 className="halo-h2">Certifications</h2>
              <div className="glass-card"><p className="body-text">{props.certifications}</p></div>
            </section>
          )}

          {/* LANGUAGES */}
          {props.languages && (
            <section id="languages" className="reveal">
              <p className="halo-eyebrow-sm">Communication</p>
              <h2 className="halo-h2">Languages</h2>
              <div className="glass-card"><p className="body-text">{props.languages}</p></div>
            </section>
          )}

          <div className="halo-footer reveal">
            <h3>Let's build something great.</h3>
            <button className="btn-solid" onClick={() => scrollTo("contact")}>Say hello <Icon name="arrow" size={15} /></button>
            <p>© {new Date().getFullYear()} {props.title || "Your Name"}. All rights reserved.</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Executive;