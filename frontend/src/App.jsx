import { useState, useEffect, useRef } from "react";
import "./App.css";

const NAV_LINKS = ["About", "Work", "Skills", "Contact"];

const PROJECTS = [
  {
    id: "01",
    title: "Luminary Dashboard",
    category: "UI / UX Design",
    year: "2024",
    desc: "An analytics platform built for clarity — distilling complex data into elegant, actionable insights.",
    tags: ["React", "D3.js", "Figma"],
    color: "#0d9488",
    bg: "#f0fdfa",
  },
  {
    id: "02",
    title: "Noir Commerce",
    category: "Full-Stack Development",
    year: "2024",
    desc: "A luxury e-commerce experience with cinematic product reveals and seamless checkout flows.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    color: "#f97316",
    bg: "#fff7ed",
  },
  {
    id: "03",
    title: "Atlas Mobile",
    category: "Mobile Application",
    year: "2023",
    desc: "A travel companion app that transforms itinerary planning into a refined, immersive journey.",
    tags: ["React Native", "Maps API", "Node.js"],
    color: "#8b5cf6",
    bg: "#f5f3ff",
  },
  {
    id: "04",
    title: "Carta Brand System",
    category: "Brand & Identity",
    year: "2023",
    desc: "A comprehensive visual identity for a fintech startup — built for trust, sophistication, and scale.",
    tags: ["Branding", "Motion", "Figma"],
    color: "#e11d48",
    bg: "#fff1f2",
  },
];

const SKILLS = [
  { name: "Frontend Development", level: 95, color: "#0d9488" },
  { name: "UI / UX Design",       level: 88, color: "#f97316" },
  { name: "Backend & APIs",        level: 80, color: "#8b5cf6" },
  { name: "Motion & Animation",    level: 75, color: "#e11d48" },
  { name: "Brand Identity",        level: 70, color: "#eab308" },
];

const TOOLS = [
  "React", "TypeScript", "Next.js", "Node.js",
  "Figma", "PostgreSQL", "GraphQL", "Framer Motion",
  "Tailwind CSS", "AWS", "Docker", "Python",
];

const TOOL_COLORS = [
  "#0d9488","#f97316","#8b5cf6","#e11d48",
  "#eab308","#06b6d4","#10b981","#f43f5e",
  "#3b82f6","#a855f7","#ef4444","#84cc16",
];

export default function App() {
  const [activeSection,  setActiveSection]  = useState("about");
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [loaded,         setLoaded]         = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [profileImage,   setProfileImage]   = useState(null);
  const [isDragging,     setIsDragging]     = useState(false);
  const [formData,       setFormData]       = useState({ name: "", email: "", message: "" });
  const [submitted,      setSubmitted]      = useState(false);
  const skillsRef    = useRef(null);
  const fileInputRef = useRef(null);
  const [skillsVisible, setSkillsVisible]   = useState(false);

  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setSkillsVisible(true); },
      { threshold: 0.2 }
    );
    if (skillsRef.current) observer.observe(skillsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      for (const id of ["about","work","skills","contact"]) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 100 && r.bottom >= 100) { setActiveSection(id); break; }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => setProfileImage(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleImageUpload = (e) => processFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className={`app ${loaded ? "app--loaded" : ""}`}>
      {/* Decorative background blobs */}
      <div className="blob blob--teal"   />
      <div className="blob blob--orange" />
      <div className="blob blob--violet" />

      {/* ── NAV ──────────────────────────────── */}
      <nav className="nav">
        <div className="nav__logo" onClick={() => scrollTo("about")}>
          <span className="nav__logo-mark">AM</span>
          <span className="nav__logo-name">Aryan Tomar</span>
        </div>

        <ul className={`nav__links ${menuOpen ? "nav__links--open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <button
                className={`nav__link ${activeSection === link.toLowerCase() ? "nav__link--active" : ""}`}
                onClick={() => scrollTo(link.toLowerCase())}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <button className="nav__cta" onClick={() => scrollTo("contact")}>
          Let's Talk
        </button>

        <button
          className={`nav__burger ${menuOpen ? "nav__burger--open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* ── HERO ─────────────────────────────── */}
      <section id="about" className="hero">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Available for hire
          </div>

          <h1 className="hero__title">
            <span className="hero__title-hi">Hi, I'm</span>
            <span className="hero__title-name">Aryan Tomar</span>
            <span className="hero__title-role">
              Full-Stack Developer
              <em> & Designer</em>
            </span>
          </h1>

          <p className="hero__bio">
            I craft refined, high-performance digital products — from sleek
            interfaces to scalable back-ends — that solve real problems
            and leave lasting impressions.
          </p>

          <div className="hero__actions">
            <button className="btn btn--primary" onClick={() => scrollTo("work")}>
              View My Work
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button className="btn btn--outline" onClick={() => scrollTo("contact")}>
              Get In Touch
            </button>
          </div>

          <div className="hero__stats">
            {[["6+","Years Exp."],["40+","Projects"],["98%","Satisfaction"]].map(([n,l])=>(
              <div className="hero__stat" key={l}>
                <span className="hero__stat-n">{n}</span>
                <span className="hero__stat-l">{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── PROFILE IMAGE UPLOAD ── */}
        <div className="hero__visual">
          <div className="hero__avatar-wrap">
            <div className="avatar-ring avatar-ring--1" />
            <div className="avatar-ring avatar-ring--2" />
            <div className="avatar-ring avatar-ring--3" />

            <div
              className={`hero__avatar ${isDragging ? "hero__avatar--dragging" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="hero__avatar-img" />
              ) : (
                <div className="hero__avatar-placeholder">
                  <div className="placeholder-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <span className="placeholder-text">
                    {isDragging ? "Drop image here!" : "Your Photo Here"}
                  </span>
                  <span className="placeholder-hint">Click or drag & drop</span>
                </div>
              )}

              <button
                className="avatar-upload-btn"
                onClick={() => fileInputRef.current.click()}
                title="Upload photo"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                {profileImage ? "Change" : "Upload"}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
            </div>

            {/* Floating accent chips */}
            <div className="float-chip float-chip--tl">🎨 UI Design</div>
            <div className="float-chip float-chip--br">⚡ React Dev</div>
          </div>
        </div>
      </section>

      {/* ── WORK ─────────────────────────────── */}
      <section id="work" className="section">
        <div className="section__header">
          <span className="section__eyebrow">02 — Portfolio</span>
          <h2 className="section__title">Selected <em>Work</em></h2>
          <p className="section__sub">A curated collection of projects built with precision and purpose.</p>
        </div>

        <div className="projects">
          {PROJECTS.map((p, i) => (
            <article
              key={p.id}
              className={`project ${hoveredProject !== null && hoveredProject !== i ? "project--dim" : ""}`}
              style={{ "--p-color": p.color, "--p-bg": p.bg }}
              onMouseEnter={() => setHoveredProject(i)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="project__id">{p.id}</div>

              <div className="project__body">
                <span className="project__cat">{p.category}</span>
                <h3 className="project__name">{p.title}</h3>
                <p className="project__desc">{p.desc}</p>
                <div className="project__tags">
                  {p.tags.map(t => <span className="project__tag" key={t}>{t}</span>)}
                </div>
              </div>

              <div className="project__side">
                <span className="project__year">{p.year}</span>
                <div className="project__arrow-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M7 17L17 7M17 7H7M17 7v10"/>
                  </svg>
                </div>
              </div>

              <div className="project__bar" />
            </article>
          ))}
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────── */}
      <section id="skills" className="section section--tinted" ref={skillsRef}>
        <div className="section__header">
          <span className="section__eyebrow">03 — Expertise</span>
          <h2 className="section__title">Skills & <em>Tools</em></h2>
          <p className="section__sub">Technologies I've mastered to bring ideas to life.</p>
        </div>

        <div className="skills__grid">
          <div className="skills__bars">
            {SKILLS.map((s, i) => (
              <div className="skill" key={s.name} style={{ "--s-color": s.color, "--delay": `${i * 0.13}s` }}>
                <div className="skill__hd">
                  <span className="skill__name">{s.name}</span>
                  <span className="skill__pct">{s.level}%</span>
                </div>
                <div className="skill__track">
                  <div className="skill__fill" style={{ width: skillsVisible ? `${s.level}%` : "0%" }} />
                </div>
              </div>
            ))}
          </div>

          <div className="skills__tools-panel">
            <h3 className="skills__tools-heading">Tech Stack</h3>
            <div className="tools__grid">
              {TOOLS.map((t, i) => (
                <span className="tool-chip" key={t}
                  style={{ "--t-color": TOOL_COLORS[i % TOOL_COLORS.length] }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────── */}
      <section id="contact" className="section">
        <div className="section__header">
          <span className="section__eyebrow">04 — Contact</span>
          <h2 className="section__title">Let's <em>Connect</em></h2>
          <p className="section__sub">Have a project in mind? I'd love to hear about it.</p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            {[
              { label:"Email",    value:"alex@portfolio.com", href:"mailto:alex@portfolio.com", color:"#0d9488" },
              { label:"Location", value:"San Francisco, CA",  color:"#f97316" },
              { label:"Phone",    value:"+1 (555) 012-3456",  color:"#8b5cf6" },
            ].map(({ label, value, href, color }) => (
              <div className="contact__item" key={label} style={{ "--ci-color": color }}>
                <div className="contact__item-icon" />
                <div>
                  <span className="contact__item-label">{label}</span>
                  {href
                    ? <a href={href} className="contact__item-value">{value}</a>
                    : <span className="contact__item-value">{value}</span>}
                </div>
              </div>
            ))}

            <div className="contact__status">
              <span className="status-dot" />
              Open to full-time & freelance roles
            </div>

            <div className="contact__socials">
              {[
                { name:"GitHub",   c:"#1f2937" },
                { name:"LinkedIn", c:"#0077b5" },
                { name:"Dribbble", c:"#ea4c89" },
                { name:"Twitter",  c:"#1da1f2" },
              ].map(({ name, c }) => (
                <a href="#" className="social-pill" key={name} style={{ "--sp-c": c }}>{name}</a>
              ))}
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            {submitted && (
              <div className="form__success">
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}
            <div className="form__row">
              <div className="form__group">
                <label className="form__label">Name</label>
                <input className="form__input" placeholder="Your name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div className="form__group">
                <label className="form__label">Email</label>
                <input className="form__input" type="email" placeholder="your@email.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })} required />
              </div>
            </div>
            <div className="form__group">
              <label className="form__label">Message</label>
              <textarea className="form__input form__textarea" placeholder="Tell me about your project..." rows={5}
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn--primary btn--full">
              Send Message
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </form>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────── */}
      <footer className="footer">
        <span>© 2024 Aryan Tomar — All rights reserved.</span>
        <span className="footer__heart">Built with <span>♥</span></span>
      </footer>
    </div>
  );
}
