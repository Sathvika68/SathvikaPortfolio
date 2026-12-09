import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const roles = [
  'AI Engineer',
  'Healthcare AI Builder',
  'Generative AI Engineer',
  'LLM Systems Architect',
  'RAG Pipeline Builder',
  'MLOps Specialist',
];

function FloatingOrb({ x, y, size, color, duration }) {
  return (
    <motion.div
      style={{
        position: 'absolute', left: x, top: y,
        width: size, height: size, borderRadius: '50%',
        background: color, filter: 'blur(70px)',
        opacity: 0.25, pointerEvents: 'none',
      }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.32, 0.2] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 65);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 38);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const stats = [
    { value: '5+', label: 'Years Experience' },
    { value: '3', label: 'Industries' },
    { value: '10+', label: 'AI Systems Built' },
    { value: '27%', label: 'Avg Latency Cut' },
  ];

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(135deg, #fafbff 0%, #f0f4ff 40%, #f0fafa 100%)',
    }}>
      {/* Grid pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(99,102,241,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.05) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }} />

      {/* Orbs */}
      <FloatingOrb x="5%" y="15%" size={380} color="radial-gradient(circle, #c7d2fe, transparent)" duration={9} />
      <FloatingOrb x="65%" y="55%" size={320} color="radial-gradient(circle, #a5f3fc, transparent)" duration={11} />
      <FloatingOrb x="35%" y="75%" size={260} color="radial-gradient(circle, #ddd6fe, transparent)" duration={13} />

      <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: 100 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: 60, alignItems: 'center',
        }} className="hero-grid">

          {/* Left Content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '7px 16px',
                background: 'rgba(99,102,241,0.08)',
                border: '1px solid rgba(99,102,241,0.2)',
                borderRadius: 50, marginBottom: 24,
              }}
            >
              <div style={{
                width: 8, height: 8, borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 8px rgba(34,197,94,0.7)',
              }} />
              <span style={{ fontSize: 13, color: '#4f46e5', fontWeight: 600 }}>
                Open to Work · Irving, Texas
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                fontWeight: 900, lineHeight: 1.05,
                marginBottom: 16, color: '#0f172a',
              }}
            >
              Sathvika{' '}
              <span className="gradient-text">Reddy K</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                fontWeight: 700, color: '#4f46e5',
                marginBottom: 24, minHeight: '2.2rem',
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {displayed}
              <span className="cursor-blink" style={{ color: '#0891b2', marginLeft: 2 }}>|</span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              style={{ fontSize: 17, color: '#475569', maxWidth: 540, lineHeight: 1.8, marginBottom: 40 }}
            >
              AI Engineer with 5+ years of experience building production AI solutions
              across <span style={{ color: '#4f46e5', fontWeight: 600 }}>healthcare</span>,{' '}
              <span style={{ color: '#4f46e5', fontWeight: 600 }}>telecom</span>, and{' '}
              <span style={{ color: '#4f46e5', fontWeight: 600 }}>financial</span> domains.
              Specializing in LLMs, RAG systems, vLLM, and Azure AI Foundry.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
              style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
            >
              <a href="https://www.linkedin.com/in/sathvikareddy6678" target="_blank" rel="noreferrer" className="btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                Connect on LinkedIn
              </a>
              <a href="#contact" className="btn-outline">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Get in Touch
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              style={{ display: 'flex', gap: 32, marginTop: 56, flexWrap: 'wrap' }}
            >
              {stats.map((s, i) => (
                <motion.div key={s.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{
                    fontSize: '2rem', fontWeight: 800,
                    background: 'linear-gradient(135deg, #4f46e5, #0891b2)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500, marginTop: 2 }}>{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, type: 'spring', stiffness: 100 }}
            className="hero-visual"
            style={{ position: 'relative', width: 360, height: 360 }}
          >
            {/* Outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', inset: -20, borderRadius: '50%',
                border: '2px dashed rgba(99,102,241,0.25)',
              }}
            />
            {/* Inner ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', inset: 20, borderRadius: '50%',
                border: '1px dashed rgba(8,145,178,0.2)',
              }}
            />

            {/* Center circle */}
            <div style={{
              position: 'absolute', inset: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, #eef2ff 0%, #f0fdff 100%)',
              border: '1.5px solid rgba(99,102,241,0.2)',
              boxShadow: '0 8px 48px rgba(79,70,229,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="30" fill="rgba(99,102,241,0.08)" stroke="rgba(99,102,241,0.3)" strokeWidth="1.5"/>
                <path d="M35 50 Q35 35 50 35 Q65 35 65 50 Q65 65 50 65 Q35 65 35 50Z" fill="none" stroke="rgba(79,70,229,0.6)" strokeWidth="1.5"/>
                <circle cx="50" cy="50" r="5" fill="#6366f1"/>
                <line x1="50" y1="20" x2="50" y2="35" stroke="rgba(79,70,229,0.4)" strokeWidth="1.5"/>
                <line x1="50" y1="65" x2="50" y2="80" stroke="rgba(79,70,229,0.4)" strokeWidth="1.5"/>
                <line x1="20" y1="50" x2="35" y2="50" stroke="rgba(79,70,229,0.4)" strokeWidth="1.5"/>
                <line x1="65" y1="50" x2="80" y2="50" stroke="rgba(79,70,229,0.4)" strokeWidth="1.5"/>
                <circle cx="50" cy="20" r="4" fill="rgba(8,145,178,0.7)"/>
                <circle cx="50" cy="80" r="4" fill="rgba(8,145,178,0.7)"/>
                <circle cx="20" cy="50" r="4" fill="rgba(8,145,178,0.7)"/>
                <circle cx="80" cy="50" r="4" fill="rgba(8,145,178,0.7)"/>
              </svg>
            </div>

            {/* Floating chips */}
            {[
              { label: 'Azure OpenAI', x: -30, y: 30, color: '#4f46e5' },
              { label: 'LangChain', x: 255, y: 20, color: '#0891b2' },
              { label: 'RAG Systems', x: -40, y: 230, color: '#6366f1' },
              { label: 'MLOps', x: 260, y: 240, color: '#7c3aed' },
              { label: 'Python', x: 110, y: -22, color: '#0d9488' },
            ].map((chip, i) => (
              <motion.div key={chip.label}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                style={{
                  position: 'absolute', left: chip.x, top: chip.y,
                  padding: '6px 14px',
                  background: '#ffffff',
                  border: `1px solid ${chip.color}30`,
                  borderRadius: 50,
                  fontSize: 12, fontWeight: 600, color: chip.color,
                  whiteSpace: 'nowrap',
                  boxShadow: `0 2px 12px ${chip.color}18`,
                }}
              >{chip.label}</motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        style={{
          position: 'absolute', bottom: 32, left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}
      >
        <span style={{ fontSize: 11, color: '#94a3b8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            width: 20, height: 32,
            border: '1.5px solid rgba(99,102,241,0.3)',
            borderRadius: 10,
            display: 'flex', justifyContent: 'center', paddingTop: 6,
          }}
        >
          <div style={{ width: 4, height: 8, background: '#6366f1', borderRadius: 2 }} />
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-visual { display: none !important; }
        }
      `}</style>
    </section>
  );
}
