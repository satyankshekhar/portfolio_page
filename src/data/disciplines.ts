export type SkillCategoryId = 'languages' | 'ai-ml' | 'backend-db' | 'systems-tools';

export interface SkillEntry {
  id: string;
  name: string;
  category: string;
  note: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  roman: string;
  title: string;
  side: 'left' | 'right';
  skills: SkillEntry[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    roman: 'I',
    title: 'Languages',
    side: 'left',
    skills: [
      {
        id: 'c',
        name: 'C',
        category: 'Languages',
        note: 'Core memory management, pointers, OS concepts, and low-level host code.',
      },
      {
        id: 'cpp',
        name: 'C++',
        category: 'Languages',
        note: '400+ LeetCode problems, CodeChef 3★, and parallel optimization benchmarks.',
      },
      {
        id: 'python',
        name: 'Python',
        category: 'Languages',
        note: 'Go-to language for PyTorch experiments, AI agents, and FastAPI backends.',
      },
      {
        id: 'java',
        name: 'Java',
        category: 'Languages',
        note: 'Object-oriented programming fundamentals and NPTEL Java Top 5% (Gold).',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        category: 'Languages',
        note: 'Interactive web UIs, React components, and Node.js backend APIs.',
      },
    ],
  },
  {
    id: 'ai-ml',
    roman: 'II',
    title: 'AI & Machine Learning',
    side: 'left',
    skills: [
      {
        id: 'pytorch',
        name: 'PyTorch',
        category: 'AI & Machine Learning',
        note: '140 mixed-precision quantization runs for edge plant-disease vision models.',
      },
      {
        id: 'langgraph',
        name: 'LangGraph',
        category: 'AI & Machine Learning',
        note: 'Multi-turn RAG & Calendly scheduling agent.',
      },
      {
        id: 'openai-api',
        name: 'OpenAI API',
        category: 'AI & Machine Learning',
        note: 'Intent detection, structured tool calls, and conversational responses.',
      },
      {
        id: 'chromadb',
        name: 'ChromaDB',
        category: 'AI & Machine Learning',
        note: 'Local vector database storing embeddings for fast semantic retrieval.',
      },
      {
        id: 'rag',
        name: 'RAG',
        category: 'AI & Machine Learning',
        note: 'Grounds LLM answers with retrieved context to cut down hallucinations.',
      },
      {
        id: 'yolov8',
        name: 'YOLOv8',
        category: 'AI & Machine Learning',
        note: 'Real-time weed detection in potato field imagery.',
      },
      {
        id: 'mask-rcnn',
        name: 'Mask R-CNN',
        category: 'AI & Machine Learning',
        note: 'Pixel-level instance segmentation for crops and weeds.',
      },
      {
        id: 'numpy',
        name: 'NumPy',
        category: 'AI & Machine Learning',
        note: 'Fast array math, preprocessing, and evaluation metric calculations.',
      },
      {
        id: 'pandas',
        name: 'Pandas',
        category: 'AI & Machine Learning',
        note: 'Cleaning datasets and comparing experiment logs across runs.',
      },
      {
        id: 'scikit-learn',
        name: 'Scikit-learn',
        category: 'AI & Machine Learning',
        note: 'Baseline models, train/test splits, and standard evaluation metrics.',
      },
      {
        id: 'nlp',
        name: 'NLP',
        category: 'AI & Machine Learning',
        note: 'Text chunking, semantic search, and intent classification workflows.',
      },
    ],
  },
  {
    id: 'backend-db',
    roman: 'III',
    title: 'Backend & Databases',
    side: 'right',
    skills: [
      {
        id: 'fastapi',
        name: 'FastAPI',
        category: 'Backend & Databases',
        note: 'Clean, typed Python REST APIs for AI research and agent workflows.',
      },
      {
        id: 'flask',
        name: 'Flask',
        category: 'Backend & Databases',
        note: 'Backend API serving the RAG and Calendly scheduling assistant.',
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        category: 'Backend & Databases',
        note: 'Server-side JavaScript runtime for APIs and web services.',
      },
      {
        id: 'express',
        name: 'Express',
        category: 'Backend & Databases',
        note: 'Structured routes, middleware, and REST APIs on Node.js.',
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        category: 'Backend & Databases',
        note: 'Flexible document storage for web apps and unstructured data.',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        category: 'Backend & Databases',
        note: 'Relational tables, SQL joins, indexing, and transactional queries.',
      },
    ],
  },
  {
    id: 'systems-tools',
    roman: 'IV',
    title: 'Systems, Parallel & Tools',
    side: 'right',
    skills: [
      {
        id: 'cuda',
        name: 'CUDA',
        category: 'Systems, Parallel & Tools',
        note: '14x speedup on Parallel Lyrebird Optimization.',
      },
      {
        id: 'openmp',
        name: 'OpenMP',
        category: 'Systems, Parallel & Tools',
        note: 'Multi-threaded CPU parallelization (1.13x speedup on LOA benchmarks).',
      },
      {
        id: 'os',
        name: 'Operating Systems',
        category: 'Systems, Parallel & Tools',
        note: 'Processes, threads, scheduling, synchronization, and virtual memory.',
      },
      {
        id: 'dbms',
        name: 'DBMS',
        category: 'Systems, Parallel & Tools',
        note: 'Normalization, transactions, concurrency control, and indexing.',
      },
      {
        id: 'dsa',
        name: 'Data Structures & Algorithms',
        category: 'Systems, Parallel & Tools',
        note: 'Graphs, DP, greedy, and binary search practiced across 400+ problems.',
      },
      {
        id: 'git',
        name: 'Git',
        category: 'Systems, Parallel & Tools',
        note: 'Clean branching, version history, and experiment tracking.',
      },
      {
        id: 'github',
        name: 'GitHub',
        category: 'Systems, Parallel & Tools',
        note: 'Hosting projects, documentation, and collaborative code.',
      },
      {
        id: 'linux',
        name: 'Linux',
        category: 'Systems, Parallel & Tools',
        note: 'Daily shell environment for C++/CUDA builds and ML training runs.',
      },
      {
        id: 'vscode',
        name: 'VS Code',
        category: 'Systems, Parallel & Tools',
        note: 'Main editor with debugging, Python envs, and remote lab tools.',
      },
    ],
  },
];

export const ALL_SKILLS: SkillEntry[] = SKILL_CATEGORIES.flatMap((c) => c.skills);
