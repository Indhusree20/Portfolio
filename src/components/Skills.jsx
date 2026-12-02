import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Globe,
  MessageSquareText,
  Network,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { FaJava } from 'react-icons/fa';
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
} from 'react-icons/si';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const SKILL_ICON_MAP = {
  python: { Icon: SiPython, color: 'text-[#38BDF8]' },
  java: { Icon: FaJava, color: 'text-[#F97316]' },
  c: { Icon: SiC, color: 'text-[#60A5FA]' },
  cpp: { Icon: SiCplusplus, color: 'text-[#3B82F6]' },
  javascript: { Icon: SiJavascript, color: 'text-[#FACC15]' },
  html5: { Icon: SiHtml5, color: 'text-[#FB923C]' },
  css3: { Icon: SiCss, color: 'text-[#38BDF8]' },
  react: { Icon: SiReact, color: 'text-[#22D3EE]' },
  nodejs: { Icon: SiNodedotjs, color: 'text-[#4ADE80]' },
  express: { Icon: SiExpress, color: 'text-[#E2E8F0]' },
  api: { Icon: Globe, color: 'text-[#8B5CF6]' },
  ml: { Icon: BrainCircuit, color: 'text-[#3B82F6]' },
  dl: { Icon: Network, color: 'text-[#8B5CF6]' },
  nlp: { Icon: MessageSquareText, color: 'text-[#22D3EE]' },
  genai: { Icon: Sparkles, color: 'text-[#A78BFA]' },
  analysis: { Icon: BarChart3, color: 'text-[#38BDF8]' },
  mysql: { Icon: SiMysql, color: 'text-[#38BDF8]' },
  mongodb: { Icon: SiMongodb, color: 'text-[#4ADE80]' },
  git: { Icon: SiGit, color: 'text-[#F97316]' },
  github: { Icon: SiGithub, color: 'text-[#F8FAFC]' },
  vscode: { Icon: Code2, color: 'text-[#3B82F6]' },
  jupyter: { Icon: SiJupyter, color: 'text-[#FB923C]' },
};

const CATEGORY_ICON_MAP = {
  languages: Terminal,
  frontend: Code2,
  backend: Server,
  'ai-ds': BrainCircuit,
  databases: Database,
  tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24 bg-[#080D1A] bg-grid-dark border-t border-slate-800/60 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[28rem] h-[28rem] rounded-full bg-[#8B5CF6]/10 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills &"
          highlight="Technologies"
          subtitle="Core languages, frameworks, AI & data science capabilities, databases, and developer tooling used across projects."
          theme="dark"
        />

        {/* Interactive Category Tabs */}
        <Reveal className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-[#F8FAFC] border-transparent shadow-md shadow-[#3B82F6]/20'
                : 'bg-[#080D1A]/65 text-[#94A3B8] border-slate-700/70 hover:text-[#F8FAFC] hover:border-[#3B82F6]/40'
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-[#F8FAFC] border-transparent shadow-md shadow-[#3B82F6]/20'
                  : 'bg-[#080D1A]/65 text-[#94A3B8] border-slate-700/70 hover:text-[#F8FAFC] hover:border-[#3B82F6]/40'
              }`}
            >
              {category.title}
            </button>
          ))}
        </Reveal>

        {/* Category Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="rounded-3xl bg-[#080D1A]/75 backdrop-blur-md border border-slate-800/90 hover:border-[#3B82F6]/45 p-6 transition-colors duration-200"
              >
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-800/80">
                  <div className="w-10 h-10 rounded-xl bg-[#101A2D] border border-[#3B82F6]/30 flex items-center justify-center text-[#22D3EE]">
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#F8FAFC]">
                    {category.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => {
                    const entry = SKILL_ICON_MAP[skill.iconKey] || {
                      Icon: Code2,
                      color: 'text-[#3B82F6]',
                    };
                    const SkillIcon = entry.Icon;
                    return (
                      <div
                        key={skill.name}
                        className="group flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#101A2D]/85 border border-slate-800 hover:border-[#22D3EE]/50 hover:-translate-y-0.5 transition-all duration-200"
                      >
                        <SkillIcon
                          className={`w-5 h-5 shrink-0 ${entry.color} group-hover:scale-110 transition-transform duration-200`}
                          aria-hidden="true"
                        />
                        <span className="text-xs sm:text-sm font-medium text-[#F8FAFC]/90 leading-snug">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
