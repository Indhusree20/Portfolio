import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS_DATA } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import ProjectVisual from './ProjectVisuals';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="relative py-20 sm:py-24 bg-[#080D1A] bg-grid-dark border-t border-slate-800/60 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/4 w-[30rem] h-[30rem] rounded-full bg-[#3B82F6]/10 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Engineered"
          highlight="Projects"
          subtitle="Production-oriented full-stack applications, urban digital twin visualizations, and machine learning security systems."
          theme="dark"
        />

        <div className="grid lg:grid-cols-3 gap-7">
          {PROJECTS_DATA.map((project, index) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="group glass-navy animated-border-card rounded-3xl p-6 flex flex-col justify-between transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#3B82F6]/15"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#22D3EE]">
                    <span className="px-2 py-0.5 rounded-md bg-[#3B82F6]/15 border border-[#3B82F6]/30">
                      #{project.number}
                    </span>
                    <span className="text-[#94A3B8] truncate">{project.category}</span>
                  </span>
                </div>

                {/* Stylized Visual Preview */}
                <ProjectVisual type={project.visualType} />

                {/* Title & Summary */}
                <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {project.summary}
                </p>

                {/* Top Key Features */}
                <ul className="mt-4 space-y-2">
                  {project.keyFeatures.slice(0, 2).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs text-[#CBD5E1]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Technology Badges */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#101A2D] text-[#E2E8F0] border border-slate-700/70"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 7 && (
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#3B82F6]/10 text-[#22D3EE] border border-[#3B82F6]/25">
                      +{project.technologies.length - 7} more
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-5 border-t border-slate-800/90 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#F8FAFC] bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] transition-all cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  <span>Project Details</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#F8FAFC] bg-[#101A2D] hover:bg-[#172540] border border-slate-700/80 hover:border-[#22D3EE]/50 transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
