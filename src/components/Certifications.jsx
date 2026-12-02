import { Award, Calendar, Eye, GraduationCap } from 'lucide-react';
import { FaAws } from 'react-icons/fa';
import { SiCisco, SiCodechef, SiCoursera, SiMongodb } from 'react-icons/si';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const ISSUER_META = {
  aws: { Icon: FaAws, color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10 border-[#F59E0B]/25' },
  mongodb: { Icon: SiMongodb, color: 'text-[#4ADE80]', bg: 'bg-[#4ADE80]/10 border-[#4ADE80]/25' },
  cisco: { Icon: SiCisco, color: 'text-[#38BDF8]', bg: 'bg-[#38BDF8]/10 border-[#38BDF8]/25' },
  codechef: { Icon: SiCodechef, color: 'text-[#A78BFA]', bg: 'bg-[#A78BFA]/10 border-[#A78BFA]/25' },
  simplilearn: { Icon: Award, color: 'text-[#22D3EE]', bg: 'bg-[#22D3EE]/10 border-[#22D3EE]/25' },
  coursera: { Icon: SiCoursera, color: 'text-[#3B82F6]', bg: 'bg-[#3B82F6]/10 border-[#3B82F6]/25' },
};

export default function Certifications({ onPreviewCertificate }) {
  return (
    <section id="certifications" className="relative py-20 sm:py-24 bg-[#080D1A] bg-grid-dark border-t border-slate-800/60 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#22D3EE]/10 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Learning &"
          highlight="Credentials"
          subtitle="Authentic certifications across cloud computing, RAG applications, data analytics, databases, competitive programming, and responsive web development."
          theme="dark"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_DATA.map((cert, index) => {
            const meta = ISSUER_META[cert.issuerKey] || {
              Icon: GraduationCap,
              color: 'text-[#22D3EE]',
              bg: 'bg-[#22D3EE]/10 border-[#22D3EE]/25',
            };
            const IssuerIcon = meta.Icon;

            return (
              <Reveal key={cert.id} delay={index * 0.05}>
                <article className="group h-full rounded-3xl bg-[#080D1A]/85 backdrop-blur-md border border-slate-800/90 hover:border-[#3B82F6]/50 p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1">
                  <div>
                    {/* Certificate Image Preview */}
                    {cert.certificateImage && (
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(cert)}
                        className="relative block w-full h-40 mb-5 rounded-2xl overflow-hidden border border-slate-700/70 bg-white cursor-pointer"
                        aria-label={`Preview ${cert.title} certificate`}
                      >
                        <img
                          src={cert.certificateImage}
                          alt={`${cert.title} certificate issued by ${cert.issuer}`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#080D1A]/0 group-hover:bg-[#080D1A]/35 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080D1A]/90 text-xs font-semibold text-[#22D3EE] border border-[#22D3EE]/40">
                            <Eye className="w-3.5 h-3.5" />
                            <span>Inspect Certificate</span>
                          </span>
                        </div>
                      </button>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${meta.bg}`}
                      >
                        <IssuerIcon className={`w-5 h-5 ${meta.color}`} aria-hidden="true" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#101A2D] text-[#94A3B8] border border-slate-800">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC] leading-snug">
                      {cert.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#3B82F6]">{cert.issuer}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800/90 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                      <Calendar className="w-3.5 h-3.5 text-[#22D3EE]" />
                      {cert.completedDate}
                    </span>

                    <button
                      type="button"
                      onClick={() => onPreviewCertificate(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#101A2D] hover:bg-[#3B82F6]/20 border border-slate-700/80 hover:border-[#3B82F6]/50 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#22D3EE]" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
