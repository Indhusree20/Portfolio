import { useCallback, useState } from 'react';
import { RESUME_PATH } from '../data/portfolioData';

export function useResumeDownload() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const triggerDownload = (url) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Indhusree_M_Resume.pdf';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadResume = useCallback(async () => {
    setIsChecking(true);
    try {
      const apiRes = await fetch('/api/resume/status');
      if (apiRes.ok) {
        const data = await apiRes.json();
        if (data.available && data.downloadUrl) {
          triggerDownload(data.downloadUrl);
          return;
        }
        setIsResumeModalOpen(true);
        return;
      }

      // Fallback if running frontend-only without backend API
      const headRes = await fetch(RESUME_PATH, { method: 'HEAD' });
      const contentType = headRes.headers.get('content-type') || '';
      if (headRes.ok && contentType.toLowerCase().includes('pdf')) {
        triggerDownload(RESUME_PATH);
        return;
      }
      setIsResumeModalOpen(true);
    } catch {
      setIsResumeModalOpen(true);
    } finally {
      setIsChecking(false);
    }
  }, []);

  return {
    isResumeModalOpen,
    setIsResumeModalOpen,
    isChecking,
    handleDownloadResume,
  };
}
