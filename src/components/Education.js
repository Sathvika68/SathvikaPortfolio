import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const degrees = [
  {
    degree: "Bachelor's Degree",
    field: 'Computer Science',
    school: 'Jawaharlal Nehru Technological University Hyderabad (JNTU)',
    flag: '🇮🇳', icon: '🎓',
    color: '#6366f1', bg: 'rgba(99,102,241,0.05)', border: 'rgba(99,102,241,0.15)',
  },
  {
    degree: "Master's Degree",
    field: 'Information Technology',
    school: 'Missouri University of Science and Technology',
    flag: '🇺🇸', icon: '🏛️',
    color: '#4f46e5', bg: 'rgba(79,70,229,0.05)', border: 'rgba(79,70,229,0.15)',
  },
];

const certifications = [
  {
    title: 'Microsoft Certified: Azure AI Engineer Associate',
    issuer: 'Microsoft',
    issued: 'Jan 2025', expires: 'Jan 2026',
    icon: '☁️', color: '#0078d4', badge: 'Microsoft',
  },
  {
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    issued: 'Jul 2025', expires: 'Jul 2028',
    icon: '🔶', color: '#f59e0b', badge: 'AWS',
  },
  {
    title: 'Business Analytics & Data Science',
    issuer: 'Southern University at New Orleans',
    issued: 'May 2023', expires: null,
    icon: '📊', color: '#0891b2', badge: 'SUNO',
    note: 'Data Warehousing, Data Visualization',
  },
  {
    title: 'Introduction to Programming Using Python',
    issuer: 'Udemy',
    issued: 'Aug 2022', expires: 'Sep 2026',
    icon: '🐍', color: '#16a34a', badge: 'Udemy',
  },
];

export default function Education() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="education" className="section" ref={ref}
      style={{ background: '#ffffff' }}
    >
      <div className="container">

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 80 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span style={{
              fontSize: 12, fontWeight: 700, letterSpacing: '0.15em',
              textTransform: 'uppercase', color: '#6366f1', display: 'block', marginBottom: 12,
            }}>Academic Background</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0f172a' }}>
              <span className="gradient-text">Education</span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
          }}>
            {degrees.map((d, i) => (
              <motion.div key={d.degree}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                style={{
                  padding: '32px',
                  background: '#f8fafc',
                  border: `1.5px solid ${d.border}`,
                  borderRadius: 20,
                  boxShadow: '0 1px 8px rgba(0,0,0,0.04)',
                  cursor: 'default',
                  position: 'relative', overflow: 'hidden',
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 32px ${d.color}15`}
                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 1px 8px rgba(0,0,0,0.04)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <span style={{ fontSize: 32 }}>{d.icon}</span>
                  <span style={{ fontSize: 24 }}>{d.flag}</span>
                </div>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: d.color,
                  textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8,
                }}>{d.degree}</div>
                <h3 style={{ fontSize: 22, color: '#0f172a', fontWeight: 800, marginBottom: 8 }}>
                  {d.field}
                </h3>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.6 }}>{d.school}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span style={{
              fontSize: 12, fontWeight: 700, letterSpacing: '0.15em',
              textTransform: 'uppercase', color: '#6366f1', display: 'block', marginBottom: 12,
            }}>Professional Credentials</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0f172a' }}>
              Licenses & <span className="gradient-text">Certifications</span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 18,
          }}>
            {certifications.map((cert, i) => (
              <motion.div key={cert.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                style={{
                  padding: '24px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderLeft: `4px solid ${cert.color}`,
                  borderRadius: 14,
                  boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
                  cursor: 'default',
                  transition: 'box-shadow 0.3s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = `0 6px 24px ${cert.color}15`}
                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 1px 6px rgba(0,0,0,0.04)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <span style={{ fontSize: 28 }}>{cert.icon}</span>
                  <span style={{
                    fontSize: 11, fontWeight: 700, color: cert.color,
                    padding: '3px 10px',
                    background: `${cert.color}10`,
                    border: `1px solid ${cert.color}25`,
                    borderRadius: 50,
                  }}>{cert.badge}</span>
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', marginBottom: 6, lineHeight: 1.4 }}>
                  {cert.title}
                </h3>
                <p style={{ fontSize: 13, color: '#64748b', marginBottom: cert.note ? 8 : 10 }}>{cert.issuer}</p>
                {cert.note && (
                  <p style={{
                    fontSize: 12, color: '#94a3b8', marginBottom: 10,
                    padding: '5px 10px', background: '#f8fafc',
                    borderRadius: 6, border: '1px solid #e2e8f0',
                  }}>{cert.note}</p>
                )}
                <div style={{ display: 'flex', gap: 12, fontSize: 12, color: '#94a3b8' }}>
                  <span>Issued {cert.issued}</span>
                  {cert.expires && <span>· Expires {cert.expires}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
