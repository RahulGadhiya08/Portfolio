import { useState, useEffect, useRef } from 'react';
import { projects, skills, blogs } from './data';
import './index.css';

/* ── Scroll Reveal ── */
export function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  elements.forEach(el => obs.observe(el));
  return () => obs.disconnect();
}

/* ── Case Study Modal ── */
function Modal({ proj, onClose }) {
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [onClose]);

  const colorClass = `pc-${proj.id % 7}`;

  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target.classList.contains('modal-overlay')) onClose(); }}>
      <div className="modal">
        <div className={`modal-banner ${colorClass}`} style={{ background: 'var(--c)' }}>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
          <h3>{proj.title}</h3>
        </div>
        <div className="modal-body">
          <div className="modal-section">
            <h4>🔴 The Problem</h4>
            <p>{proj.problem}</p>
          </div>
          <div className="modal-section">
            <h4>✅ The Solution</h4>
            <p>{proj.solution}</p>
          </div>
          <div className="modal-section">
            <h4>⚙️ Tech Stack</h4>
            <p>{proj.techDetail}</p>
          </div>
          <div className="modal-tags">
            {proj.tags.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          <div className="modal-actions">
            <a href={proj.live} className="proj-btn-primary" target="_blank" rel="noreferrer">Live Demo</a>
            <a href={proj.github} className="proj-btn-secondary" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Portfolio ── */
export default function Portfolio() {
  const [theme, setTheme] = useState('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [formStatus, setFormStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    const data = new FormData(e.target);
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      setFormStatus(json.success ? 'success' : 'error');
      if (json.success) e.target.reset();
    } catch {
      setFormStatus('error');
    } finally {
      setSubmitting(false);
      setTimeout(() => setFormStatus(null), 5000);
    }
  }

  useEffect(() => {
    return initReveal();
  }, []);

  const colorPalette = ['#4f46e5', '#ec4899', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <>
      {/* ── NAV ── */}
      <nav>
        <a href="#hero" className="nav-logo">Rahul<span className="dot">.</span></a>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['about', 'skills', 'projects', 'blog', 'contact'].map(s => (
            <li key={s}>
              <a href={`#${s}`} onClick={() => setMenuOpen(false)}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button
            className="theme-btn"
            onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button className="menu-btn" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" className="hero">
        <div className="hero-inner">
          <div>
            <p className="hero-eyebrow">Hi, I'm</p>
            <h1 className="hero-title">
              <span className="name-color">Rahul<br />Gadhiya</span>
            </h1>
            <p className="hero-role">Frontend Developer</p>
            <p className="hero-tagline">
              I build scalable, professional, and visually stunning web applications using
                      JavaScript, HTML, CSS, and React.
            </p>
            <div className="hero-ctas">
              <a href="#projects" className="btn-primary">View My Work</a>
              <a href="#contact" className="btn-secondary">Contact Me</a>
            </div>
          </div>
          <div className="hero-avatar-wrap">
            <div className="hero-avatar">
              <span className="hero-avatar-initials">GR</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about">
        <div className="container">
          <div className="section-header reveal">
            <h2 className="section-title">About Me</h2>
          </div>
          <div className="about-inner reveal">
            <p>
              Hello! I'm Rahul Gadhiya, a dedicated Frontend Developer with a passion for architecting elegant, highly performant, and scalable web applications. Over the past 2+ years, I have transformed from a curious self-taught coder into a professional developer capable of leading full-stack projects from ideation to production. My expertise lies in bridging the gap between sophisticated server-side logic and seamless, engaging user interfaces.
            </p>
            <p>
              On the frontend, I specialise in building pixel-perfect, accessible, and highly interactive applications using <strong>React, Redux, and modern JavaScript (ES6+)</strong>. I focus heavily on Web Vitals and user experience, ensuring that every interface is intuitive and blazingly fast.
            </p>
            <p>
              On the backend, my domain spans across robust Node.js/Express architectures, structured PHP MVC systems, and Python data pipelines. I am highly proficient in designing RESTful APIs, integrating complex third-party services like Stripe and Razorpay, and optimising both SQL (MySQL) and NoSQL (MongoDB) databases to handle large-scale data efficiently.
            </p>
            <div className="about-stats">
              <div className="about-stat">
                <span className="about-stat-num">10+</span>
                <span className="about-stat-label">Projects Completed</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-num">2+</span>
                <span className="about-stat-label">Years Experience</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-num">300+</span>
                <span className="about-stat-label">GitHub Contributions</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-num">100%</span>
                <span className="about-stat-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills">
        <div className="container">
          <div className="section-header reveal">
            <h2 className="section-title">Technical Skills</h2>
          </div>
          <div className="skills-grid">
            {skills.map((cat, i) => (
              <div key={cat.title} className="skill-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="skill-card-title">
                  <span className="s-icon">{cat.icon}</span>
                  {cat.title}
                </div>
                <div className="skill-pills">
                  {cat.items.map(sk => (
                    <span key={sk.name} className="skill-pill">{sk.name}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="section-header reveal">
            <h2 className="section-title">Featured Projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <div key={p.id} className={`project-card pc-${i % 7} reveal`} style={{ transitionDelay: `${i * 0.07}s` }}>
                <div className="project-banner" style={{ background: colorPalette[i % colorPalette.length] }}>
                  <h3 className="project-banner-title">{p.title.split(' – ')[0]}</h3>
                </div>
                <div className="project-body">
                  <p className="project-desc-label">Problem &amp; Solution</p>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-tags">
                    {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <div className="project-actions">
                    <a href={p.live} className="proj-btn-primary" target="_blank" rel="noreferrer">Live Demo</a>
                    <button className="proj-btn-secondary" onClick={() => setActiveModal(p)}>Case Study</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section id="blog">
        <div className="container">
          <div className="section-header reveal">
            <h2 className="section-title">Latest Articles</h2>
          </div>
          <div className="blog-grid">
            {blogs.map((b, i) => (
              <a key={b.id} href={b.link} className="blog-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className="blog-cat">{b.category}</span>
                <p className="blog-date">{b.date}</p>
                <h3 className="blog-title">{b.title}</h3>
                <p className="blog-excerpt">{b.excerpt}</p>
                <span className="blog-read-more">Read Article →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="section-header reveal">
            <h2 className="section-title">Get In Touch</h2>
          </div>
          <div className="contact-grid">
            <div className="reveal">
              <h3 className="contact-heading">Let's build something<br />amazing together.</h3>
              <p className="contact-sub">
                Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you! I am currently open to new opportunities and freelance projects.
              </p>
              <div className="contact-info-list" style={{ marginBottom: '2rem' }}>
                <p>📍 <strong>Location:</strong> India</p>
                <p>✉️ <strong>Email:</strong> <a href="mailto:rahulgadhiya08@gmail.com" className="contact-email">rahulgadhiya08@gmail.com</a></p>
              </div>
              <div className="contact-links">
                <a href="https://github.com/RahulGadhiya08" target="_blank" rel="noreferrer" className="contact-link-pill">
                  🐙 GitHub Profile
                </a>
                <a href="https://www.linkedin.com/in/rahulgadhiya" target="_blank" rel="noreferrer" className="contact-link-pill">
                  💼 LinkedIn Network
                </a>
              </div>
            </div>

            <form className="contact-form reveal" onSubmit={handleSubmit}>
              <input type="hidden" name="access_key" value="55e0fe70-26cf-444d-a0f5-84280636f22e" />
              <input type="hidden" name="subject" value="New Portfolio Contact" />

              {formStatus === 'success' && <div className="form-status success">✅ Message sent! I'll get back to you soon.</div>}
              {formStatus === 'error' && <div className="form-status error">❌ Something went wrong. Please try again.</div>}

              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" placeholder="Name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="Email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Hello! I would like to..." required />
              </div>
              <button type="submit" className="btn-primary" disabled={submitting} style={{ width: '100%', justifyContent: 'center' }}>
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <p>© 2026 <span>Rahul Gadhiya</span>. All rights reserved.</p>
      </footer>

      {/* ── MODAL ── */}
      {activeModal && <Modal proj={activeModal} onClose={() => setActiveModal(null)} />}
    </>
  );
}