import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Building2, Calendar, ExternalLink, FileCheck2, Hash, X } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040711]/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl glass-navy border border-slate-700/80 p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/35 flex items-center justify-center text-[#22D3EE]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                    {certificate.category || 'Verified Credential Record'}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC]"
                  >
                    {certificate.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="w-9 h-9 shrink-0 rounded-xl bg-[#101A2D] border border-slate-700 text-[#94A3B8] hover:text-[#F8FAFC] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {certificate.certificateImage ? (
                <div className="rounded-2xl overflow-hidden border border-slate-700/80 bg-[#080D1A] p-2">
                  <img
                    src={certificate.certificateImage}
                    alt={`${certificate.title} issued by ${certificate.issuer}`}
                    className="w-full h-auto max-h-[62vh] object-contain mx-auto rounded-xl"
                  />
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-xl bg-[#101A2D]/80 border border-slate-800 p-4 text-xs text-[#94A3B8]">
                  <FileCheck2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>
                    Certificate scan is not attached yet. Place the image in{' '}
                    <code className="text-[#22D3EE]">public/certificates/</code> to preview it here.
                  </span>
                </div>
              )}

              <div className="rounded-2xl bg-[#080D1A]/85 border border-slate-800 p-4 grid sm:grid-cols-2 gap-3 text-sm text-[#CBD5E1]">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>
                    <strong className="text-[#F8FAFC]">Issued by:</strong> {certificate.issuer}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                  <span>
                    <strong className="text-[#F8FAFC]">Date:</strong> {certificate.completedDate}
                  </span>
                </div>
                {certificate.credentialId && (
                  <div className="flex items-center gap-2.5 sm:col-span-2">
                    <Hash className="w-4 h-4 text-[#22D3EE] shrink-0" />
                    <span className="break-all">
                      <strong className="text-[#F8FAFC]">Credential ID:</strong>{' '}
                      {certificate.credentialId}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                {certificate.verifyUrl && (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#F8FAFC] bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED]"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-[#101A2D] hover:bg-[#172540] border border-slate-700 transition-colors cursor-pointer"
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
