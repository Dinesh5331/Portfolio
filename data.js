const USER = 'Dinesh5331';

const HELP = [
  ['Build software people can use.', 'Full-stack applications with FastAPI backends and React or Next.js interfaces, from API design to deployment.'],
  ['Ship AI features that hold up.', 'Retrieval-augmented assistants, LLM routing and output validation, with citations and fallbacks instead of unchecked answers.'],
  ['Engineer the data underneath.', 'Pipelines, SQL and ETL that move transactional and analytics data reliably, with validation and audit trails.'],
  ['Test ideas against evidence.', 'Release gates, A/B tests, drift monitoring and frozen evaluations, so a model is judged before it ships.'],
  ['Reduce repetitive work.', 'OCR, document processing and job queues that take over manual steps.']
];

const TOOLS = {
  'Languages': ['Python', 'Java', 'C', 'C++', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  'Backend and web': ['FastAPI', 'Pydantic', 'SQLAlchemy', 'JWT', 'bcrypt', 'Next.js', 'React', 'Vite', 'TailwindCSS', 'Node.js', 'Tkinter', 'REST APIs'],
  'Language models and retrieval': ['LLMs', 'RAG', 'LangChain', 'RAGAS', 'HuggingFace', 'OpenCLIP', 'OpenAI and Gemini APIs', 'NLTK', 'Reciprocal Rank Fusion', 'FAISS', 'BM25', 'pgvector', 'Sentence-BERT', 'Cross-encoder reranking', 'Groq', 'Fireworks AI', 'Ollama', 'Tesseract OCR'],
  'Machine learning': ['PyTorch', 'PyTorch Geometric', 'TensorFlow', 'Keras', 'torchvision', 'ResNet50', 'Transfer learning', 'KNN', 'YOLO', 'scikit-learn', 'XGBoost', 'Random Forest', 'Graph neural networks', 'SMOTE'],
  'Data and analysis': ['pandas', 'NumPy', 'Jupyter', 'MLflow', 'Data validation', 'Backtesting'],
  'Databases': ['PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'SQLite'],
  'Vision': ['MediaPipe', 'OpenCV', 'PyMuPDF'],
  'Delivery': ['Docker', 'GitHub Actions', 'Git', 'Render', 'Vercel']
};

const EXPERIENCE = [
  { id: 'apcob', jump: 'APCOB - Banking data', logo: 'APCOB', title: 'Intern, on-site',
    org: 'The Andhra Pradesh State Co-operative Bank Ltd', when: 'Jun 2025 to Aug 2025',
    details: [
      ['Reconciliation tool', 'Built a tool that matches and validates transactions across CBS, SFMS and settlement records, with automated discrepancy reports. It reduced manual effort by 90%.'],
      ['File processing', 'Built a GUI application that parses and validates multiple banking files, with ETL workflows that load into SQL Server using bulk inserts and stored procedures.'],
      ['SQL and reporting', 'Designed and optimized SQL queries to extract, transform, validate and aggregate large volumes of transactional data, for reporting pipelines, audit trails and better data quality.']
    ] },
  { id: 'hcltech', jump: 'HCLTech - Data pipeline', logo: 'HCL', title: 'Intern, remote',
    org: 'HCLTech', when: 'Mar 2025 to May 2025',
    details: [
      ['Data pipeline', 'Built a MySQL-based pipeline that stores videos, extracted frames and YOLO detection results for processing and analytics.'],
      ['Traffic model', 'Developed a KNN model for traffic congestion classification and fed its predictions into the traffic analytics workflow.']
    ] }
];

const EDUCATION = [
  { id: 'srm', logo: 'SRM', title: 'Bachelor of Technology, Computer Science and Engineering',
    org: 'SRM University AP, Andhra Pradesh, India', when: 'Sep 2023 to May 2027',
    details: [['Status', 'Final year, expected May 2027'], ['CGPA', '8.77'],
      ['Coursework', 'Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Design and Analysis of Algorithms, Machine Learning']] }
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
  { featured: true, repo: 'TaxEase', title: 'TaxEase', cat: 'AI and automation', demo: 'https://tax-ease-ep2t.vercel.app',
    image: { src: 'assets/projects/taxease-itr-form-check.jpg', w: 1280, h: 860, alt: 'TaxEase ITR Form Check page showing a recommended form, the reason, and the schedules to fill', caption: 'ITR Form Check page, run on synthetic data. Screenshot from the project README.' },
    summary: 'Which ITR form should you file, and why? A rules engine picks the form from your tax documents, and a retrieval assistant answers questions on Indian income tax law with citations.',
    stats: [['21 / 21', 'synthetic personas, correct form'], ['RAGAS', 'evaluated retrieval']],
    built: [
      'Replaces manual Form 16 entry with automated document extraction and review. The rules engine returned the expected ITR form for 21 of 21 synthetic test personas.',
      'RAG pipeline with section-aware chunking, Sentence Transformers embeddings and hybrid retrieval (BM25 and FAISS) fused by Reciprocal Rank Fusion, then cross-encoder reranking with source citations.',
      'LLM evaluation harness with a golden Q&A set and RAGAS metrics: faithfulness, answer relevancy, context precision and recall.',
      'OCR and LLM Form 16 pipeline (PyTesseract, Groq) with PAN masking. Decision support only: it does not file returns or give tax advice.'
    ],
    tools: ['Python', 'FastAPI', 'Groq', 'LangChain', 'FAISS', 'BM25', 'RAGAS', 'PyTesseract', 'PostgreSQL', 'Next.js', 'TypeScript'] },
  { featured: true, title: 'VisionEstate', cat: 'AI and automation', repoUrl: 'https://github.com/asrithtanniru/VisionEstate',
    flow: ['Listing images', 'ResNet50 room class', 'CLIP 512-d embeddings', 'FAISS cosine search', 'Search and duplicate flags'],
    summary: 'A real estate image analysis platform with room classification, natural-language image search and duplicate-listing detection.',
    stats: [['2nd runner-up', 'Datathon 2026'], ['512-d', 'CLIP embeddings']],
    built: [
      'Won 2nd Runner-Up at Datathon 2026, held at Coimbatore Institute of Technology.',
      'Fine-tuned ResNet50 with transfer learning for 5 room classes, with confidence thresholding for unknown images.',
      'Extracted structured metadata through multimodal LLM APIs (OpenAI and Gemini) with a heuristic fallback.',
      'Built a vector search pipeline with 512-dimensional CLIP embeddings and a FAISS cosine-similarity index for text-to-image retrieval and threshold-based duplicate detection, served by FastAPI.'
    ],
    tools: ['Python', 'PyTorch', 'ResNet50', 'OpenCLIP', 'FAISS', 'FastAPI', 'SQLite', 'Next.js', 'React'] },
  { featured: true, repo: 'amd-hackathon', title: 'Validator-gated AI agent', cat: 'AI and automation',
    flow: ['Classify task', 'Local solver, zero tokens', 'Route to model tier', 'Validate output', 'results.json'],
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
    flow: ['Transcripts', 'pgvector embeddings', 'Retrieve', 'Answer with citations', 'Artifact viewer'],
    summary: 'A research workspace that answers product and growth questions from podcast transcripts, with grounded citations.',
    stats: [['Cited', 'answers from transcripts']],
    built: [
      'Ingests podcast transcripts into a vector store and answers questions with citations to the source.',
      'Chat, sessions, sources and an artifact viewer in a React interface over a FastAPI backend.',
      'Generates essays and renders Markdown and HTML artifacts from the research.'
    ],
    tools: ['React', 'FastAPI', 'pgvector', 'Docker', 'RAG'] },
  { repo: 'SHL', title: 'SHL Assessment Recommender', cat: 'AI and automation',
    flow: ['Conversation history', 'Catalog retrieval', 'Groq model', 'Recommendations with links'],
    summary: 'A multi-turn agent that recommends assessments from a job description or hiring context, grounded in the real SHL product catalog.',
    stats: [['Multi-turn', 'clarify, refine, compare']],
    built: [
      'Stateless chat API: each call carries the full conversation, and the reply includes recommended assessments with catalog links.',
      'Handles clarification, refinement and comparison, and only recommends items found in the catalog.',
      'Cached embeddings make the agent ready in about a second after the first run.'
    ],
    tools: ['Python', 'FastAPI', 'Groq'] },
  { repo: 'LexAssist', title: 'LexAssist', cat: 'AI and automation',
    flow: ['User query', 'Adaptive rewrite', 'FAISS, dynamic top-k', 'Similarity filter', 'Grounded answer'],
    summary: 'A retrieval-augmented system for legal documents that rewrites vague questions into formal legal language before searching.',
    stats: [['FAISS', 'vector search']],
    built: [
      'Adaptive query rewriting expands a vague question into formal legal language.',
      'Dynamic retrieval decides how many chunks it needs, and a similarity threshold drops weak context.',
      'Strict prompting keeps answers inside the retrieved documents to prevent hallucination.'
    ],
    tools: ['Python', 'FAISS', 'RAG'] },
  { featured: true, repo: 'airconnex', title: 'AirConnex', cat: 'Data and analysis', demo: 'https://airconnex.onrender.com/',
    flow: ['Connection inputs', 'Margin calculation', 'Safe, Tight or Risky', 'Release gate', 'Drift monitoring'],
    summary: 'Can a passenger make a connecting flight? A classifier labels each connection Safe, Tight or Risky across 50 airports. All data is simulated.',
    stats: [['50', 'airports'], ['3', 'risk classes']],
    built: [
      'Computes the time margin from the connection window, arrival delay, walking, security, immigration, congestion and baggage.',
      'MLOps pipeline with a release gate, champion and challenger A/B testing, and drift monitoring.',
      'Deployed on Render with GitHub Actions. A learning project, not for real travel decisions.'
    ],
    tools: ['Python', 'XGBoost', 'Random Forest', 'GitHub Actions', 'Render'] },
  { repo: 'Vulnerability-Patch-Priority', title: 'Which flaws to patch first', cat: 'Data and analysis',
    flow: ['Flaws by date', 'Rank: CVSS, EPSS or blend', 'Select top K', 'Count KEV additions in 90 days'],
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
    flow: ['Validate data', '80/20 split', '5-fold CV, 5 models', 'Test best model', 'Macro F1 gate', 'Web app and API'],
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
    flow: ['Time windows', 'Reply and semantic graphs', 'Markov clustering', 'Graph attention network', 'Blend with text model'],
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
    flow: ['Webcam', '21 hand landmarks', 'Hand graph', 'GCN', 'Sign and confidence'],
    summary: 'Real-time sign recognition from a webcam, using hand landmarks and a graph neural network.',
    stats: [['21', 'hand landmarks per frame']],
    built: [
      'Detects 21 hand landmarks with MediaPipe and normalizes them relative to the wrist.',
      'Turns each hand into a graph and trains a graph convolutional network with PyTorch Geometric.',
      'Runs live inference in the webcam, smoothing recent predictions and showing the sign with its confidence.'
    ],
    tools: ['Python', 'PyTorch Geometric', 'MediaPipe', 'OpenCV'] },
  { repo: 'Resenas', title: 'Resenas', cat: 'Software and tools',
    flow: ['Review text', 'NLP preprocessing', 'Stacked Bi-LSTM', 'FastAPI', 'Sentiment and confidence'],
    summary: 'A hotel review sentiment analyzer with user sign-up and a React interface.',
    stats: [['Bi-LSTM', 'stacked model']],
    built: [
      'Delivers real-time sentiment analysis end to end, from user signup to a positive or negative prediction with a confidence score.',
      'Trained a stacked Bi-LSTM with 256-dimensional embeddings, dropout, batch normalization, early stopping, learning-rate scheduling and F1-based threshold tuning on a class-balanced dataset.',
      'NLP preprocessing with tokenization, lemmatization and negation-aware stopword removal, behind a FastAPI inference API with Pydantic validation and SQLAlchemy and SQLite storage for a React frontend.'
    ],
    tools: ['Python', 'TensorFlow', 'Keras', 'NLTK', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'SQLite', 'React', 'Vite'] },
  { repo: 'QueueCTL', title: 'QueueCTL', cat: 'Software and tools',
    flow: ['Enqueue job', 'SQLite queue', 'Worker runs job', 'Retry with backoff', 'Dead letter queue'],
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
