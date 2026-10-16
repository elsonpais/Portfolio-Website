import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ArrowUpRight } from "lucide-react";
import { FiGithub as Github } from "react-icons/fi";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import { projects, type Project } from "@/data/portfolio";

const CATEGORIES = [
  { id: "all",      label: "All" },
  { id: "android",  label: "Android" },
  { id: "web",      label: "Web" },
  { id: "fullstack",label: "Full Stack" },
];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-2xl border border-white/10 max-w-lg w-full overflow-hidden"
        >
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-3 right-3 glass rounded-lg p-1.5 text-white/70 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-2 mb-3">
              <h3 className="font-display font-bold text-xl">{project.title}</h3>
              <span className="text-xs px-2 py-1 rounded glass text-[#94a3b8] flex-shrink-0">
                {project.year}
              </span>
            </div>

            <p className="text-sm text-[#94a3b8] leading-relaxed mb-4">
              {project.longDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((t: string) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/20"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent flex items-center gap-2 text-sm py-2.5 px-4"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex items-center gap-2 text-sm py-2.5 px-4"
                >
                  <Github size={14} />
                  Source
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="cursor-pointer group"
      onClick={onClick}
    >
      <GlassCard spotlight className="h-full flex flex-col" padding="none">
        {/* Image */}
        <div className="relative h-44 overflow-hidden rounded-t-2xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-violet-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="glass rounded-xl p-2">
              <ArrowUpRight size={20} className="text-white" />
            </div>
          </div>

          <div className="absolute bottom-3 left-3 flex gap-2">
            <span className="text-xs px-2 py-0.5 rounded-full glass text-white/80">
              {project.category}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full glass text-white/60">
              {project.year}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display font-semibold text-base mb-2 group-hover:text-violet-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-[#94a3b8] leading-relaxed mb-4 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 4).map((t: string) => (
              <span
                key={t}
                className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-[#94a3b8] border border-white/8"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-[#475569]">
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 pt-3 border-t border-white/8">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 text-xs text-[#94a3b8] hover:text-white transition-colors"
              >
                <ExternalLink size={12} />
                Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 text-xs text-[#94a3b8] hover:text-white transition-colors"
              >
                <Github size={12} />
                Source
              </a>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p: Project) => p.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">
            Selected{" "}
            <span className="gradient-text">Projects</span>
          </h2>
        </RevealOnScroll>

        {/* Filter bar */}
        <RevealOnScroll delay={0.1} className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-900/30"
                  : "glass text-[#94a3b8] hover:text-white"
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </RevealOnScroll>

        {/* Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence>
            {filtered.map((project: Project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelected(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-[#475569] py-16 text-sm">
            No projects in this category yet.
          </p>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
