import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * High-contrast, print-ready Quick Resume Modal containing Satyank Shekhar's
 * complete real academic, research, project, achievement, and skills summary.
 */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-6">
          <motion.button
            type="button"
            aria-label="Close resume modal"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="no-print fixed inset-0 bg-black/74 backdrop-blur-[3px] cursor-pointer"
          />

          {/* High-contrast crisp ivory paper sheet for effortless reading in both themes + print */}
          <motion.div
            id="printable-resume"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-resume-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative z-10 h-[100dvh] w-full overflow-y-auto overscroll-contain bg-[#FAF6EE] text-[#1E1A16] shadow-[0_28px_72px_rgba(0,0,0,0.72)] md:h-auto md:max-h-[90vh] md:max-w-4xl md:rounded-[3px] md:border-2 md:border-[#B49355] md:p-9"
          >
            {/* Mobile Sticky Top Bar */}
            <div className="no-print sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-[#B49355]/70 bg-[#FAF6EE]/96 px-4 pt-[max(0.65rem,env(safe-area-inset-top))] pb-2.5 backdrop-blur-sm md:hidden">
              <span
                className="min-w-0 truncate text-[12px] font-bold tracking-[0.04em] text-[#1E1A16]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Satyank Shekhar — Resume
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-sm border border-[#742E2E] bg-[#742E2E] px-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#FAF6EE] cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <Printer className="h-3.5 w-3.5 shrink-0" />
                  <span>Save / Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B49355] text-[#30251C] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-5 pb-[max(2rem,env(safe-area-inset-bottom))] md:p-0">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#30251C]/20 pb-4">
              <div>
                <h2
                  id="quick-resume-title"
                  className="text-2xl font-bold tracking-[0.06em] text-[#1E1A16] sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Satyank Shekhar
                </h2>
                <p
                  className="mt-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#742E2E]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  M.Tech CSE @ SVNIT Surat · Aspiring Software Engineer
                </p>
                <p
                  className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 break-words text-[11px] text-[#4D3D2F]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <a href="mailto:satyank.shekhar14@gmail.com" className="break-all underline decoration-[#B49355] underline-offset-2 hover:text-[#742E2E]">
                    satyank.shekhar14@gmail.com
                  </a>
                  <span>·</span>
                  <a href="https://github.com/satyankshekhar" target="_blank" rel="noopener noreferrer" className="hover:text-[#742E2E]">
                    github.com/satyankshekhar
                  </a>
                  <span>·</span>
                  <a href="https://linkedin.com/in/satyankshekhar" target="_blank" rel="noopener noreferrer" className="hover:text-[#742E2E]">
                    linkedin.com/in/satyankshekhar
                  </a>
                  <span>·</span>
                  <a href="https://satyankshekhar.me" target="_blank" rel="noopener noreferrer" className="hover:text-[#742E2E]">
                    satyankshekhar.me
                  </a>
                </p>
              </div>

              <div className="no-print hidden md:flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#742E2E] bg-[#742E2E] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF6EE] transition-colors hover:bg-[#8E3939] cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#B49355] text-[#30251C] transition-colors hover:border-[#742E2E] hover:text-[#742E2E] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-5 text-[14px] leading-snug text-[#2B221B]">
              {/* Education */}
              <ResumeSection title="Education">
                <div className="space-y-2">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <strong>Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat</strong>
                      <div className="text-[13px] text-[#4D3D2F]">M.Tech., Computer Science & Engineering</div>
                    </div>
                    <div className="text-right text-[11.5px]" style={{ fontFamily: 'var(--font-mono)' }}>
                      <div>2025 – 2027</div>
                      <div className="font-semibold text-[#465342]">CGPA: 8.05 (Sem 2)</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <strong>Bakhtiyarpur College of Engineering, Patna</strong>
                      <div className="text-[13px] text-[#4D3D2F]">B.Tech., Computer Science & Engineering</div>
                    </div>
                    <div className="text-right text-[11.5px]" style={{ fontFamily: 'var(--font-mono)' }}>
                      <div>2021 – 2025</div>
                      <div className="font-semibold text-[#465342]">CGPA: 8.22</div>
                    </div>
                  </div>
                  <div className="text-[12px] text-[#4D3D2F]" style={{ fontFamily: 'var(--font-mono)' }}>
                    Shivam Residential Public School: Intermediate (XII, CBSE, 2021) — 80.8% · Shivam Convent: Matriculation (X, CBSE, 2019) — 91.1%
                  </div>
                </div>
              </ResumeSection>

              {/* Research Publication */}
              <ResumeSection title="Research Publication">
                <div>
                  <strong>
                    “Fragile Paths, Robust Networks: Uncovering and Fixing Layer-Wise Quantization Vulnerabilities in Mobile Vision Backbones”
                  </strong>
                  <div
                    className="mt-0.5 text-[11px] font-semibold text-[#742E2E]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Accepted for Oral Presentation — COMSNETS 2027 (To appear, Jan 2027) · Satyank Shekhar, Sourajit Behera (Dept. of CSE, SVNIT Surat)
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px] text-[#3B2F25]">
                    <li>
                      Partitioned MobileNetV4, FastViT, StarNet, and GhostNetV2 into Group A (standard ops) vs Group B (architecture-specific ops) under PyTorch 2.x FX Graph Mode (qnnpack, CUDA 12.1) across PlantVillage (54,309 lab) and PlantDoc (2,598 field).
                    </li>
                    <li>
                      Uncovered StarNet’s uniform PTQ collapse (97.50% → 7.20% lab; 54.66% → 4.66% field) and restored/exceeded FP32 via Probe B (97.50% / 55.51%) and QAT (99.00% / 61.02%), with 71.0–73.9% INT8 disk reduction.
                    </li>
                  </ul>
                </div>
              </ResumeSection>

              {/* Selected Projects */}
              <ResumeSection title="Projects">
                <ul className="space-y-2.5 text-[13px]">
                  <li>
                    <div className="flex flex-wrap justify-between gap-1">
                      <strong>PlantDoc Mixed-Precision Quantization for Edge Vision Models</strong>
                      <span className="text-[11px] text-[#4D3D2F]" style={{ fontFamily: 'var(--font-mono)' }}>2026 · PyTorch</span>
                    </div>
                    <p className="text-[#3B2F25]">
                      Evaluated 6 methods (HAWQ, HAWQ-02, HAMP-LIC, Fisher-PTQ, FeatureMSE, QAT) across 4 backbones & 5 seeds (140 trials); up to <strong>5.42× compression</strong> (10.23 → 1.89 MB) maintaining 64.39% StarNet Top-1 (vs 64.21% FP32).
                    </p>
                  </li>
                  <li>
                    <div className="flex flex-wrap justify-between gap-1">
                      <strong>Autonomous Agentic RAG & Scheduling System</strong>
                      <span className="text-[11px] text-[#4D3D2F]" style={{ fontFamily: 'var(--font-mono)' }}>Apr 2026 · LangGraph</span>
                    </div>
                    <p className="text-[#3B2F25]">
                      Multi-turn admission assistant combining LangGraph state orchestration, ChromaDB semantic retrieval, GPT intent detection, automated lead scoring, and Calendly API booking (Python, Flask).
                    </p>
                  </li>
                  <li>
                    <div className="flex flex-wrap justify-between gap-1">
                      <strong>Autonomous Research Analyst</strong>
                      <span className="text-[11px] text-[#4D3D2F]" style={{ fontFamily: 'var(--font-mono)' }}>FastAPI · Agentic AI</span>
                    </div>
                    <p className="text-[#3B2F25]">
                      Modular multi-agent platform turning queries into source-backed Markdown reports with reflection-based reasoning, pluggable search abstraction, REST API, CLI, and offline/live modes.
                    </p>
                  </li>
                  <li>
                    <div className="flex flex-wrap justify-between gap-1">
                      <strong>Parallel Lyrebird Optimization Algorithm (LOA)</strong>
                      <span className="text-[11px] text-[#4D3D2F]" style={{ fontFamily: 'var(--font-mono)' }}>2025 · C++ / CUDA / OpenMP</span>
                    </div>
                    <p className="text-[#3B2F25]">
                      Benchmarked across 10 standard optimization functions; engineered OpenMP and custom CUDA kernels delivering <strong>1.13×</strong> and <strong>14×</strong> speedups over sequential C++.
                    </p>
                  </li>
                  <li>
                    <div className="flex flex-wrap justify-between gap-1">
                      <strong>Weed Detection & Segmentation in Potato Fields</strong>
                      <span className="text-[11px] text-[#4D3D2F]" style={{ fontFamily: 'var(--font-mono)' }}>YOLOv8 · Mask R-CNN</span>
                    </div>
                    <p className="text-[#3B2F25]">
                      Precision agriculture detection & instance segmentation pipeline built in PyTorch with custom dataset preparation and outdoor field evaluation.
                    </p>
                  </li>
                </ul>
              </ResumeSection>

              {/* Achievements & Certifications */}
              <ResumeSection title="Achievements & Certifications">
                <ul className="grid grid-cols-1 gap-1.5 text-[12.5px] sm:grid-cols-2">
                  <li>• <strong>GATE CS & IT 2024:</strong> AIR 2741</li>
                  <li>• <strong>Meta Hacker Cup 2025:</strong> Round 1, Global Rank 5287</li>
                  <li>• <strong>LeetCode:</strong> 400+ DSA Problems Solved</li>
                  <li>• <strong>CodeChef:</strong> 3★, Max Rating 1772</li>
                  <li>• <strong>NPTEL Java Programming:</strong> Top 5% (Gold)</li>
                  <li>• <strong>Spoken Tutorial:</strong> Linux Essentials</li>
                </ul>
              </ResumeSection>

              {/* Technical Skills */}
              <ResumeSection title="Technical Skills">
                <dl className="space-y-1 text-[12px]" style={{ fontFamily: 'var(--font-mono)' }}>
                  <div>
                    <dt className="inline font-semibold text-[#742E2E]">Languages: </dt>
                    <dd className="inline">C++, C, Python, Java, JavaScript</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#742E2E]">Systems & Backend: </dt>
                    <dd className="inline">OS, DBMS, Computer Architecture, FastAPI, Flask, Node.js, Express, MongoDB, MySQL, CUDA, OpenMP, Linux</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#742E2E]">AI / ML & Vision: </dt>
                    <dd className="inline">DSA, PyTorch, LangGraph, OpenAI API, ChromaDB, RAG, YOLOv8, Mask R-CNN, NumPy, Pandas, Scikit-learn, NLP</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#742E2E]">Tools: </dt>
                    <dd className="inline">Git, GitHub, Linux, VS Code, Calendly API, PyTorch FX Graph Mode</dd>
                  </div>
                </dl>
              </ResumeSection>
            </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h3
        className="border-b border-[#B49355]/80 pb-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#742E2E]"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {title}
      </h3>
      <div className="mt-2">{children}</div>
    </section>
  );
}
