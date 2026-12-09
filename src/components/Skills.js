import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skills = [
  {
    category: 'Generative AI & LLMs',
    icon: '🧠',
    color: '#4f46e5',
    bg: 'rgba(79,70,229,0.06)',
    border: 'rgba(79,70,229,0.15)',
    items: ['Azure OpenAI', 'LangChain', 'RAG Systems', 'Prompt Engineering', 'LLM Optimization', 'GPT-4', 'Embeddings'],
    level: 95,
  },
  {
    category: 'Cloud & MLOps',
    icon: '☁️',
    color: '#0891b2',
    bg: 'rgba(8,145,178,0.06)',
    border: 'rgba(8,145,178,0.15)',
    items: ['AWS SageMaker', 'Azure AI Search', 'MLOps Pipelines', 'CI/CD for ML', 'Model Monitoring', 'Azure ML', 'Production Deployment'],
    level: 88,
  },
  {
    category: 'Data Engineering',
    icon: '⚙️',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.06)',
    border: 'rgba(99,102,241,0.15)',
    items: ['Apache Spark', 'AWS Glue', 'ETL Pipelines', 'SQL Optimization', 'Data Warehousing', 'Kafka', 'Large-Scale Processing'],
    level: 85,
  },
  {
    category: 'Machine Learning & NLP',
    icon: '📊',
    color: '#0d9488',
    bg: 'rgba(13,148,136,0.06)',
    border: 'rgba(13,148,136,0.15)',
    items: ['Python', 'scikit-learn', 'NLP Models', 'Predictive Analytics', 'Feature Engineering', 'TensorFlow', 'Model Evaluation'],
    level: 90,
  },
];

function SkillBar({ level, color, inView }) {
  return (
    <div style={{
      height: 5, background: '#e2e8f0',
      borderRadius: 4, marginTop: 16, overflow: 'hidden',
    }}>
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
        style={{
          height: '100%',
          background: `linear-gradient(90deg, ${color}, ${color}bb)`,
          borderRadius: 4,
        }}
      />
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="skills" className="section" ref={ref}
      style={{ background: '#f8fafc' }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span style={{
            fontSize: 12, fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#6366f1', display: 'block', marginBottom: 12,
          }}>Expertise</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#0f172a' }}>
            Top <span className="gradient-text">Skills</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: 15, marginTop: 12, maxWidth: 480, margin: '12px auto 0' }}>
            Full-stack AI engineering from data pipelines to LLM production systems
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
        }}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              style={{
                padding: '28px',
                background: `${skill.bg}`,
                border: `1.5px solid ${skill.border}`,
                borderRadius: 20,
                boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
                transition: 'box-shadow 0.3s ease',
                cursor: 'default',
                backgroundColor: '#ffffff',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 32px ${skill.color}18`}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 1px 6px rgba(0,0,0,0.04)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: skill.bg, border: `1px solid ${skill.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22,
                }}>{skill.icon}</div>
                <div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', lineHeight: 1.3 }}>
                    {skill.category}
                  </h3>
                  <span style={{ fontSize: 13, color: skill.color, fontWeight: 700 }}>
                    {skill.level}% Proficiency
                  </span>
                </div>
              </div>

              <SkillBar level={skill.level} color={skill.color} inView={inView} />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 18 }}>
                {skill.items.map((item) => (
                  <span key={item} style={{
                    padding: '4px 10px',
                    background: skill.bg,
                    border: `1px solid ${skill.border}`,
                    borderRadius: 50, fontSize: 12,
                    color: skill.color, fontWeight: 600,
                  }}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{ marginTop: 48 }}
        >
          <p style={{
            textAlign: 'center', fontSize: 12, color: '#94a3b8',
            fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20,
          }}>Also proficient in</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            {['FastAPI', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'Redis',
              'HuggingFace', 'FAISS', 'Pinecone', 'Azure AI Search', 'Azure AI Foundry', 'vLLM', 'Databricks', 'dbt',
            ].map((tool) => (
              <span key={tool} style={{
                padding: '7px 18px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: 50, fontSize: 13,
                color: '#64748b', fontWeight: 500,
                transition: 'all 0.2s ease', cursor: 'default',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
                onMouseEnter={e => { e.target.style.color = '#4f46e5'; e.target.style.borderColor = 'rgba(99,102,241,0.3)'; e.target.style.background = 'rgba(99,102,241,0.05)'; }}
                onMouseLeave={e => { e.target.style.color = '#64748b'; e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#ffffff'; }}
              >{tool}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
