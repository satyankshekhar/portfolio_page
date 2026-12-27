export type ProjectId =
  | 'research-analyst'
  | 'agentic-rag'
  | 'weed-detection'
  | 'parallel-loa'
  | 'space-shuttle';

export interface ProjectItem {
  id: ProjectId;
  roman: string;
  title: string;
  summary: string;
  fullDescription: string;
  highlights: string[];
  tech: string[];
  flowSteps: Array<{ label: string; sub?: string }>;
  flowNote: string;
  githubUrl: string;
}

export const GITHUB_URL = 'https://github.com/satyankshekhar';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'research-analyst',
    roman: 'I',
    title: 'Autonomous Research Analyst',
    summary:
      'A multi-agent research platform that turns a single question into a structured, source-backed Markdown report.',
    fullDescription:
      'Built to take a single open-ended question and run a clean multi-agent workflow from planning to final write-up. It separates search, synthesis, and reflection so every report stays structured and backed by real sources, with both a FastAPI REST API and a command-line interface.',
    highlights: [
      'Multi-agent workflow with reflection-based reasoning',
      'Pluggable search providers with offline & live modes',
      'FastAPI REST API and easy CLI interface',
      'Outputs clean, source-backed Markdown reports',
    ],
    tech: ['Python', 'FastAPI', 'Agentic AI', 'REST APIs'],
    flowSteps: [
      { label: 'Question', sub: 'API / CLI' },
      { label: 'Planner', sub: 'Sub-queries' },
      { label: 'Search', sub: 'Live / Offline' },
      { label: 'Reflect', sub: 'Verify' },
      { label: 'Markdown', sub: 'Report' },
    ],
    flowNote: 'FastAPI REST service + CLI sharing one modular multi-agent core.',
    githubUrl: 'https://github.com/satyankshekhar/autonomous-research-assistant',
  },
  {
    id: 'agentic-rag',
    roman: 'II',
    title: 'Autonomous Agentic RAG & Scheduling System',
    summary:
      'An AI admission assistant that answers questions over custom data and books meetings automatically.',
    fullDescription:
      'An end-to-end conversational assistant built for real admission queries. It retrieves accurate answers from a local ChromaDB vector store, detects user intent and scores leads with GPT, and guides visitors smoothly through multi-turn meeting booking via the Calendly API.',
    highlights: [
      'LangGraph multi-turn conversation workflow',
      'ChromaDB semantic search over custom documents',
      'GPT intent detection & automated lead scoring',
      'Direct Calendly API integration for scheduling',
    ],
    tech: ['Python', 'Flask', 'LangGraph', 'OpenAI', 'ChromaDB', 'Calendly API'],
    flowSteps: [
      { label: 'Query', sub: 'User chat' },
      { label: 'LangGraph', sub: 'State router' },
      { label: 'ChromaDB + GPT', sub: 'RAG & intent' },
      { label: 'Calendly API', sub: 'Auto book' },
    ],
    flowNote: 'Flask backend managing multi-turn memory, lead scoring, and live slots.',
    githubUrl: 'https://github.com/satyankshekhar/Autonomous-Agentic-RAG-Scheduling-System',
  },
  {
    id: 'weed-detection',
    roman: 'III',
    title: 'Weed Detection & Segmentation in Potato Fields',
    summary:
      'A computer vision pipeline for precision agriculture that detects and segments weeds in real field images.',
    fullDescription:
      'A practical computer vision pipeline designed for cluttered outdoor crop photos. Prepared a custom dataset and compared fast bounding-box detection (YOLOv8) alongside pixel-level instance segmentation (Mask R-CNN) in PyTorch to accurately separate weeds from potato plants.',
    highlights: [
      'YOLOv8 object detection for fast localization',
      'Mask R-CNN for pixel-level instance segmentation',
      'Custom dataset preparation and cleanup',
      'Evaluation across realistic outdoor field conditions',
    ],
    tech: ['Python', 'PyTorch', 'YOLOv8', 'Mask R-CNN'],
    flowSteps: [
      { label: 'Field Image', sub: 'Outdoor crop' },
      { label: 'Dataset Prep', sub: 'Annotations' },
      { label: 'YOLOv8 / R-CNN', sub: 'Detect & mask' },
      { label: 'Output', sub: 'Weed regions' },
    ],
    flowNote: 'PyTorch pipeline comparing detection speed and segmentation detail.',
    githubUrl: 'https://github.com/satyankshekhar/weed_detection_in_potato_field',
  },
  {
    id: 'parallel-loa',
    roman: 'IV',
    title: 'Parallel Lyrebird Optimization Algorithm',
    summary:
      'High-performance parallel versions of the Lyrebird Optimization Algorithm benchmarked against sequential C++.',
    fullDescription:
      'Implemented the Lyrebird Optimization Algorithm in C++ and built parallel versions for both multi-core CPUs (OpenMP) and GPUs (CUDA). Benchmarked rigorously across 10 standard optimization functions to measure real speedup over the sequential baseline.',
    highlights: [
      'Benchmarked across 10 standard optimization functions',
      '1.13x speedup using OpenMP multi-threaded CPU code',
      '14x speedup using custom CUDA GPU kernels',
      'Clean comparison against sequential C++ baseline',
    ],
    tech: ['C++', 'CUDA', 'OpenMP'],
    flowSteps: [
      { label: 'Host C++', sub: '1.0x baseline' },
      { label: 'OpenMP', sub: '1.13x CPU' },
      { label: 'CUDA Kernels', sub: '14x GPU' },
      { label: 'Benchmarks', sub: '10 functions' },
    ],
    flowNote: 'GPU parallelization over population candidates delivered the 14x gain.',
    githubUrl: 'https://github.com/satyankshekhar/lyrebird_optimization_algorithm',
  },
  {
    id: 'space-shuttle',
    roman: 'V',
    title: 'Space Shuttle',
    summary:
      'A fast, responsive browser arcade shooter built with vanilla JavaScript.',
    fullDescription:
      'A lightweight browser game written completely from scratch without game engines or external libraries. Features smooth frame updates, clean collision detection, and responsive controls for both desktop keyboards and mobile touchscreens.',
    highlights: [
      'Smooth requestAnimationFrame game loop',
      'Fast, responsive collision detection',
      'Works on both desktop keys and touch screens',
      'Zero dependencies — pure HTML, CSS & JS',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    flowSteps: [
      { label: 'Input', sub: 'Keys / Touch' },
      { label: 'rAF Loop', sub: 'Update state' },
      { label: 'Collision', sub: 'Hit checks' },
      { label: 'Render', sub: 'Browser frame' },
    ],
    flowNote: 'Built in plain HTML, CSS, and JavaScript with zero external libraries.',
    githubUrl: 'https://github.com/satyankshekhar/spaceshuttle',
  },
];
