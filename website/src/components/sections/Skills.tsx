import { Code2, Database, Cloud, Smartphone } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/portfolio";
import { techIcons } from "@/lib/icons";

const GROUP_ICONS: Record<string, React.ElementType> = {
  mobile: Smartphone,
  web: Code2,
  data: Database,
  tools: Cloud,
};

function SkillTile({ name }: { name: string }) {
  const entry = techIcons[name];
  const Icon = entry?.icon;
  return (
    <div className="group/tile flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-hover">
      {Icon && (
        <Icon
          size={18}
          className="shrink-0 grayscale transition-all duration-300 group-hover/tile:grayscale-0"
          style={{ color: entry.color }}
        />
      )}
      <span className="truncate text-sm text-muted transition-colors group-hover/tile:text-fg">{name}</span>
    </div>
  );
}

function Marquee() {
  const names = Object.keys(techIcons);
  const loop = [...names, ...names];
  return (
    <div className="marquee mt-16 overflow-hidden py-2" aria-hidden="true">
      <div className="marquee-track gap-3 pr-3">
        {loop.map((name, i) => {
          const { icon: Icon, color } = techIcons[name];
          return (
            <span
              key={`${name}-${i}`}
              className="glass flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium text-muted"
            >
              <Icon size={16} style={{ color }} />
              {name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills"
          title={
            <>
              My <span className="gradient-text">toolkit</span>
            </>
          }
          description="The languages, frameworks and tools I reach for to take an idea from sketch to production."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {skillGroups.map((group, i) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <RevealOnScroll key={group.id} delay={i * 0.06}>
                <GlassCard spotlight padding="lg" className="h-full">
                  <div className="mb-6 flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20 text-accent-a ring-1 ring-inset ring-line">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{group.label}</h3>
                      <p className="text-sm text-muted">{group.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-2">
                    {group.skills.map((s) => (
                      <SkillTile key={s} name={s} />
                    ))}
                  </div>
                </GlassCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      <Marquee />
    </section>
  );
}
