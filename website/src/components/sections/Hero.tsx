import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Eye } from "lucide-react";
import { profile, socials } from "@/data/portfolio";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

const ICON_MAP: Record<string, React.ElementType> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
};

function TypewriterRoles({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const current = roles[index];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (charIndex < current.length) {
        timeout = setTimeout(() => {
          setText(current.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, 70);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setText(current.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        }, 40);
      } else {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, index, roles]);

  return (
    <span className="gradient-text font-bold">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  );
}

const stagger = {
  container: { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } },
  item: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  },
} as const;

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollDown = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Canvas */}
      <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-60 md:opacity-90 pointer-events-none md:pointer-events-auto">
        {!prefersReducedMotion ? (
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        ) : (
          /* Reduced-motion fallback: static gradient orb */
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-72 h-72 rounded-full bg-gradient-to-br from-violet-600/30 to-cyan-500/20 blur-3xl" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <motion.div
          variants={stagger.container}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          {/* Availability badge */}
          <motion.div variants={stagger.item} className="flex items-center gap-2 mb-6">
            <div className="relative flex h-2.5 w-2.5">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </div>
            <span className="text-sm text-[#94a3b8]">
              Currently{" "}
              <span className="text-emerald-400 font-medium">employed</span>{" "}
              at InstaGo · Open to side projects
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={stagger.item}
            className="font-display font-bold leading-[1.05] mb-4"
            style={{ fontSize: "clamp(2.8rem, 8vw, 5rem)" }}
          >
            Hi, I'm{" "}
            <span className="gradient-text-warm">{profile.name.split(" ")[0]}</span>
            <br />
            <span className="text-white/80">{profile.name.split(" ")[1]}</span>
          </motion.h1>

          {/* Role typewriter */}
          <motion.p
            variants={stagger.item}
            className="font-display text-xl md:text-2xl text-[#94a3b8] mb-4"
          >
            <TypewriterRoles roles={profile.roles} />
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={stagger.item}
            className="text-[#94a3b8] text-base md:text-lg leading-relaxed mb-8 max-w-xl"
          >
            {profile.bio}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={stagger.item}
            className="flex flex-wrap items-center gap-3 mb-10"
          >
            <motion.button
              onClick={scrollToProjects}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-accent flex items-center gap-2"
            >
              <Eye size={16} />
              View My Work
            </motion.button>

            <motion.a
              href={profile.cvUrl}
              download
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-ghost flex items-center gap-2"
            >
              <Download size={16} />
              Download CV
            </motion.a>
          </motion.div>

          {/* Socials */}
          <motion.div variants={stagger.item} className="flex items-center gap-3">
            {socials.map((s: typeof socials[number]) => {
              const Icon = ICON_MAP[s.icon];
              return (
                <motion.a
                  key={s.id}
                  href={s.url}
                  target={s.id !== "email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="glass rounded-xl p-2.5 text-[#94a3b8] hover:text-white transition-colors"
                >
                  {Icon && <Icon size={18} />}
                </motion.a>
              );
            })}
            <span className="w-10 h-px bg-white/10" />
            <span className="text-xs text-[#475569]">{profile.location}</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#475569] hover:text-[#94a3b8] transition-colors"
          aria-label="Scroll down"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <ArrowDown size={18} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
