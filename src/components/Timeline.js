import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const events = [
  {
    year: '2020–2022',
    role: 'Data Scientist',
    company: 'PayPal',
    location: 'Bengaluru, India',
    color: '#003087',
    bg: 'rgba(0,48,135,0.06)',
    icon: '💳',
    side: 'left',
  },
  {
    year: '2023–2025',
    role: 'AI/ML Engineer',
    company: 'Molina Healthcare',
    location: 'Dallas, TX',
    color: '#7c3aed',
    bg: 'rgba(124,58,237,0.06)',
    icon: '🏥',
    side: 'right',
  },
  {
    year: '2025–2026',
    role: 'Generative AI Engineer',
    company: 'Verizon',
    location: 'Irving, TX',
    color: '#4f46e5',
    bg: 'rgba(79,70,229,0.06)',
    icon: '📡',
    side: 'left',
  },
  {
    year: '2026–Present',
    role: 'AI Engineer',
    company: 'ERISA Recovery',
    location: 'Plano, TX',
    color: '#0d9488',
    bg: 'linear-gradient(135deg, rgba(13,148,136,0.08), rgba(8,145,178,0.05))',
    icon: '🏥',
    side: 'right',
    current: true,
  },
];

export default function Timeline() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section ref={ref} style={{
      padding: '100px 0',
      background: 'linear-gradient(180deg, #ffffff 0%, #f0f4ff 50%, #ffffff 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 80 }}
        >
          <span style={{
            fontSize: 12, fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#6366f1', display: 'block', marginBottom: 12,
          }}>Journey</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0f172a' }}>
            Career <span className="gradient-text">Timeline</span>
          </h2>
        </motion.div>

        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
            style={{
              position: 'absolute', left: '50%',
              transform: 'translateX(-50%)',
              width: 2, height: '100%',
              background: 'linear-gradient(180deg, rgba(99,102,241,0) 0%, rgba(99,102,241,0.4) 20%, rgba(8,145,178,0.4) 80%, rgba(8,145,178,0) 100%)',
              transformOrigin: 'top',
            }}
          />

          {events.map((event, i) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, x: event.side === 'left' ? -60 : 60 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.25, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              style={{
                display: 'flex',
                justifyContent: event.side === 'left' ? 'flex-start' : 'flex-end',
                marginBottom: 60, position: 'relative',
              }}
            >
              {/* Center dot */}
              <div style={{
                position: 'absolute', left: '50%', top: '50%',
                transform: 'translate(-50%, -50%)', zIndex: 2,
              }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.25, type: 'spring', stiffness: 200 }}
                  style={{
                    width: event.current ? 20 : 16,
                    height: event.current ? 20 : 16,
                    borderRadius: '50%',
                    background: event.current
                      ? 'linear-gradient(135deg, #4f46e5, #0891b2)'
                      : event.color,
                    border: '3px solid #fff',
                    boxShadow: event.current
                      ? '0 0 20px rgba(79,70,229,0.4)'
                      : `0 0 12px ${event.color}40`,
                  }}
                />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.03, y: -4 }}
                style={{
                  width: 'calc(50% - 40px)',
                  padding: '24px 28px',
                  background: event.current ? event.bg : '#ffffff',
                  border: event.current
                    ? '1.5px solid rgba(79,70,229,0.2)'
                    : '1px solid #e2e8f0',
                  borderRadius: 16,
                  boxShadow: event.current
                    ? '0 4px 24px rgba(79,70,229,0.1)'
                    : '0 1px 8px rgba(0,0,0,0.05)',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 24 }}>{event.icon}</span>
                  {event.current && (
                    <span style={{
                      fontSize: 11, fontWeight: 700, color: '#16a34a',
                      padding: '2px 10px',
                      background: 'rgba(22,163,74,0.08)',
                      border: '1px solid rgba(22,163,74,0.2)',
                      borderRadius: 50, letterSpacing: '0.08em',
                    }}>CURRENT</span>
                  )}
                </div>
                <div style={{
                  fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 4,
                  fontFamily: "'Space Grotesk', sans-serif",
                }}>{event.year}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: event.color, marginBottom: 2 }}>
                  {event.role}
                </div>
                <div style={{ fontSize: 13, color: '#475569', marginBottom: 2 }}>{event.company}</div>
                <div style={{ fontSize: 12, color: '#94a3b8' }}>{event.location}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
