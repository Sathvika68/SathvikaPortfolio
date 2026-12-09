import './App.css';
import { useState } from 'react';
import { profile, method, systems, principles, roles, skills, education, certifications } from './data';

const KIND_LABEL = { data: 'Data', model: 'LLM step', code: 'Python or service' };

function Legend() {
  return (
    <ul className="legend" aria-label="Diagram key">
      {Object.entries(KIND_LABEL).map(([k, v]) => (
        <li key={k}><span className={`swatch swatch-${k}`} aria-hidden="true" />{v}</li>
      ))}
    </ul>
  );
}

function Flow({ steps, vertical = false, animate = false }) {
  return (
    <ol className={`flow ${vertical ? 'flow-vertical' : ''} ${animate ? 'flow-animate' : ''}`}>
      {steps.map((s, i) => (
        <li key={i} className={`step step-${s.kind}`} style={{ '--i': i }}>
          <span className="step-kind">{KIND_LABEL[s.kind]}</span>
          <span className="step-label">{s.label}</span>
          {s.note && <span className="step-note">{s.note}</span>}
        </li>
      ))}
    </ol>
  );
}

function Header() {
  return (
    <header className="topbar">
      <a href="#top" className="wordmark">{profile.name}</a>
      <nav aria-label="Sections">
        <a href="#systems">Systems</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <p className="hero-role">{profile.role} at {profile.company}</p>
        <h1>I build LLM systems that healthcare teams can check and trust.</h1>
        <p className="lede">
          Five years of production AI, data and ML work across healthcare, telecom and fintech.
          Today I build LLM services for healthcare revenue recovery, from GPU model serving with
          vLLM to PHI-safe pipelines on Azure AI Foundry.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href="#systems">See what I've built</a>
          <a className="btn btn-quiet" href={`mailto:${profile.email}`}>Email me</a>
        </div>
      </div>
      <figure className="hero-figure">
        <Flow steps={method} vertical animate />
        <figcaption>
          The pattern behind every system I ship: protect the data, let the model read, let code decide, then prove it.
          <Legend />
        </figcaption>
      </figure>
    </section>
  );
}

function Systems() {
  return (
    <section id="systems" className="band">
      <div className="band-head">
        <h2>Systems in production</h2>
        <p>Each diagram shows where the model works and where plain code takes over.</p>
        <Legend />
      </div>
      {systems.map((sys) => (
        <article key={sys.id} className="system">
          <div className="system-copy">
            <h3>{sys.name}</h3>
            <p className="system-summary">{sys.summary}</p>
            <p className="result"><strong>{sys.result.figure}</strong> {sys.result.text}</p>
            <ul className="points">{sys.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
            <p className="stack">{sys.stack.join(', ')}</p>
          </div>
          <Flow steps={sys.steps} />
        </article>
      ))}
      <p className="footnote">Built in a professional setting, so the code is private. I'm happy to walk through any of these in an interview.</p>
    </section>
  );
}

function Principles() {
  return (
    <section className="principles" aria-labelledby="how">
      <div className="inner">
      <h2 id="how">How I work</h2>
      <div className="principle-row">
        {principles.map((p) => (
          <div key={p.title} className="principle">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}

function Experience() {
  const [open, setOpen] = useState(roles[0].company);
  return (
    <section id="experience" className="band">
      <div className="band-head">
        <h2>Experience</h2>
        <p>Most recent first. Select a role to see what I did there.</p>
      </div>
      <ol className="timeline">
        {roles.map((r) => {
          const isOpen = open === r.company;
          const id = `role-${r.company.replace(/\W+/g, '-')}`;
          return (
            <li key={r.company} className={`role ${isOpen ? 'is-open' : ''}`}>
              <span className="dates">{r.dates}</span>
              <div className="role-body">
                <button
                  className="role-toggle"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : r.company)}
                >
                  <span className="role-title">{r.title}, {r.company}</span>
                  <span className="role-meta">{r.sector}, {r.place}</span>
                </button>
                <ul id={id} className="role-points" hidden={!isOpen}>
                  {r.points.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="band">
      <div className="band-head">
        <h2>Skills, and where I used them</h2>
      </div>
      <table className="skills">
        <thead>
          <tr><th scope="col">Area</th><th scope="col">Tools and methods</th><th scope="col">Used at</th></tr>
        </thead>
        <tbody>
          {skills.map((s) => (
            <tr key={s.area}>
              <th scope="row">{s.area}</th>
              <td><ul className="chips">{s.items.map((it) => <li key={it}>{it}</li>)}</ul></td>
              <td className="used">{s.used}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Credentials() {
  return (
    <section className="band credentials">
      <div>
        <h2>Education</h2>
        <ul className="plain">
          {education.map((e) => (
            <li key={e.degree}><strong>{e.degree}</strong><span>{e.school}</span><span className="muted">{e.when}</span></li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Certifications</h2>
        <ul className="plain">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="inner">
      <h2>Hiring for AI or LLM engineering?</h2>
      <p>I'm open to new roles. Email is the fastest way to reach me.</p>
      <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
      <ul className="contact-links">
        <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
        <li className="muted">{profile.location}</li>
      </ul>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#systems">Skip to systems</a>
      <Header />
      <main>
        <Hero />
        <Systems />
        <Principles />
        <Experience />
        <Skills />
        <Credentials />
      </main>
      <Contact />
    </>
  );
}
