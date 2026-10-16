import { motion } from "framer-motion";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import { skillGroups, techMarquee } from "@/data/portfolio";
import type { SkillGroup } from "@/data/portfolio";

const LEVEL_COLORS: Record<string, string> = {
  expert:     "bg-gradient-to-r from-violet-500 to-cyan-500",
  proficient: "bg-gradient-to-r from-violet-500/70 to-cyan-500/50",
  learning:   "bg-violet-500/30",
};

const LEVEL_WIDTHS: Record<string, string> = {
  expert:     "w-[92%]",
  proficient: "w-[70%]",
  learning:   "w-[40%]",
};

function SkillGroupCard({ group, delay }: { group: SkillGroup; delay: number }) {
  return (
    <RevealOnScroll delay={delay}>
      <GlassCard spotlight hover className="h-full">
        <div className="flex items-center gap-2.5 mb-5">
          <span className="text-2xl">{group.icon}</span>
          <h3 className="font-display font-semibold text-base">{group.label}</h3>
        </div>

        <div className="space-y-3.5">
          {group.skills.map((skill: SkillGroup["skills"][number]) => (
            <div key={skill.name}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-sm text-[#94a3b8]">{skill.name}</span>
                <span className="text-[11px] text-[#475569] capitalize">{skill.level}</span>
              </div>
              <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${LEVEL_COLORS[skill.level]}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: undefined }}
                  viewport={{ once: true }}
                >
                  <div className={`h-full ${LEVEL_WIDTHS[skill.level]}`} />
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </RevealOnScroll>
  );
}

function Marquee() {
  const doubled = [...techMarquee, ...techMarquee];
  return (
    <div className="mt-14 relative overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10 pointer-events-none" />

      <div className="marquee-track">
        {doubled.map((tech, i) => (
          <div
            key={i}
            className="flex-shrink-0 mx-4 glass px-5 py-2.5 rounded-xl text-sm text-[#94a3b8] border border-white/8 hover:text-white hover:border-white/15 transition-colors cursor-default"
          >
            {tech}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="section-label">Tech Stack</p>
          <h2 className="section-title">
            Skills &{" "}
            <span className="gradient-text">Technologies</span>
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group: SkillGroup, i: number) => (
            <SkillGroupCard key={group.id} group={group} delay={i * 0.07} />
          ))}
        </div>

        <Marquee />
      </div>
    </section>
  );
}
