import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const experiences = [
  {
    id: 'erisa',
    badge: 'Current Role',
    badgeColor: '#16a34a',
    badgeBg: 'rgba(22,163,74,0.08)',
    company: 'ERISA Recovery',
    title: 'AI Engineer',
    period: 'Jun 2026 – Present',
    location: 'Plano, Texas',
    logo: 'E',
    logoColor: '#0d9488',
    logoBg: 'rgba(13,148,136,0.08)',
    description: 'Building production LLM services for healthcare revenue recovery in a HIPAA-regulated environment, and moving AI workloads from on-prem GPU servers to Azure AI Foundry.',
    metrics: [
      { value: '30K+', label: 'Records Validated', color: '#0d9488', icon: '✅' },
      { value: '305', label: 'Calls Tested', color: '#4f46e5', icon: '📞' },
    ],
    highlights: [
      { title: 'AI Backlog Triage & Recommendation Engine', desc: 'LLM reads case notes while Python applies all calculations and decision rules; validated on 30,000+ historical records and approved for daily leadership reporting', icon: '🗂️' },
      { title: 'Medical Document Timeline Summarizer', desc: 'FastAPI + vLLM + SSE on-prem, plus an Azure AI Foundry version with OCR and PHI de-identification so the model only sees de-identified text', icon: '🩺' },
      { title: 'Similar-Case Scoring Engine', desc: 'Deterministic 3-tier matching with 29 reason-code weights, validated against warehouse records and expert feedback', icon: '🎯' },
      { title: 'LLM-Powered Call Summarization', desc: 'Two-tier verification fixed calls linked to the wrong records (tested on 305 calls); migrated serving from Ollama to vLLM', icon: '📞' },
      { title: 'Azure Migration & Reliability', desc: 'Function Apps, Container Apps, Azure DevOps CI/CD, Key Vault and managed identity; fixed silent input truncation in a production LLM pipeline', icon: '☁️' },
    ],
    tags: ['Azure AI Foundry', 'vLLM', 'FastAPI', 'Python', 'SQL Server', 'PHI De-identification', 'HIPAA'],
    cardBg: 'linear-gradient(135deg, rgba(13,148,136,0.05) 0%, rgba(255,255,255,1) 100%)',
    borderColor: 'rgba(13,148,136,0.22)',
  },
  {
    id: 'verizon',
    badge: 'Previous Role',
    badgeColor: '#4f46e5',
    badgeBg: 'rgba(79,70,229,0.08)',
    company: 'Verizon',
    title: 'Generative AI Engineer',
    period: 'Nov 2025 – May 2026',
    location: 'Irving, Texas · Hybrid',
    logo: 'V',
    logoColor: '#dc2626',
    logoBg: 'rgba(220,38,38,0.08)',
    description: 'Built production-grade GenAI systems for enterprise telecom operations, driving latency reduction and accuracy improvements across real-time AI applications.',
    metrics: [
      { value: '27%', label: 'Latency Reduction', color: '#4f46e5', icon: '⚡' },
      { value: '31%', label: 'Accuracy Gain', color: '#0891b2', icon: '🎯' },
    ],
    highlights: [
      { title: 'RAG Chatbot', desc: 'Enterprise chatbot using Azure OpenAI and vector search for contextual knowledge retrieval', icon: '🤖' },
      { title: 'Scalable GenAI Architecture', desc: 'Azure OpenAI for real-time conversational intelligence, optimized for low-latency responses', icon: '🏗️' },
      { title: 'Prompt Engineering', desc: 'Advanced prompt engineering and retrieval optimization for high-accuracy LLM responses', icon: '📝' },
      { title: 'AI Monitoring', desc: 'Feedback frameworks to track model performance and enable continuous improvement', icon: '📊' },
    ],
    tags: ['Azure OpenAI', 'RAG', 'LangChain', 'Vector Search', 'Python', 'MLOps'],
    cardBg: 'linear-gradient(135deg, rgba(79,70,229,0.04) 0%, rgba(255,255,255,1) 100%)',
    borderColor: 'rgba(79,70,229,0.18)',
  },
  {
    id: 'molina',
    badge: 'Earlier Experience',
    badgeColor: '#7c3aed',
    badgeBg: 'rgba(124,58,237,0.08)',
    company: 'Molina Healthcare',
    title: 'AI/ML Engineer',
    period: 'Aug 2023 – Oct 2025',
    location: 'Dallas, Texas · Hybrid',
    logo: 'M',
    logoColor: '#7c3aed',
    logoBg: 'rgba(124,58,237,0.08)',
    description: 'Developed ML models and data pipelines for large-scale healthcare analytics, improving clinical decision-making accuracy and processing performance.',
    metrics: [
      { value: '29%', label: 'Prediction Accuracy', color: '#7c3aed', icon: '🎯' },
      { value: '30%', label: 'Processing Boost', color: '#0d9488', icon: '🚀' },
    ],
    highlights: [
      { title: '29% Prediction Accuracy Improvement', desc: 'ML models using Python across large-scale healthcare datasets', icon: '📈' },
      { title: '30% Processing Performance Boost', desc: 'Distributed data pipelines using Apache Spark and AWS Glue', icon: '⚡' },
      { title: 'Clinical NLP & LLMs', desc: 'Text classification, summarization, and entity extraction from unstructured clinical data', icon: '🏥' },
    ],
    tags: ['Python', 'Apache Spark', 'AWS Glue', 'NLP', 'LLMs', 'scikit-learn'],
    cardBg: '#ffffff',
    borderColor: '#e2e8f0',
  },
  {
    id: 'paypal',
    badge: 'Earlier Experience',
    badgeColor: '#64748b',
    badgeBg: 'rgba(100,116,139,0.08)',
    company: 'PayPal',
    title: 'Data Scientist',
    period: 'Jun 2020 – Jul 2022',
    location: 'Bengaluru, India · Hybrid',
    logo: 'P',
    logoColor: '#003087',
    logoBg: 'rgba(0,48,135,0.08)',
    description: "Built fraud detection ML models and scalable data pipelines for one of the world's largest payment platforms.",
    metrics: [
      { value: '22%', label: 'Query Optimization', color: '#0891b2', icon: '⚡' },
    ],
    highlights: [
      { title: 'Fraud Detection', desc: 'ML models for anomaly detection, reducing risk exposure in transaction monitoring', icon: '🛡️' },
      { title: '22% Query Optimization', desc: 'Improved SQL performance enabling faster analytics for time-sensitive operations', icon: '🗄️' },
      { title: 'Data Pipelines', desc: 'Scalable pipelines using Python, Spark, and SQL for large-scale transactional datasets', icon: '🔄' },
    ],
    tags: ['Python', 'Spark', 'SQL', 'ML', 'Anomaly Detection', 'Data Engineering'],
    cardBg: '#ffffff',
    borderColor: '#e2e8f0',
  },
];

function ExperienceCard({ exp, index }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={{ marginBottom: 20 }}
    >
      <div style={{
        background: exp.cardBg,
        border: `1px solid ${exp.borderColor}`,
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
      }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(79,70,229,0.12)';
          e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = '0 1px 6px rgba(0,0,0,0.05)';
          e.currentTarget.style.borderColor = exp.borderColor;
        }}
      >
        {/* Header */}
        <div style={{
          padding: '26px 30px', cursor: 'pointer',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', gap: 20,
        }} onClick={() => setExpanded(!expanded)}>
          <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flex: 1 }}>
            <div style={{
              width: 50, height: 50, borderRadius: 14,
              background: exp.logoBg, border: `1px solid ${exp.logoColor}25`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, fontWeight: 800, color: exp.logoColor,
              fontFamily: "'Space Grotesk', sans-serif", flexShrink: 0,
            }}>{exp.logo}</div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
                  textTransform: 'uppercase', color: exp.badgeColor,
                  padding: '3px 10px', background: exp.badgeBg,
                  border: `1px solid ${exp.badgeColor}25`, borderRadius: 50,
                }}>{exp.badge}</span>
              </div>
              <h3 style={{
                fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 4,
                fontFamily: "'Space Grotesk', sans-serif",
              }}>
                {exp.title} — <span style={{ color: exp.logoColor }}>{exp.company}</span>
              </h3>
              <p style={{ color: '#94a3b8', fontSize: 13, fontStyle: 'italic' }}>
                {exp.period} · {exp.location}
              </p>
            </div>
          </div>

          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}
            style={{
              width: 30, height: 30, borderRadius: '50%',
              background: 'rgba(99,102,241,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#6366f1', flexShrink: 0,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </motion.div>
        </div>

        {/* Metrics */}
        <div style={{ padding: '0 30px 20px', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {exp.metrics.map((m) => (
            <div key={m.label} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '7px 16px',
              background: `${m.color}08`,
              border: `1px solid ${m.color}20`,
              borderRadius: 50,
            }}>
              <span>{m.icon}</span>
              <span style={{ fontSize: 15, fontWeight: 800, color: m.color }}>{m.value}</span>
              <span style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>{m.label}</span>
            </div>
          ))}
        </div>

        {/* Expandable */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{
                padding: '24px 30px 30px',
                borderTop: '1px solid #f1f5f9',
              }}>
                <p style={{ color: '#475569', fontSize: 15, marginBottom: 24, lineHeight: 1.75 }}>
                  {exp.description}
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 14, marginBottom: 24,
                }}>
                  {exp.highlights.map((h) => (
                    <motion.div key={h.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{
                        padding: '16px 18px',
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: 12,
                      }}
                    >
                      <div style={{ fontSize: 20, marginBottom: 8 }}>{h.icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#334155', marginBottom: 5 }}>{h.title}</div>
                      <div style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.6 }}>{h.desc}</div>
                    </motion.div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {exp.tags.map((tag) => (
                    <span key={tag} style={{
                      padding: '4px 12px',
                      background: 'rgba(99,102,241,0.07)',
                      border: '1px solid rgba(99,102,241,0.15)',
                      borderRadius: 50, fontSize: 12,
                      color: '#6366f1', fontWeight: 600,
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="experience" className="section" ref={ref}
      style={{ background: '#f8fafc' }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 56, textAlign: 'center' }}
        >
          <span style={{
            fontSize: 12, fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#6366f1', display: 'block', marginBottom: 12,
          }}>Career Journey</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0f172a' }}>
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: 15, marginTop: 10 }}>
            5+ years building AI across healthcare, telecom, and fintech
          </p>
        </motion.div>

        {experiences.map((exp, i) => (
          <ExperienceCard key={exp.id} exp={exp} index={i} />
        ))}
      </div>
    </section>
  );
}
