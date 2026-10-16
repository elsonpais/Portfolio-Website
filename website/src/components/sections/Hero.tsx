import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { techIcons } from "@/lib/icons";
import SocialLinks from "@/components/ui/SocialLinks";
import { scrollToId } from "@/lib/scroll";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const done = !deleting && text === word;
    const cleared = deleting && text === "";
    const delay = done ? 1800 : cleared ? 300 : deleting ? 35 : 75;

    const timeout = setTimeout(() => {
      if (done) setDeleting(true);
      else if (cleared) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words]);

  return text;
}

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const ORBIT_TECH = [
  { name: "Kotlin", className: "left-[6%] top-[18%]", delay: 0 },
  { name: "React", className: "right-[4%] top-[28%]", delay: 0.8 },
  { name: "n8n", className: "left-[10%] bottom-[18%]", delay: 1.6 },
  { name: "Android", className: "right-[10%] bottom-[12%]", delay: 2.4 },
];

function HeroVisual() {
  const reduce = useReducedMotion();
  const [desktop, setDesktop] = useState(() => window.matchMedia("(min-width: 1024px)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
      className="relative mx-auto aspect-square w-full max-w-[540px]"
    >
      <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-violet-600/30 via-indigo-500/10 to-cyan-500/25 blur-3xl" />

      {desktop && !reduce ? (
        <Suspense fallback={null}>
          <div className="absolute inset-0">
            <HeroScene />
          </div>
        </Suspense>
      ) : (
        <div className="absolute inset-[22%] rounded-full bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 opacity-80 shadow-[0_0_120px_rgb(124_58_237_/_0.5)]" />
      )}

      {ORBIT_TECH.map((t) => {
        const entry = techIcons[t.name];
        const Icon = entry?.icon;
        return (
          <motion.div
            key={t.name}
            className={`glass absolute hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium sm:flex ${t.className}`}
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: t.delay }}
          >
            {Icon && <Icon size={14} style={{ color: entry.color }} />}
            {t.name}
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section id="home" className="relative z-[1] flex min-h-[100svh] items-center pb-16 pt-28 lg:pb-20 lg:pt-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <motion.div variants={container} initial="hidden" animate="visible" className="flex flex-col items-start">
          <motion.div
            variants={item}
            className="glass mb-7 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-xs font-medium text-muted sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
          </motion.div>

          <motion.p variants={item} className="mb-3 font-display text-lg font-medium text-muted sm:text-xl">
            Hi, I'm
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-[clamp(3rem,9vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.035em]"
          >
            <span className="gradient-text-warm">{first}</span> <span>{rest.join(" ")}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 flex h-9 items-center font-display text-xl font-semibold sm:text-2xl"
            aria-label={profile.roles.join(", ")}
          >
            <span className="text-muted">I'm a&nbsp;</span>
            <span className="gradient-text">{role}</span>
            <span className="caret ml-0.5 inline-block h-6 w-[2px] translate-y-[1px] bg-accent-a" />
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.heroIntro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => scrollToId("projects")} className="btn btn-accent group">
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <a href={profile.cvUrl} download="Elson Pais Resume.pdf" className="btn btn-ghost">
              <Download size={16} />
              Download CV
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <SocialLinks />
            <span className="hidden h-6 w-px bg-line sm:block" />
            <span className="flex items-center gap-1.5 text-sm text-subtle">
              <MapPin size={14} /> {profile.location}
            </span>
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-subtle transition-colors hover:text-fg lg:flex"
        aria-label="Scroll to About"
      >
        <span className="tracking-[0.2em]">SCROLL</span>
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={15} />
        </motion.span>
      </motion.button>
    </section>
  );
}
