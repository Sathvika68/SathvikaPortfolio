import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const contactInfo = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      label: 'LinkedIn', value: 'linkedin.com/in/sathvikareddy6678',
      href: 'https://www.linkedin.com/in/sathvikareddy6678', color: '#0077b5',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      label: 'Email', value: 'sathvikareddy507@gmail.com',
      href: 'mailto:sathvikareddy507@gmail.com', color: '#4f46e5',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: 'Location', value: 'Irving, Texas, United States',
      href: null, color: '#0891b2',
    },
  ];

  const badges = [
    { icon: '📍', label: 'United States', color: '#db2777', bg: 'rgba(219,39,119,0.06)' },
    { icon: '💼', label: 'Open to Work', color: '#16a34a', bg: 'rgba(22,163,74,0.06)' },
    { icon: '🤝', label: 'Contract / Full-time', color: '#d97706', bg: 'rgba(217,119,6,0.06)' },
  ];

  return (
    <section id="contact" className="section" ref={ref}
      style={{ background: '#f8fafc', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute', bottom: -60, left: '50%',
        transform: 'translateX(-50%)',
        width: 600, height: 300,
        background: 'radial-gradient(ellipse, rgba(99,102,241,0.08), transparent)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span style={{
            fontSize: 12, fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#6366f1', display: 'block', marginBottom: 12,
          }}>Get in Touch</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0f172a', marginBottom: 16 }}>
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p style={{ fontSize: 17, color: '#64748b', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
            Open to <strong style={{ color: '#4f46e5' }}>contract and full-time</strong> Generative AI roles.
            Always excited to connect, collaborate, and explore what's next in AI.
          </p>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 40, maxWidth: 900, margin: '0 auto',
        }} className="contact-grid">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', marginBottom: 24 }}>Reach Out</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
              {contactInfo.map((info) => (
                <motion.a
                  key={info.label}
                  href={info.href || undefined}
                  target={info.href && !info.href.startsWith('mailto') ? '_blank' : undefined}
                  rel="noreferrer"
                  whileHover={{ x: 5 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '16px 20px',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 12,
                    textDecoration: 'none',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                    cursor: info.href ? 'pointer' : 'default',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${info.color}40`;
                    e.currentTarget.style.boxShadow = `0 4px 16px ${info.color}12`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)';
                  }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: `${info.color}10`,
                    border: `1px solid ${info.color}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: info.color, flexShrink: 0,
                  }}>{info.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {info.label}
                    </div>
                    <div style={{ fontSize: 14, color: '#334155', fontWeight: 600, marginTop: 2 }}>
                      {info.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {badges.map((badge) => (
                <div key={badge.label} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '11px 16px',
                  background: badge.bg,
                  border: `1px solid ${badge.color}15`,
                  borderRadius: 10,
                }}>
                  <span style={{ fontSize: 16 }}>{badge.icon}</span>
                  <span style={{ fontSize: 14, color: badge.color, fontWeight: 600 }}>{badge.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right CTA */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              padding: '40px',
              background: 'linear-gradient(135deg, #eef2ff 0%, #f0fdff 100%)',
              border: '1.5px solid rgba(99,102,241,0.2)',
              borderRadius: 24,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              textAlign: 'center', gap: 24,
              boxShadow: '0 4px 24px rgba(79,70,229,0.08)',
            }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ fontSize: 56 }}
            >🤝</motion.div>

            <div>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 10 }}>
                Ready to Build Something Amazing?
              </h3>
              <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.7 }}>
                Whether you're looking to implement RAG systems, build LLM pipelines, or scale ML infrastructure — let's talk.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
              <a href="https://www.linkedin.com/in/sathvikareddy6678" target="_blank" rel="noreferrer"
                className="btn-primary" style={{ justifyContent: 'center' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                View LinkedIn Profile
              </a>
              <a href="mailto:sathvikareddy507@gmail.com" className="btn-outline" style={{ justifyContent: 'center' }}>
                Get in Touch
              </a>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{
            textAlign: 'center', marginTop: 80, paddingTop: 32,
            borderTop: '1px solid #e2e8f0',
          }}
        >
          <p style={{ fontSize: 13, color: '#cbd5e1' }}>
            © 2025 Sathvika Reddy K · Built with React & Framer Motion
          </p>
          <div style={{
            width: 40, height: 2,
            background: 'linear-gradient(90deg, #4f46e5, #0891b2)',
            margin: '12px auto 0', borderRadius: 2,
          }} />
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
