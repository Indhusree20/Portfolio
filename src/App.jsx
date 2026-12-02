import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import About from './components/About';
import Achievements from './components/Achievements';
import CertificateModal from './components/CertificateModal';
import Certifications from './components/Certifications';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ResumeModal from './components/ResumeModal';
import Skills from './components/Skills';
import { useResumeDownload } from './hooks/useResumeDownload';

export default function App() {
  const [previewCert, setPreviewCert] = useState(null);
  const {
    isResumeModalOpen,
    setIsResumeModalOpen,
    isChecking,
    handleDownloadResume,
  } = useResumeDownload();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080D1A] text-[#F8FAFC] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#3B82F6] focus:text-[#F8FAFC] focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero
            onDownloadResume={handleDownloadResume}
            isCheckingResume={isChecking}
          />
          <About
            onDownloadResume={handleDownloadResume}
            isCheckingResume={isChecking}
          />
          <Education />
          <Skills />
          <Projects />
          <Experience onPreviewCertificate={setPreviewCert} />
          <Achievements onPreviewCertificate={setPreviewCert} />
          <Certifications onPreviewCertificate={setPreviewCert} />
          <CodingProfiles />
          <Contact />
        </main>

        <Footer
          onDownloadResume={handleDownloadResume}
          isCheckingResume={isChecking}
        />

        <CertificateModal
          certificate={previewCert}
          onClose={() => setPreviewCert(null)}
        />

        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
