// Every line on the site comes from Sathvika K's resume.

export const profile = {
  name: 'Sathvika K',
  title: 'AI Engineer',
  intro: '5+ years building AI, ML and data solutions across healthcare, telecom and fintech. I build production LLM services, RAG systems and agentic workflows, and I keep LLMs to language tasks while calculations and decision rules run in deterministic code.',
  email: 'sathvikareddy507@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sathvikareddy6678',
  github: 'https://github.com/Sathvika68',
  location: 'Texas, USA',
};

export const summary = [
  'Currently building production LLM services for healthcare claims recovery in a HIPAA-regulated environment, including PHI de-identification, on-prem GPU model serving with vLLM, and migration of AI workloads to Azure.',
  'Builds production LLM applications: RAG systems, enterprise chatbots, document intelligence and agentic, multi-step workflows using LangChain, REST APIs and microservices.',
  'Strong in prompt engineering (zero-shot, few-shot, chain-of-thought), LLM evaluation and hallucination reduction.',
  'Develops retrieval solutions with FAISS, Pinecone, Weaviate and Azure AI Search, and data pipelines with Python, Spark and Airflow.',
  'Designs ML and NLP models with PyTorch, TensorFlow and Keras, and runs MLOps with MLflow, Docker, Kubernetes and CI/CD.',
  'Builds full-stack AI features with FastAPI backends, SSE streaming and React/TypeScript interfaces.',
];

export const highlights = [
  ['5+', 'years in AI, ML and data'],
  ['31%', 'higher LLM answer accuracy at Verizon'],
  ['27%', 'lower response latency at Verizon'],
  ['30,000+', 'records used to validate a production engine'],
];

export const showcase = {
  'LLM-Powered Aged Pipeline Analyzer': {
    summary: 'Recommends whether to close, reassign or follow up on every record open 90+ days. The LLM reads the notes; Python makes the call.',
    metric: ['30,000+', 'historical records used to validate it'],
    steps: [
      ['data', 'SQL Server', 'Pulls every record that has been open 90+ days.'],
      ['llm', 'LLM reads the notes', 'Reads and interprets the free-text case notes. It never makes the decision.'],
      ['code', 'Python rules', 'All calculations, success-rate logic and decision rules run in Python.'],
      ['out', 'Recommendation', 'Close, reassign or follow up, traceable to the rule that produced it.'],
      ['out', 'Daily leadership report', 'Runs every day and was approved for leadership reporting.'],
    ],
  },
  'Medical Document Timeline Summarizer': {
    summary: 'Turns long scanned documents and medical record notes into a dated event timeline and analysis report, with PHI removed before the model sees it.',
    metric: ['2', 'Foundry models tested against the on-prem version'],
    steps: [
      ['data', 'Scanned documents + notes', 'Scanned pages and medical record notes come in.'],
      ['code', 'Document Intelligence OCR', 'Turns the scanned pages into text.'],
      ['guard', 'De-identification', 'Azure De-identification Service removes PHI, so the LLM only sees de-identified text.'],
      ['llm', 'Foundry LLM', 'Writes the timeline and analysis. HIPAA BAA coverage confirmed; Data Zone keeps inference in the US.'],
      ['code', 'Restore real values', 'Real values are put back only after the model call.'],
      ['out', 'Timeline + report', 'Written to a results table. Runs as a nightly shadow job so it is compared with production first.'],
    ],
  },
};

export const verizonShowcase = {
  'Enterprise RAG Knowledge Assistant': {
    summary: 'A chatbot that answers questions from internal knowledge bases, grounded in the company\'s own documents instead of the model\'s memory.',
    metric: ['31%', 'higher answer accuracy'],
    steps: [
      ['data', 'User question', 'A question comes in through the real-time chat interface.'],
      ['code', 'Azure AI Search vector search', 'Finds the most relevant passages across internal knowledge bases.'],
      ['llm', 'Azure OpenAI', 'Answers using only the retrieved context. Prompt engineering and retrieval tuning raised accuracy 31%.'],
      ['code', 'FastAPI backend', 'Serves the conversation in real time. The GenAI architecture cut response latency 27%.'],
      ['out', 'Answer from company documents', 'Contextual answers across internal knowledge bases.'],
    ],
  },
  'LLM Conversational Agents': {
    summary: 'Agents that work through multi-step tasks by calling REST APIs and external tools, instead of only answering in text.',
    metric: ['27%', 'lower response latency across GenAI apps'],
    steps: [
      ['data', 'User request', 'A task that needs more than one step.'],
      ['llm', 'LLM agent reasons', 'Breaks the task into steps and decides which tool to call next.'],
      ['code', 'REST APIs + external tools', 'The agent calls APIs and tools to fetch data or take actions.'],
      ['llm', 'Agent reviews results', 'Uses the tool results to continue or finish the task.'],
      ['out', 'Task completed', 'Monitoring and feedback loops track performance in production.'],
    ],
  },
  'Clinical Text NLP and Summarization': {
    summary: 'Classifies clinical documents with NLP models, and prototyped LLM summarization and entity extraction for clinical text.',
    metric: ['29%', 'higher prediction accuracy across healthcare ML models'],
    steps: [
      ['data', 'Clinical documents', 'Clinical documents and healthcare data come in.'],
      ['code', 'Spark + AWS Glue pipelines', 'Prepares large healthcare datasets; Spark pipelines ran 30% faster.'],
      ['ml', 'NLP text classification', 'Classifies clinical documents automatically for analytics and reporting.'],
      ['llm', 'LLM summarization (prototype)', 'Prototyped LLM summarization and entity extraction for clinical text.'],
      ['out', 'Labeled documents + insights', 'Feeds downstream analytics and reporting.'],
    ],
  },
  'Fraud Anomaly Detection': {
    summary: 'Flags fraudulent transactions with machine learning anomaly detection, so suspicious activity is caught early.',
    metric: ['28%', 'higher analytical accuracy on financial data'],
    steps: [
      ['data', 'Transactions', 'Financial transaction data comes in.'],
      ['code', 'Python, Spark + SQL pipelines', 'Builds clean, reliable datasets; SQL workflows were made 22% faster.'],
      ['code', 'Feature engineering', 'Turns raw transactions into signals the model can learn from.'],
      ['ml', 'ML anomaly detection', 'Scores each transaction and flags the unusual ones.'],
      ['out', 'Flagged transactions + dashboards', 'Supports proactive fraud monitoring and reporting.'],
    ],
  },
};

export const projects = [
  {
    name: 'LLM-Powered Aged Pipeline Analyzer',
    where: 'ERISA Recovery',
    flow: ['SQL Server: records open 90+ days', 'LLM reads the case notes', 'Python applies calculations and decision rules', 'Close / reassign / follow-up recommendation', 'Daily leadership report'],
    points: [
      'The LLM only reads and interprets free-text notes. All math, success-rate logic and decision rules run in Python, so every recommendation can be traced and checked.',
      'Validated the success-rate logic against 30,000+ historical records. It runs daily and was approved for daily leadership reporting.',
    ],
    tech: ['Python', 'SQL Server', 'LLM', 'Prompt Engineering', 'Rule-Based Decision Logic', 'Data Validation', 'Scheduled Batch Jobs', 'Reporting'],
  },
  {
    name: 'Medical Document Timeline Summarizer',
    where: 'ERISA Recovery',
    flow: ['Scanned documents + medical record notes', 'Document Intelligence OCR', 'Azure De-identification Service', 'Foundry LLM', 'Real values restored', 'Dated event timeline + analysis report', 'Results table'],
    points: [
      'Rebuilt the on-prem service with FastAPI, vLLM and SSE streaming, then built an Azure version where the LLM only sees de-identified text, with HIPAA BAA coverage confirmed and Data Zone deployment so inference stays in the US.',
      'Compared gpt-5-nano and gpt-5.6-luna against the on-prem model on the same real documents. Runs as a nightly shadow job on an Azure Function App (managed identity, Azure DevOps CI/CD), writing to a separate table so accuracy and speed can be compared with production.',
    ],
    tech: ['FastAPI', 'vLLM', 'SSE', 'Azure AI Foundry', 'Document Intelligence', 'De-identification Service', 'Function Apps', 'Azure DevOps'],
  },
];

export const verizonProjects = [
  {
    name: 'Enterprise RAG Knowledge Assistant',
    where: 'Verizon',
    points: [
      'Designed and deployed a RAG-based enterprise chatbot using Azure OpenAI and Azure AI Search vector search for contextual question answering across internal knowledge bases.',
      'Improved LLM response accuracy by 31% through prompt engineering and retrieval optimization.',
      'Built an end-to-end application with FastAPI backend APIs for a real-time conversational experience.',
    ],
    tech: ['Azure OpenAI', 'Azure AI Search', 'RAG', 'Vector Search', 'Prompt Engineering', 'FastAPI', 'Python'],
  },
  {
    name: 'LLM Conversational Agents',
    where: 'Verizon',
    points: [
      'Developed LLM-powered conversational agents that integrate REST APIs and external tools for multi-step reasoning and task automation.',
      'Designed a scalable GenAI architecture on Azure OpenAI that cut response latency 27%, and optimized inference pipelines to lower operational cost.',
      'Built AI monitoring and feedback mechanisms, secure API gateways and CI/CD for AI applications.',
    ],
    tech: ['LLM Agents', 'Tool Calling', 'REST APIs', 'Azure OpenAI', 'CI/CD', 'Monitoring'],
  },
  {
    name: 'Clinical Text NLP and Summarization',
    where: 'Molina Healthcare',
    points: [
      'Built NLP text-classification models for clinical documents and prototyped LLM-based summarization and entity extraction for clinical text.',
      'Designed Spark pipelines that processed large healthcare datasets 30% faster, and built ETL pipelines with AWS Glue.',
    ],
    tech: ['Python', 'NLP', 'Text Classification', 'LLM Summarization', 'Entity Extraction', 'Spark', 'AWS Glue'],
  },
  {
    name: 'Fraud Anomaly Detection',
    where: 'PayPal',
    points: [
      'Built machine learning anomaly detection to flag fraudulent transactions for proactive monitoring.',
      'Built data models in Python and SQL that improved analytical accuracy 28%, and made SQL workflows 22% faster.',
    ],
    tech: ['Python', 'SQL', 'Spark', 'Anomaly Detection', 'Feature Engineering', 'Machine Learning'],
  },
];

export const jobs = [
  {
    company: 'ERISA Recovery', note: 'Healthcare Revenue Solutions', role: 'AI Engineer', dates: 'Jun 2026 – Present', place: 'Plano, Texas',
    points: [
      'Built an LLM-powered Aged Pipeline Analyzer that recommends whether to close, reassign or follow up on claims open 90+ days, with all calculations and decision rules in Python. Validated against 30,000+ closed claims and approved for daily leadership reporting.',
      'Rebuilt the on-prem Claim Timeline Summarizer with FastAPI, vLLM and SSE streaming, then built an Azure AI Foundry version with a PHI-safe flow: OCR, then de-identification, so the LLM only sees de-identified text.',
      'Compared Foundry models against the on-prem version on the same real claims and deployed the chosen one as a nightly shadow run on an Azure Function App with managed identity and Azure DevOps CI/CD.',
      'Contributed to planning the on-prem to Azure migration (Container Apps, Function Apps, Key Vault, managed identity), moving AI workloads one service at a time to keep production stable.',
      'Rebuilt the Win Recall tool as a deterministic similar-claim scoring pipeline with 3 matching tiers and 29 denial-reason weights.',
      'Fixed call-to-claim mismatches in the phone call summary pipeline with two-tier verification, tested on 305 calls, and migrated its model serving from Ollama to vLLM.',
      'Found and fixed silent input truncation in a production LLM pipeline configured for a context window 4x larger than the model supported, and reworked prompts to stop the model making up identifiers.',
      'Set up a shared repository and common Azure infrastructure for long-running AI batch jobs, and diagnosed recurring nightly job failures (database connection timeouts), proposing 6 code fixes.',
    ],
  },
  {
    company: 'Verizon', role: 'Gen AI Engineer', dates: 'Nov 2025 – May 2026', place: 'Irving, Texas',
    points: [
      'Designed a GenAI architecture on Azure OpenAI that cut response latency 27% for real-time conversational applications.',
      'Raised LLM answer accuracy 31% for enterprise conversational AI through prompt engineering and retrieval tuning.',
      'Built and deployed a RAG chatbot on Azure OpenAI and Azure AI Search vector search that answers questions from internal knowledge bases.',
      'Built LLM conversational agents that call REST APIs and external tools to complete multi-step tasks.',
      'Built document summarization and Q&A pipelines with Azure AI Document Intelligence, automating data extraction that was previously reviewed by hand.',
      'Built the FastAPI backend for a real-time conversational app, with monitoring, user feedback loops and CI/CD for AI deployments.',
    ],
  },
  {
    company: 'Molina Healthcare', role: 'AI/ML Engineer', dates: 'Aug 2023 – Oct 2025', place: 'Dallas, Texas',
    points: [
      'Built machine learning models in Python for healthcare prediction tasks, improving prediction accuracy 29%.',
      'Built NLP text-classification models for clinical documents and prototyped LLM-based summarization and entity extraction for clinical text.',
      'Designed Spark pipelines that processed large healthcare datasets 30% faster, and built ETL pipelines with AWS Glue.',
      'Built predictive risk-assessment models and served them through APIs to enterprise applications.',
      'Automated data validation in Python and built real-time dashboards with cloud monitoring for healthcare reporting.',
    ],
  },
  {
    company: 'PayPal', role: 'Data Scientist', dates: 'Jun 2020 – Jul 2022', place: 'India',
    points: [
      'Built machine learning anomaly detection to flag fraudulent transactions for proactive monitoring.',
      'Built data models in Python and SQL that improved analytical accuracy 28% on financial datasets.',
      'Optimized SQL queries and data workflows, making analytics 22% faster for time-sensitive financial operations.',
      'Built Python, Spark and SQL pipelines, forecasting features and automated dashboards for financial reporting.',
    ],
  },
];

export const skills = [
  ['Programming', 'Python (Pandas, NumPy), SQL, JavaScript, TypeScript, React'],
  ['Generative AI & LLMs', 'Azure OpenAI / Azure AI Foundry, OpenAI API, Hugging Face, LangChain, LLM Agents, RAG, Prompt Engineering (Zero-shot / Few-shot / Chain-of-Thought), Embeddings, Vector Search, LLM Evaluation, Guardrails'],
  ['LLM Serving & APIs', 'vLLM, Ollama, GPU model serving, FastAPI, REST APIs, SSE streaming'],
  ['Machine Learning', 'PyTorch, TensorFlow, Keras, NLP, Predictive Modeling, Anomaly Detection, Feature Engineering, Model Evaluation'],
  ['MLOps & Deployment', 'MLflow, Docker, Kubernetes, CI/CD (Azure DevOps, Jenkins, GitHub Actions)'],
  ['Cloud', 'Azure (AI Foundry, OpenAI, Container Apps, Function Apps, AI Document Intelligence, De-identification Service, AI Search, Key Vault, Managed Identity, Azure SQL), AWS (S3, Lambda, Glue)'],
  ['Data Engineering', 'SQL Server, Snowflake, BigQuery, Apache Spark, Kafka, Airflow, ETL Pipelines'],
  ['Vector Databases', 'FAISS, Pinecone, Weaviate, ChromaDB, Azure AI Search'],
  ['Monitoring', 'Prometheus, Grafana, ELK Stack'],
  ['Security & Responsible AI', 'PHI de-identification, HIPAA, data minimization, access controls, SHAP, LIME'],
  ['Visualization', 'Power BI, Streamlit, Jupyter Notebooks'],
];

export const education = [
  ['Missouri University of Science and Technology', 'Master of Science, Information Science · GPA 3.7', '2022 – May 2024'],
  ['Teegala Krishna Reddy Engineering College', 'Bachelor of Technology, Computer Science · GPA 3.6', 'Aug 2017 – May 2021'],
];

export const certifications = [
  'Microsoft Certified: Azure AI Engineer Associate',
  'AWS Certified Cloud Practitioner',
  'Business Analytics and Data Science Certification, Missouri University of Science and Technology',
];
