import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const techStack = [
  { label: 'Python', icon: '🐍' },
  { label: 'Azure / AWS', icon: '☁️' },
  { label: 'LLMs', icon: '🤖' },
  { label: 'Vector Search', icon: '🔍' },
  { label: 'MLOps', icon: '⚙️' },
  { label: 'LangChain', icon: '🔗' },
  { label: 'Apache Spark', icon: '⚡' },
  { label: 'SQL / NoSQL', icon: '🗄️' },
];

const highlights = [
  { num: '~5', label: 'Years of Experience', color: '#4f46e5' },
  { num: '3', label: 'Industries', color: '#0891b2' },
  { num: '10+', label: 'Production AI Systems', color: '#0d9488' },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <section id="about" className="section" ref={ref}
      style={{ background: '#ffffff' }}
    >
      <div className="container">
        <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          {/* Header */}
          <motion.div variants={itemVariants} style={{ marginBottom: 64, textAlign: 'center' }}>
            <span style={{
              fontSize: 12, fontWeight: 700, letterSpacing: '0.15em',
              textTransform: 'uppercase', color: '#6366f1', display: 'block', marginBottom: 12,
            }}>About Me</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0f172a', marginBottom: 16 }}>
              Building AI That{' '}
              <span className="gradient-text">Actually Works</span>
            </h2>
            <p style={{ fontSize: 17, color: '#64748b', maxWidth: 560, margin: '0 auto' }}>
              From concept to production — I turn complex AI ideas into reliable systems that deliver real business value.
            </p>
          </motion.div>

          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: 40, alignItems: 'start',
          }} className="about-grid">

            {/* Left */}
            <motion.div variants={itemVariants}>
              <div style={{
                padding: '32px',
                background: 'linear-gradient(135deg, #eef2ff 0%, #f0fdff 100%)',
                border: '1px solid rgba(99,102,241,0.15)',
                borderRadius: 20,
                marginBottom: 24,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: 'rgba(99,102,241,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20,
                  }}>🧠</div>
                  <h3 style={{ fontSize: 20, color: '#0f172a' }}>What I Do</h3>
                </div>
                <p style={{ color: '#475569', lineHeight: 1.8, fontSize: 15 }}>
                  I build AI systems that move beyond experiments and into everyday business workflows —
                  chatbots, document processing, and automation tools where{' '}
                  <span style={{ color: '#4f46e5', fontWeight: 600 }}>performance</span>,{' '}
                  <span style={{ color: '#4f46e5', fontWeight: 600 }}>accuracy</span>, and{' '}
                  <span style={{ color: '#4f46e5', fontWeight: 600 }}>maintainability</span> all matter.
                </p>
                <div style={{
                  marginTop: 24, padding: '16px 20px',
                  background: 'rgba(8,145,178,0.06)',
                  borderRadius: 12, borderLeft: '3px solid #0891b2',
                }}>
                  <p style={{ color: '#475569', fontSize: 14, fontStyle: 'italic' }}>
                    "Specializing in LLMs, RAG systems, and Azure OpenAI — bridging the gap between cutting-edge AI research and production-ready solutions."
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 14 }}>
                {highlights.map((h) => (
                  <motion.div key={h.label} whileHover={{ scale: 1.05, y: -4 }}
                    style={{
                      flex: 1, padding: '20px 14px',
                      background: '#ffffff',
                      border: `1.5px solid ${h.color}25`,
                      borderRadius: 14, textAlign: 'center',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                      cursor: 'default',
                    }}
                  >
                    <div style={{
                      fontSize: '1.8rem', fontWeight: 800, color: h.color,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}>{h.num}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500, marginTop: 4 }}>{h.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right - Tech */}
            <motion.div variants={itemVariants}>
              <h3 style={{ fontSize: 18, color: '#0f172a', marginBottom: 20, fontWeight: 700 }}>
                Tech I Work With
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {techStack.map((tech, i) => (
                  <motion.div key={tech.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.07, duration: 0.4 }}
                    whileHover={{ scale: 1.04, borderColor: 'rgba(99,102,241,0.4)' }}
                    style={{
                      padding: '14px 16px', background: '#f8fafc',
                      border: '1px solid #e2e8f0', borderRadius: 12,
                      display: 'flex', alignItems: 'center', gap: 10,
                      cursor: 'default', transition: 'all 0.2s ease',
                    }}
                  >
                    <span style={{ fontSize: 20 }}>{tech.icon}</span>
                    <span style={{ color: '#334155', fontSize: 14, fontWeight: 600 }}>{tech.label}</span>
                  </motion.div>
                ))}
              </div>

              <div style={{ marginTop: 24 }}>
                <p style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
                  Domain Experience
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {['Telecom', 'Healthcare', 'Fintech'].map((domain) => (
                    <span key={domain} style={{
                      padding: '6px 18px',
                      background: 'rgba(99,102,241,0.07)',
                      border: '1px solid rgba(99,102,241,0.2)',
                      borderRadius: 50, fontSize: 13,
                      color: '#4f46e5', fontWeight: 600,
                    }}>{domain}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
