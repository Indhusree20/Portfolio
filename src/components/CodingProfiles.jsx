import { ArrowUpRight, Code2 } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiCodechef, SiLeetcode } from 'react-icons/si';
import { CODING_PROFILES } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const PLATFORM_ICON_MAP = {
  github: { Icon: FaGithub, color: 'text-[#F8FAFC]' },
  linkedin: { Icon: FaLinkedinIn, color: 'text-[#3B82F6]' },
  leetcode: { Icon: SiLeetcode, color: 'text-[#FBBF24]' },
  codechef: { Icon: SiCodechef, color: 'text-[#A78BFA]' },
  codolio: { Icon: Code2, color: 'text-[#22D3EE]' },
};

export default function CodingProfiles() {
  return (
    <section id="profiles" className="relative py-20 sm:py-24 bg-[#080D1A] bg-grid-dark border-t border-slate-800/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Developer Ecosystem"
          title="Coding"
          highlight="Profiles"
          subtitle="Connect across source repositories, competitive programming platforms, and professional networks."
          theme="dark"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CODING_PROFILES.map((profile, idx) => {
            const entry = PLATFORM_ICON_MAP[profile.iconKey] || {
              Icon: Code2,
              color: 'text-[#22D3EE]',
            };
            const PlatformIcon = entry.Icon;

            return (
              <Reveal key={profile.id} delay={idx * 0.05}>
                <article className="group h-full glass-navy rounded-3xl p-5 flex flex-col justify-between hover:border-[#3B82F6]/55 hover:-translate-y-1.5 transition-all duration-200">
                  <div>
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${profile.accent} border border-slate-700/70 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}
                    >
                      <PlatformIcon className={`w-5 h-5 ${entry.color}`} aria-hidden="true" />
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-mono text-[#22D3EE] mt-0.5">{profile.handle}</p>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                      {profile.description}
                    </p>

                    {profile.highlights && profile.highlights.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {profile.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#101A2D] text-[#E2E8F0] border border-slate-700/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-[#101A2D] group-hover:bg-gradient-to-r group-hover:from-[#3B82F6] group-hover:to-[#8B5CF6] border border-slate-700/80 group-hover:border-transparent transition-all"
                  >
                    <span>Visit Profile</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
