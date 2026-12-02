import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Mail, X } from 'lucide-react';
import { PERSONAL_INFO, RESUME_PATH } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const mailtoResumeRequest = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    'Resume Request - Indhusree M'
  )}&body=${encodeURIComponent(
    'Hi Indhusree,\n\nI visited your portfolio and would like to request a copy of your latest resume.\n\nBest regards,'
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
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
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-3xl glass-navy border border-slate-700/80 p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/35 flex items-center justify-center text-[#22D3EE]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-lg font-bold text-[#F8FAFC]"
                  >
                    Resume File Not Uploaded Yet
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume dialog"
                className="w-8 h-8 rounded-lg bg-[#101A2D] border border-slate-700 text-[#94A3B8] hover:text-[#F8FAFC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed">
              No PDF file was found at{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#080D1A] text-[#22D3EE] text-xs">
                public{RESUME_PATH}
              </code>
              . Add your official resume PDF there to enable direct one-click downloads.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <a
                href={mailtoResumeRequest}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#F8FAFC] bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED]"
              >
                <Mail className="w-4 h-4" />
                <span>Request via Email</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#94A3B8] hover:text-[#F8FAFC] bg-[#101A2D] border border-slate-700 cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
