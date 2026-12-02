import {
  Award,
  Brain,
  Calendar,
  Code2,
  Download,
  GraduationCap,
  Lightbulb,
  MapPin,
  School,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const HIGHLIGHT_ICONS = {
  Degree: GraduationCap,
  Institution: School,
  CGPA: Award,
  Graduation: Calendar,
  Location: MapPin,
};

const PILLAR_ICONS = [Brain, Code2, Lightbulb];

export default function About({ onDownloadResume, isCheckingResume }) {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 bg-[#080D1A] bg-grid-dark border-t border-slate-800/60 text-[#F8FAFC] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#3B82F6]/10 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Driven by Curiosity,"
          highlight="Engineering & AI"
          subtitle="Pre-final year Artificial Intelligence & Data Science undergraduate combining full-stack development with practical machine learning."
          theme="dark"
        />

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Narrative Introduction + Quick Info Cards */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal className="glass-navy animated-border-card rounded-3xl p-7 sm:p-9">
              <p className="text-base sm:text-lg leading-relaxed text-[#CBD5E1]">
                {PERSONAL_INFO.introduction}
              </p>

              <div className="mt-7 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  disabled={isCheckingResume}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] shadow-md shadow-[#3B82F6]/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4 text-[#F8FAFC]" />
                  <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
                </button>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#22D3EE] bg-[#101A2D] hover:bg-[#172540] border border-slate-700/80 hover:border-[#22D3EE]/50 transition-colors"
                >
                  Let&apos;s Collaborate
                </a>
              </div>
            </Reveal>

            {/* Key Fact Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {PERSONAL_INFO.aboutHighlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[item.label] || GraduationCap;
                return (
                  <Reveal key={item.label} delay={idx * 0.05}>
                    <div className="h-full rounded-2xl glass-navy p-4 hover:border-[#3B82F6]/45 transition-all duration-200">
                      <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#22D3EE] flex items-center justify-center mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#F8FAFC]">{item.value}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Career-Oriented Focus Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {PERSONAL_INFO.focusPillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Reveal key={pillar.title} delay={0.08 * idx}>
                  <div className="group rounded-2xl glass-navy p-6 hover:border-[#3B82F6]/45 transition-all duration-200">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/30 flex items-center justify-center text-[#22D3EE] group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#F8FAFC]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
