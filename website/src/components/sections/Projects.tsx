import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, Lock, Smartphone, Globe, X } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import clsx from "clsx";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import TechChip from "@/components/ui/TechChip";
import { projects, type Project, type ProjectCategory } from "@/data/portfolio";

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "android", label: "Android" },
  { id: "web", label: "Web" },
];

const CATEGORY_META: Record<ProjectCategory, { label: string; icon: React.ElementType; gradient: string }> = {
  android: { label: "Android", icon: Smartphone, gradient: "from-violet-600 via-fuchsia-600 to-indigo-700" },
  web: { label: "Web", icon: Globe, gradient: "from-cyan-600 via-sky-600 to-violet-700" },
};

function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const meta = CATEGORY_META[project.category];
  if (project.image) {
    return (
      <div className={clsx("relative overflow-hidden", className)}>
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>
    );
  }
  const Icon = meta.icon;
  return (
    <div className={clsx("relative overflow-hidden bg-gradient-to-br", meta.gradient, className)}>
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255 / 0.15) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
      <div className="relative flex h-full flex-col items-start justify-end gap-3 p-6 text-white transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 backdrop-blur">
          <Icon size={20} />
        </span>
        <span className="font-display text-2xl font-bold tracking-tight drop-shadow">{project.title}</span>
      </div>
    </div>
  );
}

function spanFor(index: number, count: number) {
  const md = count % 2 === 1 && index === 0 ? "md:col-span-2" : "";
  const r = count % 3;
  const lg = r === 1 && index === 0 ? "lg:col-span-6" : r === 2 && index < 2 ? "lg:col-span-3" : "lg:col-span-2";
  return clsx(md, lg);
}

function ProjectCard({ project, wide, onOpen }: { project: Project; wide: boolean; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const meta = CATEGORY_META[project.category];

  return (
    <motion.div style={{ perspective: 1200 }} className="h-full">
      <motion.button
        type="button"
        onClick={onOpen}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={clsx(
          "glass glass-hover spotlight group flex h-full w-full flex-col overflow-hidden rounded-3xl text-left",
          wide && "lg:flex-row"
        )}
        aria-label={`Open details for ${project.title}`}
      >
        <ProjectCover
          project={project}
          className={clsx("aspect-[16/10] w-full shrink-0", wide && "lg:aspect-auto lg:w-[55%] lg:self-stretch")}
        />
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-3 flex items-center justify-between gap-3 text-xs font-medium text-subtle">
            <span className="flex items-center gap-1.5">
              <meta.icon size={13} /> {meta.label} · {project.year}
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-all group-hover:border-accent-a group-hover:bg-accent group-hover:text-white">
              <ArrowUpRight size={15} />
            </span>
          </div>
          <h3 className="font-display text-xl font-semibold">{project.title}</h3>
          <p className="mt-1 text-sm font-medium text-accent-a">{project.tagline}</p>
          <p className={clsx("mt-3 text-sm leading-relaxed text-muted", !wide && "line-clamp-3")}>
            {project.description}
          </p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
            {project.tech.slice(0, wide ? 6 : 4).map((t) => (
              <TechChip key={t} name={t} />
            ))}
            {!wide && project.tech.length > 4 && <span className="chip">+{project.tech.length - 4}</span>}
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const hasLinks = project.liveUrl || project.githubUrl;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line-strong bg-elevated shadow-2xl sm:rounded-3xl"
      >
        <div className="relative">
          <ProjectCover project={project} className="aspect-[16/8] w-full" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-subtle">
            {CATEGORY_META[project.category].label} · {project.year}
          </p>
          <h3 id="project-title" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 font-medium text-accent-a">{project.tagline}</p>
          <p className="mt-5 leading-relaxed text-muted">{project.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <TechChip key={t} name={t} colored />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                <ExternalLink size={15} /> View live
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FiGithub size={15} /> Source code
              </a>
            )}
            {!hasLinks && (
              <p className="flex items-center gap-2 text-sm text-subtle">
                <Lock size={14} /> Private client project — demo available on request.
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Projects"
            title={
              <>
                Things I've <span className="gradient-text">shipped</span>
              </>
            }
            description="A mix of production apps, client work and side projects."
          />
          <RevealOnScroll className="mb-12 md:mb-16">
            <div className="glass inline-flex rounded-2xl p-1" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={clsx(
                    "relative rounded-xl px-5 py-2 text-sm font-medium transition-colors",
                    filter === f.id ? "text-white" : "text-muted hover:text-fg"
                  )}
                >
                  {filter === f.id && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 shadow-lg shadow-violet-900/30"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              ))}
            </div>
          </RevealOnScroll>
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
                className={spanFor(i, visible.length)}
              >
                <ProjectCard
                  project={project}
                  wide={visible.length % 3 === 1 && i === 0}
                  onOpen={() => setSelected(project)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
