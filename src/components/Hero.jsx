import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Cpu,
  Download,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiCodechef, SiLeetcode } from 'react-icons/si';
import { CODING_PROFILES, PERSONAL_INFO } from '../data/portfolioData';
import { useTypingEffect } from '../hooks/useTypingEffect';

const FLOATING_NODES = [
  { top: '14%', left: '8%', size: 6, delay: 0, color: 'bg-[#3B82F6]/50' },
  { top: '24%', left: '46%', size: 4, delay: 1.2, color: 'bg-[#22D3EE]/50' },
  { top: '72%', left: '12%', size: 5, delay: 0.6, color: 'bg-[#8B5CF6]/50' },
  { top: '80%', left: '54%', size: 4, delay: 1.8, color: 'bg-[#3B82F6]/40' },
  { top: '18%', right: '9%', size: 6, delay: 0.9, color: 'bg-[#22D3EE]/45' },
  { top: '68%', right: '7%', size: 5, delay: 1.5, color: 'bg-[#8B5CF6]/45' },
];

export default function Hero({ onDownloadResume, isCheckingResume }) {
  const prefersReducedMotion = useReducedMotion();
  const typedRole = useTypingEffect(PERSONAL_INFO.heroRoles);

  // Interactive 3D tilt & parallax motion values for the Hero portrait stage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const badgeLeftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const badgeLeftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const badgeRightX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const badgeRightY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handlePortraitPointerMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePortraitPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const githubUrl = CODING_PROFILES.find((p) => p.id === 'github')?.url;
  const linkedinUrl = CODING_PROFILES.find((p) => p.id === 'linkedin')?.url;
  const leetcodeUrl = CODING_PROFILES.find((p) => p.id === 'leetcode')?.url;
  const codechefUrl = CODING_PROFILES.find((p) => p.id === 'codechef')?.url;

  const socialLinks = [
    { label: 'GitHub', href: githubUrl, icon: FaGithub },
    { label: 'LinkedIn', href: linkedinUrl, icon: FaLinkedinIn },
    { label: 'LeetCode', href: leetcodeUrl, icon: SiLeetcode },
    { label: 'CodeChef', href: codechefUrl, icon: SiCodechef },
    { label: 'Email', href: `mailto:${PERSONAL_INFO.email}`, icon: Mail, isMail: true },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#080D1A] bg-grid-dark overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Ambient Radial Gradient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-[#3B82F6]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#8B5CF6]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/3 w-[26rem] h-[26rem] rounded-full bg-[#22D3EE]/10 blur-[120px]"
      />

      {/* Lightweight Subtle Geometric Particles */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {FLOATING_NODES.map((node, index) => (
            <motion.span
              key={index}
              style={{
                top: node.top,
                left: node.left,
                right: node.right,
                width: node.size,
                height: node.size,
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [0.35, 0.85, 0.35],
              }}
              transition={{
                duration: 5 + index,
                delay: node.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute rounded-full ${node.color}`}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Introduction, Title, CTAs, Socials */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101A2D]/90 border border-[#3B82F6]/30 text-xs sm:text-sm font-medium text-[#22D3EE] mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>AI &amp; Data Science · Full-Stack Engineering</span>
            </div>

            <p className="text-lg sm:text-xl font-medium text-[#94A3B8] mb-2">
              Hello, I&apos;m
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-extrabold tracking-tight text-[#F8FAFC] leading-[1.08]">
              {PERSONAL_INFO.name}
            </h1>

            <div className="mt-4 min-h-[2.25rem] sm:min-h-[2.5rem] flex items-center">
              <p className="text-lg sm:text-2xl font-semibold bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                <span className="sr-only">
                  AI &amp; Data Science Engineer | Full-Stack Developer
                </span>
                <span aria-hidden="true">
                  {typedRole}
                  <span className="inline-block w-[2px] h-[1.1em] ml-1 align-middle bg-[#22D3EE] animate-pulse" />
                </span>
              </p>
            </div>

            <p className="mt-2 text-xs sm:text-sm font-medium tracking-wide text-[#94A3B8]/90 uppercase">
              AI &amp; Data Science Engineer &nbsp;|&nbsp; Full-Stack Developer
            </p>

            <p className="mt-5 text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed">
              {PERSONAL_INFO.heroTagline}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#F8FAFC] bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] shadow-lg shadow-[#3B82F6]/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isCheckingResume}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#F8FAFC] bg-[#101A2D]/85 hover:bg-[#172540] border border-slate-700/80 hover:border-[#22D3EE]/60 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
              >
                <Download className="w-4 h-4 text-[#22D3EE]" />
                <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
              </button>
            </div>

            {/* Social Links & Location */}
            <div className="mt-9 pt-7 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-2.5">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.isMail ? undefined : '_blank'}
                      rel={item.isMail ? undefined : 'noopener noreferrer'}
                      aria-label={item.label}
                      title={item.label}
                      className="w-10 h-10 rounded-xl bg-[#101A2D]/90 border border-slate-800 hover:border-[#3B82F6]/60 text-[#94A3B8] hover:text-[#22D3EE] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#94A3B8]">
                <MapPin className="w-4 h-4 text-[#3B82F6]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Merged Portrait Stage */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            {PERSONAL_INFO.profileImage ? (
              <div
                onMouseMove={handlePortraitPointerMove}
                onMouseLeave={handlePortraitPointerLeave}
                style={{ perspective: 1100 }}
                className="relative w-full max-w-[27rem] select-none"
              >
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotateX,
                          rotateY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  className="relative pt-4 pb-2"
                >
                  {/* Depth Layer 1: Volumetric Back Glow & Orbiting Ring */}
                  <div
                    aria-hidden="true"
                    style={{ transform: 'translateZ(-36px)' }}
                    className="pointer-events-none absolute inset-x-6 top-8 bottom-6 flex items-center justify-center"
                  >
                    <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#3B82F6]/30 via-[#8B5CF6]/25 to-[#22D3EE]/30 blur-3xl opacity-85" />
                    <motion.div
                      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                      transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                      className="absolute w-[19rem] h-[19rem] sm:w-[21.5rem] sm:h-[21.5rem] rounded-full border border-dashed border-[#3B82F6]/35"
                    />
                    <div className="absolute w-[16rem] h-[16rem] sm:w-[18rem] sm:h-[18rem] rounded-full border border-[#22D3EE]/20" />
                  </div>

                  {/* Depth Layer 2: Translucent Navy Glass Backdrop Arch */}
                  <div
                    aria-hidden="true"
                    style={{ transform: 'translateZ(6px)' }}
                    className="pointer-events-none absolute inset-x-6 top-14 bottom-2 rounded-[2.25rem] bg-gradient-to-b from-[#101A2D]/70 via-[#101A2D]/40 to-[#080D1A]/95 border border-slate-700/45 shadow-2xl shadow-black/50 backdrop-blur-md"
                  />

                  {/* Depth Layer 3: Foreground Transparent Cutout Merged Into Page */}
                  <div
                    style={{ transform: 'translateZ(42px)' }}
                    className="relative z-10 mx-auto w-[92%] flex justify-center"
                  >
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt="Indhusree M - AI and Data Science Engineer and Full-Stack Developer"
                      className="w-full max-h-[28rem] sm:max-h-[30rem] object-contain object-bottom drop-shadow-[0_26px_38px_rgba(2,6,23,0.85)]"
                    />
                    {/* Seamless bottom blend into the page background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/65 to-transparent"
                    />
                  </div>

                  {/* Depth Layer 4: Floating 3D Parallax Glass Badges */}
                  <motion.div
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            transform: 'translateZ(72px)',
                            x: badgeLeftX,
                            y: badgeLeftY,
                          }
                    }
                    className="hidden sm:flex absolute left-0 top-16 z-20 items-center gap-2.5 px-3.5 py-2 rounded-2xl glass-navy border border-[#3B82F6]/40 shadow-xl"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#3B82F6]/20 text-[#22D3EE] flex items-center justify-center">
                      <GraduationCap className="w-4 h-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10px] uppercase tracking-wider text-[#94A3B8] font-semibold">
                        B.Tech AI &amp; DS
                      </p>
                      <p className="text-xs font-bold text-[#F8FAFC]">KIT · CGPA 7.97</p>
                    </div>
                  </motion.div>

                  <motion.div
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            transform: 'translateZ(78px)',
                            x: badgeRightX,
                            y: badgeRightY,
                          }
                    }
                    className="hidden sm:flex absolute right-0 bottom-14 z-20 items-center gap-2.5 px-3.5 py-2 rounded-2xl glass-navy border border-[#8B5CF6]/40 shadow-xl"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#8B5CF6]/20 text-[#C4B5FD] flex items-center justify-center">
                      <Cpu className="w-4 h-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10px] uppercase tracking-wider text-[#94A3B8] font-semibold">
                        Focus
                      </p>
                      <p className="text-xs font-bold text-[#F8FAFC]">ML &amp; Full-Stack</p>
                    </div>
                  </motion.div>

                  {/* Grounded identity strip on mobile & desktop base */}
                  <div
                    style={{ transform: 'translateZ(56px)' }}
                    className="relative z-20 -mt-3 mx-4 rounded-2xl glass-navy border border-slate-700/70 px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-[#F8FAFC]">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="text-[11px] text-[#94A3B8]">
                        AI &amp; Data Science · Full-Stack
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#3B82F6]/15 text-[#22D3EE] border border-[#3B82F6]/30">
                      Class of 2028
                    </span>
                  </div>
                </motion.div>
              </div>
            ) : (
              <div className="relative w-full max-w-[26rem]">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#3B82F6]/25 via-[#8B5CF6]/20 to-[#22D3EE]/25 blur-2xl opacity-75"
                />

                <div className="relative rounded-3xl glass-navy animated-border-card p-6 sm:p-7 overflow-hidden">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]/80" />
                    </div>
                    <span className="text-[11px] font-mono text-[#94A3B8]">
                      engineer.profile
                    </span>
                  </div>

                  <div className="relative my-6 flex items-center justify-center py-4">
                    <motion.div
                      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                      transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                      className="w-44 h-44 rounded-full border border-dashed border-[#3B82F6]/35 flex items-center justify-center"
                    >
                      <div className="w-36 h-36 rounded-full border border-[#8B5CF6]/30" />
                    </motion.div>

                    <div className="absolute flex flex-col items-center justify-center w-28 h-28 rounded-2xl bg-gradient-to-br from-[#101A2D] to-[#080D1A] border border-[#3B82F6]/40 shadow-xl shadow-[#3B82F6]/15">
                      <span className="font-display text-3xl font-extrabold tracking-tight bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
                        {PERSONAL_INFO.initials}
                      </span>
                      <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#94A3B8]">
                        AI &amp; Full-Stack
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-left">
                    <div className="rounded-xl bg-[#080D1A]/75 border border-slate-800/90 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                        <GraduationCap className="w-3.5 h-3.5 text-[#3B82F6]" />
                        <span>Degree</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-semibold text-[#F8FAFC]">
                        B.Tech AI &amp; DS
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#080D1A]/75 border border-slate-800/90 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                        <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
                        <span>CGPA</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-semibold text-[#F8FAFC]">
                        7.97 · Class of 2028
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#080D1A]/75 border border-slate-800/90 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                        <Cpu className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        <span>Core Focus</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-semibold text-[#F8FAFC]">
                        ML, NLP &amp; GenAI
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#080D1A]/75 border border-slate-800/90 p-3">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                        <Layers className="w-3.5 h-3.5 text-[#3B82F6]" />
                        <span>Engineering</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-semibold text-[#F8FAFC]">
                        React &amp; Node.js
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 lg:mt-14 flex justify-center">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="inline-flex flex-col items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#22D3EE] transition-colors"
            aria-label="Scroll to About section"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-8 h-8 rounded-full border border-slate-700/80 flex items-center justify-center bg-[#101A2D]/70"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
