const USER = 'Dinesh5331';

const HELP = [
  ['Build ML systems end to end.', 'Data pipelines, models, retrieval, APIs and deployment, from raw data to something a user can open.'],
  ['Ground answers in sources.', 'Hybrid retrieval with reranking and citations, so every answer traces back to a document.'],
  ['Test ideas against evidence.', 'Release gates, champion and challenger A/B tests, drift monitoring, and frozen evaluations.'],
  ['Reduce repetitive work.', 'OCR, document processing and job queues that take over manual steps.']
];

const TOOLS = {
  'Languages': ['Python', 'Java', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  'AI and ML': ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'pandas', 'NumPy', 'FAISS', 'BM25', 'pgvector', 'Ollama', 'Groq', 'Fireworks AI', 'Tesseract OCR'],
  'Backend and frontend': ['FastAPI', 'Next.js', 'React', 'Node.js', 'PostgreSQL'],
  'Delivery': ['Docker', 'GitHub Actions', 'Git', 'Render', 'Vercel', 'MLflow']
};

const EXPERIENCE = [
  { title: 'The Andhra Pradesh State Co-operative Bank Ltd', when: 'Jun 2025 – Aug 2025' },
  { title: 'HCLTech Ltd', when: 'Mar 2025 – May 2025' }
];

const EDUCATION = [
  { title: 'B.Tech, Computer Science and Engineering', org: 'SRM University, AP', when: 'Undergraduate',
    text: 'Focus on retrieval-augmented generation, applied machine learning, and MLOps basics.' }
];

const CREDENTIALS = [
  { title: 'Oracle Certified Professional: Java SE 17 Developer', org: 'Oracle', when: 'Issued Feb 2026',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=E39457C6C0C3B858D521C4F2BFA4B953A98217ED8C0B9CD9CFFC75E156B59E62' },
  { title: 'The Complete SQL Bootcamp: Go from Zero to Hero', org: 'Udemy', when: 'Issued Feb 2025',
    id: 'UC-7cb9b72f-b59b-4daf-89e7-5f2b56972ecd' }
];

const FEATURED = ['TaxEase', 'airconnex', 'Lenny-Podcast', 'amd-hackathon', 'SHL'];

const FALLBACK = [
  ['TaxEase', 'Full-stack tax assistant for Indian ITR guidance and Form 16 processing, using hybrid retrieval with cross-encoder reranking and OCR.', 'Python', 'https://tax-ease-ep2t.vercel.app'],
  ['airconnex', 'Flight connection risk classifier with a release gate, champion and challenger A/B testing and drift monitoring, trained on simulated data.', 'Python', 'https://airconnex.onrender.com/'],
  ['Lenny-Podcast', 'Research workspace that answers product and growth questions from podcast transcripts with grounded citations.', 'Python', ''],
  ['amd-hackathon', 'Token-efficient agent for the AMD Developer Hackathon: local solvers, model routing and output validation. 86.36% on a 44-task frozen evaluation.', 'Python', ''],
  ['SHL', 'Multi-turn conversational agent that recommends assessments grounded in the SHL product catalog.', 'Python', ''],
  ['LexAssist', 'Legal document RAG with adaptive query rewriting, dynamic top-k and similarity filtering.', 'Python', ''],
  ['Resenas', 'Hotel review sentiment analysis with a stacked Bi-LSTM and a React interface.', 'JavaScript', ''],
  ['LinguaSign', 'Real-time sign recognition from hand landmarks using a graph neural network.', 'Jupyter Notebook', ''],
  ['QueueCTL', 'CLI job queue with persistence, retries, exponential backoff and a dead letter queue.', 'Python', ''],
  ['Erythemato-Squamous', 'ML pipeline, web app and REST API classifying six skin diseases from the UCI Dermatology dataset, with MLflow, CI/CD and Docker.', 'Python', ''],
  ['Rumor-detection-time-window-propagation', '', 'Python', ''],
  ['Vulnerability-Patch-Priority', '', 'Python', ''],
  ['RAG', '', 'Jupyter Notebook', ''],
  ['chatbot', '', 'Python', ''],
  ['instagrambot', '', 'Python', '']
].map(([name, description, language, homepage]) => ({
  name, description, language, homepage, html_url: `https://github.com/${USER}/${name}`, fork: false
}));
