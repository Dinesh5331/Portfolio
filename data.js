// Edit this file to personalise the site. Items marked TODO are placeholders.
const USER = 'Dinesh5331';

const HELP = [
  ['Build tools people can use.', 'Web apps and APIs that take a model from a notebook to something a user can open.'],
  ['Reduce repetitive work.', 'OCR, document processing, and bots that take over manual steps.'],
  ['Test ideas against evidence.', 'Classical ML pipelines with tracked experiments, A/B tests, and honest metrics.'],
  ['Make answers traceable.', 'RAG assistants that ground responses in source documents.']
];

const TOOLS = {
  'Languages': ['Python', 'JavaScript', 'SQL'],
  'ML and data': ['scikit-learn', 'MLflow', 'RAG', 'OCR', 'Jupyter'],
  'Apps and delivery': ['Flask', 'Docker', 'GitHub Actions', 'Vercel', 'Render']
};

// TODO: replace with your real experience
const EXPERIENCE = [
  { title: 'Your role title', org: 'Company', when: 'Start – Present', text: 'One or two lines on what you built and the result it had.' }
];

// TODO: replace with your real education
const EDUCATION = [
  { title: 'Degree, Field', org: 'University', when: 'Start – End', text: 'Focus areas, honours, or relevant coursework.' }
];

// TODO: replace with real certificates and courses
const CREDENTIALS = ['Certificate or course name', 'Another credential'];

// TODO: replace with papers or research work
const RESEARCH = [
  { title: 'Research topic or paper title', text: 'A plain-language sentence on what you tested and found.' }
];

// Projects shown first, in this order. Others fall into the archive.
const FEATURED = ['TaxEase', 'airconnex', 'Erythemato-Squamous'];

const FALLBACK = [
  ['TaxEase', 'A tax assistance platform for ITR recommendations, document processing, and tax filing guidance using RAG and OCR.', 'Python', 'https://tax-ease-ep2t.vercel.app'],
  ['airconnex', 'Flight connection risk classifier (Safe / Tight / Risky) for 50 airports, with an MLOps pipeline, A/B testing and Render deployment.', 'Python', 'https://airconnex.onrender.com/'],
  ['Erythemato-Squamous', 'ML pipeline, web app and REST API classifying six skin diseases from the UCI Dermatology dataset, with MLflow, CI/CD and Docker.', 'Python', ''],
  ['Rumor-detection-time-window-propagation', '', 'Python', ''],
  ['Vulnerability-Patch-Priority', '', 'Python', ''],
  ['QueueCTL', '', 'Python', ''],
  ['LexAssist', '', 'Python', ''],
  ['RAG', '', 'Jupyter Notebook', ''],
  ['LinguaSign', '', 'Jupyter Notebook', ''],
  ['Resenas', '', 'JavaScript', ''],
  ['chatbot', '', 'Python', ''],
  ['SHL', '', 'Python', ''],
  ['amd-hackathon', '', 'Python', ''],
  ['Lenny-Podcast', '', 'Python', ''],
  ['instagrambot', '', 'Python', '']
].map(([name, description, language, homepage]) => ({
  name, description, language, homepage: homepage, html_url: `https://github.com/${USER}/${name}`, fork: false
}));
