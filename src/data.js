// All site content lives here so it can be updated without touching layout code.
// Step kinds: 'data' = data in/out, 'model' = LLM step, 'code' = deterministic Python / services.

export const profile = {
  name: 'Sathvika Reddy K',
  role: 'AI Engineer',
  company: 'ERISA Recovery',
  location: 'Dallas–Fort Worth, Texas',
  email: 'sathvikareddy507@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sathvikareddy6678',
  github: 'https://github.com/Sathvika68',
};

export const method = [
  { kind: 'data', label: 'Messy real-world input', note: 'Case notes, medical records, call transcripts' },
  { kind: 'code', label: 'Protect it', note: 'OCR, PHI de-identification' },
  { kind: 'model', label: 'LLM reads and interprets the text' },
  { kind: 'code', label: 'Python decides', note: 'Calculations and business rules' },
  { kind: 'code', label: 'Prove it', note: 'Checked on historical records, shadow runs next to production' },
  { kind: 'data', label: 'Output people act on', note: 'Recommendations, timelines, summaries' },
];

export const systems = [
  {
    id: 'triage',
    name: 'AI Backlog Triage & Recommendation Engine',
    summary:
      'Reviews every record that has been open for 90+ days and recommends whether to close it, reassign it or follow up.',
    steps: [
      { kind: 'data', label: 'Records open 90+ days', note: 'SQL Server' },
      { kind: 'model', label: 'LLM reads the case notes' },
      { kind: 'code', label: 'Python applies calculations and decision rules' },
      { kind: 'code', label: 'Close, reassign or follow up' },
      { kind: 'data', label: 'Daily leadership report' },
    ],
    result: { figure: '30,000+', text: 'historical records used to validate the success-rate logic before it went live.' },
    points: [
      'The model only interprets free text. Every number and every rule runs in Python, so each recommendation can be traced.',
      'Runs daily and was approved for leadership reporting.',
    ],
    stack: ['Python', 'SQL Server', 'LLM', 'Prompt engineering'],
  },
  {
    id: 'timeline',
    name: 'Medical Document Timeline Summarizer',
    summary:
      'Turns scanned documents and medical record notes into a dated event timeline and an analysis report for analysts.',
    steps: [
      { kind: 'data', label: 'Scanned documents and medical notes' },
      { kind: 'code', label: 'OCR', note: 'Azure AI Document Intelligence' },
      { kind: 'code', label: 'PHI de-identification', note: 'Azure De-identification Service' },
      { kind: 'model', label: 'LLM on Azure AI Foundry' },
      { kind: 'code', label: 'Real values restored' },
      { kind: 'data', label: 'Dated timeline and analysis report' },
    ],
    result: { figure: 'PHI-safe', text: 'by design: the model only sees de-identified text, and real values are restored after the call.' },
    points: [
      'Rebuilt the on-prem service with FastAPI, vLLM and SSE streaming, then built the Azure version under the HIPAA BAA with a US Data Zone deployment.',
      'Benchmarked Foundry models against on-prem on real documents, and runs a nightly shadow job that writes to a separate table to compare accuracy and speed with production.',
    ],
    stack: ['FastAPI', 'vLLM', 'SSE', 'Azure AI Foundry', 'Document Intelligence', 'De-identification Service', 'Function Apps', 'Azure DevOps'],
  },
  {
    id: 'scoring',
    name: 'Similar-Case Scoring Engine',
    summary:
      'Finds past cases most like a new one and ranks them, so analysts can see how similar cases turned out.',
    steps: [
      { kind: 'data', label: 'New case' },
      { kind: 'data', label: 'Historical cases', note: 'Data warehouse' },
      { kind: 'code', label: 'Match across 3 tiers' },
      { kind: 'code', label: 'Apply 29 reason-code weights' },
      { kind: 'data', label: 'Ranked similar cases with outcomes' },
    ],
    result: { figure: '29', text: 'reason-code weights in a fully deterministic pipeline. No model in the loop, so results repeat exactly.' },
    points: [
      'Replaced the old approach with scoring that can be repeated and explained.',
      'Validated against data warehouse records and expert feedback.',
    ],
    stack: ['Python', 'SQL Server', 'Data warehouse', 'Weighted similarity scoring'],
  },
  {
    id: 'calls',
    name: 'LLM-Powered Call Summarization Pipeline',
    summary: 'Summarizes phone calls and attaches each summary to the right record.',
    steps: [
      { kind: 'data', label: 'Call transcript' },
      { kind: 'model', label: 'LLM summary', note: 'served with vLLM' },
      { kind: 'code', label: 'Two-tier verification' },
      { kind: 'data', label: 'Summary linked to the correct record' },
    ],
    result: { figure: '305', text: 'calls tested after adding two-tier verification to stop summaries landing on the wrong record.' },
    points: ['Migrated model serving from Ollama to vLLM.'],
    stack: ['Python', 'vLLM', 'Ollama', 'Prompt engineering'],
  },
];

export const principles = [
  {
    title: 'Models read, code decides',
    text: 'I use LLMs for what they are good at: reading messy text. Calculations and business rules stay in plain Python, where they can be tested and audited.',
  },
  {
    title: 'Protect the data before the model sees it',
    text: 'In healthcare work, PHI is de-identified before any model call and restored afterwards, on infrastructure covered by the right agreements.',
  },
  {
    title: 'Prove it on real records first',
    text: 'New logic is checked against historical data and run in shadow next to production before anyone relies on it.',
  },
];

export const roles = [
  {
    company: 'ERISA Recovery',
    sector: 'Healthcare revenue recovery',
    title: 'AI Engineer',
    dates: 'Jun 2026 – Present',
    place: 'Plano, Texas',
    points: [
      'Built the four systems above, from on-prem GPU serving with vLLM to Azure AI Foundry.',
      'Helped plan the on-prem to Azure migration (Container Apps, Function Apps, Azure DevOps CI/CD, Key Vault, managed identity) and moved AI services over one at a time to keep production stable.',
      'Found and fixed silent input truncation in a production LLM pipeline configured for a context window 4x larger than the model supported, and stopped the model inventing identifiers across 4 output modes.',
      'Set up shared infrastructure for long-running AI batch jobs, including a classifier that only fills empty fields and never overwrites analyst entries.',
    ],
  },
  {
    company: 'Verizon',
    sector: 'Telecom',
    title: 'Gen AI Engineer',
    dates: 'Nov 2025 – May 2026',
    place: 'Irving, Texas',
    points: [
      'Designed a GenAI architecture on Azure OpenAI that cut response latency by 27%.',
      'Raised LLM answer accuracy by 31% through prompt engineering and retrieval tuning.',
      'Shipped a RAG chatbot over internal knowledge bases with Azure AI Search, plus document summarization and Q&A pipelines.',
      'Built a FastAPI backend and UI for a real-time conversational experience.',
    ],
  },
  {
    company: 'Molina Healthcare',
    sector: 'Healthcare',
    title: 'AI/ML Engineer',
    dates: 'Aug 2023 – Oct 2025',
    place: 'Dallas, Texas',
    points: [
      'Improved prediction accuracy by 29% with machine learning models on healthcare data.',
      'Made Spark pipelines 30% faster and built ETL on AWS Glue.',
      'Built NLP classification for clinical documents and prototyped LLM summarization and entity extraction.',
    ],
  },
  {
    company: 'PayPal',
    sector: 'Fintech',
    title: 'Data Scientist',
    dates: 'Jun 2020 – Jul 2022',
    place: 'India',
    points: [
      'Built anomaly detection to flag fraudulent transactions.',
      'Improved model accuracy by 28% and SQL workflow performance by 22%.',
      'Built Python, Spark and SQL pipelines for enterprise reporting.',
    ],
  },
];

export const skills = [
  { area: 'LLMs and generative AI', items: ['Azure OpenAI', 'Azure AI Foundry', 'LangChain', 'RAG', 'Prompt engineering', 'LLM evaluation', 'Embeddings'], used: 'ERISA Recovery, Verizon' },
  { area: 'Model serving and APIs', items: ['vLLM', 'Ollama', 'GPU serving', 'FastAPI', 'SSE streaming', 'REST APIs'], used: 'ERISA Recovery, Verizon' },
  { area: 'Azure platform', items: ['Function Apps', 'Container Apps', 'AI Document Intelligence', 'De-identification Service', 'AI Search', 'Key Vault', 'Managed identity', 'Azure DevOps CI/CD'], used: 'ERISA Recovery, Verizon' },
  { area: 'Healthcare data and compliance', items: ['PHI de-identification', 'HIPAA', 'Clinical NLP'], used: 'ERISA Recovery, Molina Healthcare' },
  { area: 'Retrieval', items: ['FAISS', 'Azure AI Search', 'Pinecone', 'Weaviate', 'ChromaDB'], used: 'Verizon' },
  { area: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'NLP', 'Predictive modeling', 'Feature engineering'], used: 'Molina Healthcare, PayPal' },
  { area: 'Data engineering', items: ['Python', 'SQL Server', 'Apache Spark', 'AWS Glue', 'Airflow', 'Kafka', 'Snowflake'], used: 'Molina Healthcare, PayPal' },
  { area: 'Delivery', items: ['Docker', 'Kubernetes', 'MLflow', 'GitHub Actions', 'TypeScript', 'React'], used: 'Across roles' },
];

export const education = [
  { degree: 'M.S., Information Science', school: 'Missouri University of Science and Technology', when: '2022 – May 2024' },
  { degree: 'B.Tech, Computer Science', school: 'Teegala Krishna Reddy Engineering College', when: 'Aug 2017 – May 2021' },
];

export const certifications = [
  'Microsoft Certified: Azure AI Engineer Associate',
  'AWS Certified Cloud Practitioner',
  'Business Analytics and Data Science, Missouri University of Science and Technology',
  'Introduction to Python Programming, Udemy',
];
