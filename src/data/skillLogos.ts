export interface SkillLogoItem {
  src: string;
  alt: string;
}

export const SKILL_LOGO_MAP: Record<string, SkillLogoItem[]> = {
  // Frontend & Web
  JavaScript: [{ src: '/logos/javascript.svg', alt: 'Logo JavaScript' }],
  TypeScript: [{ src: '/logos/typescript.svg', alt: 'Logo TypeScript' }],
  'React.js (v18/v19)': [{ src: '/logos/react.svg', alt: 'Logo React.js' }],
  'Tailwind CSS (v4)': [{ src: '/logos/tailwindcss.svg', alt: 'Logo Tailwind CSS' }],
  'HTML5 & CSS3': [
    { src: '/logos/html5.svg', alt: 'Logo HTML5' },
    { src: '/logos/css3.svg', alt: 'Logo CSS3' },
  ],
  Vite: [{ src: '/logos/vitejs.svg', alt: 'Logo Vite' }],
  'React Router': [{ src: '/logos/reactrouter.svg', alt: 'Logo React Router' }],
  Zod: [{ src: '/logos/zod.svg', alt: 'Logo Zod' }],
  'Inertia.js v2': [{ src: '/logos/inertia.svg', alt: 'Logo Inertia.js' }],
  'Alpine.js': [{ src: '/logos/alpinejs.svg', alt: 'Logo Alpine.js' }],

  // AI, ML & Information Retrieval
  Python: [{ src: '/logos/python.svg', alt: 'Logo Python' }],
  'Information Retrieval': [{ src: '/logos/ir-search.svg', alt: 'Logo Information Retrieval' }],
  'SPECTER2 Embeddings': [{ src: '/logos/specter2.svg', alt: 'Logo SPECTER2 Embeddings' }],
  'Dense Vector Search': [{ src: '/logos/vector-search.svg', alt: 'Logo Dense Vector Search' }],
  NLP: [{ src: '/logos/nlp.svg', alt: 'Logo Natural Language Processing' }],
  'nDCG@10 & Recall@10': [{ src: '/logos/ndcg-metrics.svg', alt: 'Logo Metrik Evaluasi IR' }],
  'Deep Learning & Computer Vision': [
    { src: '/logos/tensorflow.svg', alt: 'Logo TensorFlow' },
    { src: '/logos/opencv.svg', alt: 'Logo OpenCV' },
  ],
  'KNN & Random Forest': [{ src: '/logos/scikitlearn.svg', alt: 'Logo scikit-learn' }],
  'Decision Trees (C4.5)': [{ src: '/logos/decision-tree.svg', alt: 'Logo Decision Trees C4.5' }],

  // Backend & Database
  FastAPI: [{ src: '/logos/fastapi.svg', alt: 'Logo FastAPI' }],
  'Laravel 12': [{ src: '/logos/laravel.svg', alt: 'Logo Laravel' }],
  'Filament v5': [{ src: '/logos/filament.svg', alt: 'Logo Filament PHP' }],
  'RESTful APIs': [{ src: '/logos/openapi.svg', alt: 'Logo RESTful APIs' }],
  PostgreSQL: [{ src: '/logos/postgresql.svg', alt: 'Logo PostgreSQL' }],
  'Supabase (Auth, RPC, RLS)': [{ src: '/logos/supabase.svg', alt: 'Logo Supabase' }],
  MySQL: [{ src: '/logos/mysql.svg', alt: 'Logo MySQL' }],

  // Keamanan, QA & Tooling
  'RBAC & Row-Level Security': [{ src: '/logos/rbac-rls.svg', alt: 'Logo RBAC & RLS' }],
  'Rate Limiting & Path Protection': [
    { src: '/logos/rate-limit.svg', alt: 'Logo Rate Limiting & Path Protection' },
  ],
  'Pest PHP': [{ src: '/logos/pestphp.svg', alt: 'Logo Pest PHP' }],
  'Selenium Blackbox Testing': [{ src: '/logos/selenium.svg', alt: 'Logo Selenium' }],
  SonarCloud: [{ src: '/logos/sonarcloud.svg', alt: 'Logo SonarCloud' }],
  'Git & GitHub': [
    { src: '/logos/git.svg', alt: 'Logo Git' },
    { src: '/logos/github.svg', alt: 'Logo GitHub' },
  ],
};
