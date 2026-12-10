import { useEffect, useRef, useState } from 'react';
import './App.css';
import AiScene from './AiScene';
import { profile, highlights, projects, showcase, verizonProjects, verizonShowcase, jobs, skills, education, certifications } from './resume';

const RESUME = 'https://view.officeapps.live.com/op/view.aspx?src=' + encodeURIComponent('https://sathvika-portfolio-ten.vercel.app/Sathvika-K-Resume.docx');
const KIND = { data: 'Data', llm: 'LLM', code: 'Deterministic code', guard: 'Safety check', out: 'Output' };

function EmailActions({ dark }) {
  return (
    <a className={`btn${dark ? ' light' : ' ghost'}`} href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noreferrer">Email me</a>
  );
}

function Header() {
  return (
    <header className="top">
      <div className="wrap top-in">
        <a href="#home" className="mark">Sathvika K</a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a className="btn sm" href={RESUME} target="_blank" rel="noreferrer">Resume</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero wrap">
      <div className="hero-grid">
      <div>
      <h1>Sathvika K</h1>
      <p className="role big">Generative AI Engineer</p>
      <p className="intro">{profile.intro}</p>
      <div className="cta">
        <a className="btn" href="#work">See the work</a>
        <a className="btn ghost" href={RESUME} target="_blank" rel="noreferrer">Resume</a>
      </div>
      <ul className="focus" aria-label="What I build">
        {['LLM agents', 'RAG systems', 'Enterprise chatbots', 'LangChain & LlamaIndex', 'Fine-tuning (LoRA, QLoRA)', 'LLM serving with vLLM', 'Document intelligence', 'ML & NLP models', 'MLOps & CI/CD'].map((t) => <li key={t}>{t}</li>)}
      </ul>
      </div>
      <AiScene />
      </div>
      <ul className="stats">
        {highlights.map(([n, l]) => <li key={l}><strong>{n}</strong><span>{l}</span></li>)}
      </ul>
    </section>
  );
}

function Pipeline({ steps }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!auto || !visible || reduce) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % steps.length), 2200);
    return () => clearInterval(t);
  }, [auto, visible, steps.length]);

  const pick = (n) => { setAuto(false); setI(n); };

  return (
    <div className="panel" ref={ref}>
      <div className="panel-head">
        <span>How it works</span>
        <button type="button" onClick={() => setAuto(!auto)} aria-pressed={auto}>{auto ? 'Pause' : 'Play'}</button>
      </div>
      <ol className="pipe">
        {steps.map(([kind, label, detail], n) => (
          <li key={label} className={`k-${kind}${n === i ? ' on' : ''}${n < i ? ' done' : ''}`}>
            <button type="button" onClick={() => pick(n)} aria-expanded={n === i}>
              <span className="dot" aria-hidden="true" />
              <span className="lbl">{label}</span>
              <span className="kind">{KIND[kind]}</span>
            </button>
            {n === i && <p className="detail">{detail}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Show({ p, s, n }) {
  return (
    <article className={`show wrap${n % 2 ? ' flip' : ''}`}>
      <div className="show-text">
        <span className="where-tag">{p.where}</span>
        <h3>{p.name}</h3>
        <p className="summary">{s.summary}</p>
        <div className="metric"><strong>{s.metric[0]}</strong><span>{s.metric[1]}</span></div>
        <ul className="plain">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
        <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <Pipeline steps={s.steps} />
    </article>
  );
}

function Work() {
  const all = [...projects.map((p) => [p, showcase[p.name]]), ...verizonProjects.map((p) => [p, verizonShowcase[p.name]])];
  return (
    <section id="work" className="work">
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h2>Production AI systems I have built</h2>
        <p className="lead">Four projects at ERISA Recovery and two at Verizon. The code belongs to the companies, so instead of code, each one shows how the system works. Click any step to see what it does.</p>
        <div className="legend">
          {Object.entries(KIND).map(([k, v]) => <span key={k} className={`k-${k}`}><i />{v}</span>)}
        </div>
      </div>
      {all.map(([p, s], n) => <Show key={p.name} p={p} s={s} n={n} />)}
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="wrap block">
      <p className="eyebrow">Experience</p>
      <h2>Where I have built it</h2>
      <ol className="jobs">
        {jobs.map((j) => (
          <li key={j.company}>
            <div className="job-head">
              <h3>{j.company}</h3>
              <span>{j.role} · {j.dates}</span>
            </div>
            <p>{j.points[0]}</p>
          </li>
        ))}
      </ol>
      <p className="more-line">Full details are in the <a href={RESUME} target="_blank" rel="noreferrer">resume</a>.</p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="wrap block">
      <p className="eyebrow">Skills</p>
      <h2>Tools I use</h2>
      <div className="skill-grid">
        {skills.map(([k, v]) => <div key={k}><h3>{k}</h3><p>{v}</p></div>)}
      </div>
      <div className="edu-row">
        <div>
          <p className="eyebrow">Education</p>
          {education.map(([s, d, y]) => <p key={s} className="edu"><strong>{s}</strong><span>{d}, {y}</span></p>)}
        </div>
        <div>
          <p className="eyebrow">Certifications</p>
          {certifications.map((c) => <p key={c} className="edu"><span>{c}</span></p>)}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="foot">
      <div className="wrap">
        <h2>Open to AI engineering roles.</h2>
        <div className="cta">
          <EmailActions dark />
          <a className="text" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="text" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => { document.documentElement.removeAttribute('data-theme'); }, []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
