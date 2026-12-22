const USER = 'Dinesh5331';

const HELP = [
  ['Build ML systems end to end.', 'Data pipelines, models, retrieval, APIs and deployment, from raw data to something a user can open.'],
  ['Answer from sources.', 'Retrieval-augmented assistants that search documents, rerank the matches and cite where each answer came from.'],
  ['Make analysis easier to trust.', 'Backtests, validation checks and plain reports that show what a number means and where it stops being reliable.'],
  ['Test ideas against evidence.', 'Release gates, A/B tests, drift monitoring and frozen evaluations, so a model is judged before it ships.'],
  ['Reduce repetitive work.', 'OCR, document processing and job queues that take over manual steps.']
];

const TOOLS = {
  'Languages': ['Python', 'Java', 'C', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  'Machine learning': ['PyTorch', 'PyTorch Geometric', 'TensorFlow', 'scikit-learn', 'XGBoost', 'Random Forest', 'Graph neural networks', 'SMOTE'],
  'Language models and retrieval': ['RAG', 'FAISS', 'BM25', 'pgvector', 'Sentence-BERT', 'Cross-encoder reranking', 'Groq', 'Fireworks AI', 'Ollama', 'Tesseract OCR'],
  'Data and analysis': ['pandas', 'NumPy', 'Jupyter', 'MLflow', 'Data validation', 'Backtesting'],
  'Databases': ['PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'SQLite'],
  'Web and apps': ['FastAPI', 'Next.js', 'React', 'Node.js', 'Tkinter', 'REST APIs'],
  'Vision': ['MediaPipe', 'OpenCV'],
  'Delivery': ['Docker', 'GitHub Actions', 'Git', 'Render', 'Vercel']
};

const EXPERIENCE = [
  { id: 'apcob', jump: 'APCOB - Data analysis', logo: 'APCOB', title: 'Data Analyst',
    org: 'The Andhra Pradesh State Cooperative Bank Ltd. (APCOB)', when: 'Jun 2025 to Aug 2025',
    details: [['Role', 'Data Analyst'], ['Organization', 'The Andhra Pradesh State Cooperative Bank Ltd.'], ['Period', 'June 2025 to August 2025, three months'], ['Area', 'Data analytics and business intelligence']] },
  { id: 'hcltech', jump: 'HCLTech - Internship', logo: 'HCL', title: 'Intern',
    org: 'HCLTech', when: 'Mar 2025 to May 2025',
    details: [['Role', 'Intern'], ['Organization', 'HCLTech'], ['Period', 'March 2025 to May 2025, three months']] }
];

const EDUCATION = [
  { id: 'srm', logo: 'SRM', title: 'Bachelor of Technology, Computer Science',
    org: 'SRM University AP, Andhra Pradesh, India', when: 'Sep 2023 to Jun 2027',
    details: [['Degree', 'Bachelor of Technology (BTech)'], ['Field', 'Computer Science'], ['Status', 'Final year'], ['Focus', 'Deep learning, retrieval-augmented generation, and how reliable products are built behind the scenes']] }
];

const LANGUAGES = [
  ['English', 'Full professional'],
  ['Hindi', 'Limited working'],
  ['Telugu', 'Native or bilingual']
];

const CREDENTIALS = [
  { title: 'Oracle Certified Professional: Java SE 17 Developer', org: 'Oracle', when: 'Issued Feb 2026',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=E39457C6C0C3B858D521C4F2BFA4B953A98217ED8C0B9CD9CFFC75E156B59E62' },
  { title: 'The Complete SQL Bootcamp: Go from Zero to Hero', org: 'Udemy', when: 'Issued Feb 2025',
    id: 'UC-7cb9b72f-b59b-4daf-89e7-5f2b56972ecd' }
];

const CATEGORIES = ['AI and automation', 'Data and analysis', 'Software and tools', 'Research'];

// Each project: summary (one line), stats [[value, label]], built (how I built it), tools, demo (optional)
const PROJECTS = [
  { repo: 'TaxEase', title: 'TaxEase', cat: 'AI and automation', demo: 'https://tax-ease-ep2t.vercel.app',
    summary: 'Which ITR form should you file, and why? A rules engine picks the form from your tax documents, and a retrieval assistant answers questions on Indian income tax law with citations.',
    stats: [['Form 16, AIS, TIS', 'documents read'], ['Cited', 'every law passage']],
    built: [
      'A deterministic rules engine chooses the form and says which rule failed, because a language model can state eligibility rules wrongly.',
      'Reads Form 16 with OCR, and AIS and TIS for sales of securities, property and crypto. Keeps the result provisional until open questions are answered.',
      'Hybrid retrieval with cross-encoder reranking. Every law passage carries its Act, section and page, because the 1961 and 2025 Acts number sections differently.',
      'Decision support only: it does not file returns or give tax advice.'
    ],
    tools: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'OCR', 'RAG'] },
  { repo: 'amd-hackathon', title: 'Validator-gated AI agent', cat: 'AI and automation',
    summary: 'A token-efficient agent for the AMD Developer Hackathon. Local solvers handle what they can, models handle the rest, and every answer is checked before it is accepted.',
    stats: [['86.36%', '38 of 44 tasks, frozen evaluation'], ['0', 'tokens for high-confidence local solves'], ['600 s', 'global deadline']],
    built: [
      'Classifies each task locally with deterministic signals, with no API call.',
      'Solves high-confidence arithmetic and exact tasks with zero inference tokens.',
      'Routes the rest to Fireworks models from cheap to expensive tiers, and retries by escalating the tier.',
      'Validates syntax, structure, labels and task-specific constraints, then writes a normalized results file inside the competition container contract.'
    ],
    tools: ['Python', 'Fireworks AI', 'Docker'] },
  { repo: 'Lenny-Podcast', title: 'Lenny Growth Assistant', cat: 'AI and automation',
    summary: 'A research workspace that answers product and growth questions from podcast transcripts, with grounded citations.',
    stats: [['Cited', 'answers from transcripts']],
    built: [
      'Ingests podcast transcripts into a vector store and answers questions with citations to the source.',
      'Chat, sessions, sources and an artifact viewer in a React interface over a FastAPI backend.',
      'Generates essays and renders Markdown and HTML artifacts from the research.'
    ],
    tools: ['React', 'FastAPI', 'pgvector', 'Docker', 'RAG'] },
  { repo: 'SHL', title: 'SHL Assessment Recommender', cat: 'AI and automation',
    summary: 'A multi-turn agent that recommends assessments from a job description or hiring context, grounded in the real SHL product catalog.',
    stats: [['Multi-turn', 'clarify, refine, compare']],
    built: [
      'Stateless chat API: each call carries the full conversation, and the reply includes recommended assessments with catalog links.',
      'Handles clarification, refinement and comparison, and only recommends items found in the catalog.',
      'Cached embeddings make the agent ready in about a second after the first run.'
    ],
    tools: ['Python', 'FastAPI', 'Groq'] },
  { repo: 'LexAssist', title: 'LexAssist', cat: 'AI and automation',
    summary: 'A retrieval-augmented system for legal documents that rewrites vague questions into formal legal language before searching.',
    stats: [['FAISS', 'vector search']],
    built: [
      'Adaptive query rewriting expands a vague question into formal legal language.',
      'Dynamic retrieval decides how many chunks it needs, and a similarity threshold drops weak context.',
      'Strict prompting keeps answers inside the retrieved documents to prevent hallucination.'
    ],
    tools: ['Python', 'FAISS', 'RAG'] },
  { repo: 'airconnex', title: 'AirConnex', cat: 'Data and analysis', demo: 'https://airconnex.onrender.com/',
    summary: 'Can a passenger make a connecting flight? A classifier labels each connection Safe, Tight or Risky across 50 airports. All data is simulated.',
    stats: [['50', 'airports'], ['3', 'risk classes']],
    built: [
      'Computes the time margin from the connection window, arrival delay, walking, security, immigration, congestion and baggage.',
      'MLOps pipeline with a release gate, champion and challenger A/B testing, and drift monitoring.',
      'Deployed on Render with GitHub Actions. A learning project, not for real travel decisions.'
    ],
    tools: ['Python', 'XGBoost', 'Random Forest', 'GitHub Actions', 'Render'] },
  { repo: 'Vulnerability-Patch-Priority', title: 'Which flaws to patch first', cat: 'Data and analysis',
    summary: 'A backtest of whether CVSS, EPSS or a blend of the two covers more of the flaws that attackers went on to exploit.',
    stats: [['57', 'exploited flaws tracked'], ['15', 'caught by the blend, K = 1,000'], ['5', 'caught by CVSS, K = 1,000']],
    built: [
      'Replays four dates in 2025, ranks flaws published by each date, and counts how many reached the CISA Known Exploited Vulnerabilities catalog in the next 90 days.',
      'Compares CVSS only, EPSS only and a blend of 0.7 × EPSS percentile and 0.3 × CVSS ÷ 10.',
      'EPSS and the blend beat CVSS at every K. At K = 1,000 even the best method missed 42 of 57.',
      'Totals match across SQLite, Databricks SQL and Snowflake, with data quality checks.'
    ],
    tools: ['Python', 'SQL', 'SQLite', 'Databricks SQL', 'Snowflake'] },
  { repo: 'Erythemato-Squamous', title: 'Skin disease classifier', cat: 'Data and analysis',
    summary: 'A machine learning pipeline, web app and REST API that classify six erythemato-squamous skin diseases. A research demo, not a medical device.',
    stats: [['366', 'patients, UCI Dermatology'], ['6', 'disease classes'], ['5', 'models compared']],
    built: [
      'Validates the data, makes a stratified 80/20 split, and compares five models with 5-fold cross-validation.',
      'Median imputation, correlated-feature removal, scaling and SMOTE for the small classes.',
      'The build fails if macro F1 drops below 0.90, so only a model that passes the gate is saved.',
      'Experiments tracked with MLflow, with CI/CD on GitHub Actions and a Docker image.'
    ],
    tools: ['Python', 'scikit-learn', 'MLflow', 'Docker', 'GitHub Actions'] },
  { repo: 'Rumor-detection-time-window-propagation', title: 'Rumour detection on Twitter threads', cat: 'Research',
    summary: 'Classifies Twitter threads as rumour or non-rumour using time windows, propagation graphs and semantic graphs on the PHEME dataset.',
    stats: [['0.870', 'accuracy'], ['0.939', 'AUC'], ['5,802', 'threads, 102,440 tweets']],
    built: [
      'Splits each event into time windows, then builds a reply graph and a semantic graph per window using Sentence-BERT embeddings.',
      'Clusters each window with Markov clustering and feeds tweet, cluster and window nodes into a graph attention network.',
      'Blends the graph model with a TF-IDF and logistic regression text model.',
      'Documents the validity review, including near-duplicate leakage in the random split and leave-one-event-out results.'
    ],
    tools: ['Python', 'PyTorch Geometric', 'Sentence-BERT', 'scikit-learn'] },
  { repo: 'LinguaSign', title: 'LinguaSign', cat: 'Research',
    summary: 'Real-time sign recognition from a webcam, using hand landmarks and a graph neural network.',
    stats: [['21', 'hand landmarks per frame']],
    built: [
      'Detects 21 hand landmarks with MediaPipe and normalizes them relative to the wrist.',
      'Turns each hand into a graph and trains a graph convolutional network with PyTorch Geometric.',
      'Runs live inference in the webcam, smoothing recent predictions and showing the sign with its confidence.'
    ],
    tools: ['Python', 'PyTorch Geometric', 'MediaPipe', 'OpenCV'] },
  { repo: 'Resenas', title: 'Resenas', cat: 'Software and tools',
    summary: 'A hotel review sentiment analyzer with user sign-up and a React interface.',
    stats: [['Bi-LSTM', 'stacked model']],
    built: [
      'Trains a stacked Bi-LSTM that labels a review positive or negative.',
      'FastAPI backend with a SQLite user database, and a React frontend with sign-up, login and review submission.'
    ],
    tools: ['Python', 'TensorFlow', 'FastAPI', 'React', 'SQLite'] },
  { repo: 'QueueCTL', title: 'QueueCTL', cat: 'Software and tools',
    summary: 'A command-line background job queue with persistent storage, retries, exponential backoff and a dead letter queue.',
    stats: [['0', 'external dependencies']],
    built: [
      'Stores jobs in SQLite in WAL mode, with parallel workers started and stopped from the command line.',
      'Retries failed jobs with exponential backoff, then moves them to a dead letter queue that can be listed and retried.',
      'Configuration such as max retries and backoff base is persisted and applied to the next job a worker claims.'
    ],
    tools: ['Python', 'SQLite', 'CLI'] }
];

const HIDE = ['Personal-website', 'Dinesh5331', 'Dinesh5331.github.io'];
