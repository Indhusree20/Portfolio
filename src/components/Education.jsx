import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24 bg-[#080D1A] bg-grid-dark border-t border-slate-800/60 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 rounded-full bg-[#3B82F6]/10 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Foundation"
          subtitle="Undergraduate engineering studies focused on artificial intelligence, data science, and modern software systems."
          theme="dark"
        />

        <div className="relative max-w-4xl">
          {/* Timeline vertical line */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-7 top-4 bottom-4 w-px bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6]/60 to-transparent"
          />

          <div className="space-y-8">
            {EDUCATION_DATA.map((edu) => (
              <Reveal key={edu.id} className="relative sm:pl-20">
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-2 top-7 w-10 h-10 rounded-2xl bg-[#101A2D] border border-[#3B82F6]/50 items-center justify-center text-[#22D3EE] shadow-lg shadow-[#3B82F6]/20"
                >
                  <GraduationCap className="w-5 h-5" />
                </div>

                <article className="glass-navy animated-border-card rounded-3xl p-7 sm:p-9">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#3B82F6]/15 text-[#22D3EE] border border-[#3B82F6]/30">
                        {edu.status}
                      </span>
                      <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-base sm:text-lg font-medium text-[#3B82F6]">
                        {edu.degree}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#080D1A]/80 border border-slate-700/70 px-4 py-3 text-left sm:text-right">
                      <div className="flex items-center sm:justify-end gap-1.5 text-xs text-[#94A3B8]">
                        <Award className="w-3.5 h-3.5 text-[#22D3EE]" />
                        <span>Current CGPA</span>
                      </div>
                      <p className="mt-0.5 font-display text-2xl font-bold text-[#F8FAFC]">
                        {edu.cgpa}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#94A3B8]">
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#8B5CF6]" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#22D3EE]" />
                      {edu.location}
                    </span>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#101A2D] text-[#F8FAFC]/90 border border-slate-700/70"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
