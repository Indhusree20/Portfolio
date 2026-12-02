import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import ProjectVisual from './ProjectVisuals';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040711]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-navy border border-slate-700/80 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-800">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  Project {project.number} · {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 shrink-0 rounded-xl bg-[#101A2D] border border-slate-700 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#3B82F6] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ProjectVisual type={project.visualType} />

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#94A3B8] mb-2">
                  Overview
                </h4>
                <p className="text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#94A3B8] mb-3">
                  Key Features
                </h4>
                <ul className="space-y-2.5">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#94A3B8] mb-3">
                  Technology Stack
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.techGroups.map((group) => (
                    <div
                      key={group.label}
                      className="rounded-2xl bg-[#080D1A]/70 border border-slate-800 p-3.5"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE] mb-2">
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#101A2D] text-[#F8FAFC] border border-slate-700/70"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] shadow-md shadow-[#3B82F6]/20 transition-all"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#22D3EE] bg-[#101A2D] border border-[#22D3EE]/40 hover:bg-[#172540]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] bg-[#101A2D] border border-slate-700/70 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
