import { MapPin, Cpu } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import GitHubStats from "@/components/ui/GitHubStats";
import { profile } from "@/data/portfolio";

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Shipped", value: "10+" },
  { label: "Tech Stack", value: "15+" },
  { label: "GitHub Repos", value: "20+" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="section-label">About</p>
          <h2 className="section-title">
            A bit about{" "}
            <span className="gradient-text">me</span>
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Photo + bio – spans 2 cols on lg */}
          <RevealOnScroll delay={0.05} className="lg:col-span-2">
            <GlassCard spotlight className="h-full flex flex-col sm:flex-row gap-6">
              {/* Photo */}
              <div className="flex-shrink-0">
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden gradient-border">
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-900/30 to-transparent" />
                </div>
              </div>

              {/* Bio */}
              <div className="flex flex-col justify-center gap-3">
                <h3 className="font-display font-semibold text-xl">{profile.name}</h3>
                <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
                  <MapPin size={13} className="text-violet-400" />
                  {profile.location}
                </div>
                <p className="text-sm text-[#94a3b8] leading-relaxed">{profile.bio}</p>
              </div>
            </GlassCard>
          </RevealOnScroll>

          {/* Location / Status */}
          <RevealOnScroll delay={0.1}>
            <GlassCard className="h-full flex flex-col gap-4 justify-between">
              <div>
                <p className="text-xs text-[#475569] font-medium uppercase tracking-widest mb-3">
                  Status
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <div className="relative flex h-2.5 w-2.5">
                    <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </div>
                  <span className="text-sm text-emerald-400 font-medium">Employed</span>
                </div>
                <p className="text-xs text-[#94a3b8] leading-relaxed">
                  Android Developer at InstaGo.<br />Open to freelance & side projects.
                </p>
              </div>
              <div>
                <p className="text-xs text-[#475569] font-medium uppercase tracking-widest mb-2">
                  Now Building
                </p>
                <p className="text-sm text-[#94a3b8]">{profile.nowBuilding}</p>
              </div>
            </GlassCard>
          </RevealOnScroll>

          {/* Stats */}
          {stats.map((s, i) => (
            <RevealOnScroll key={s.label} delay={0.08 * (i + 2)}>
              <GlassCard className="text-center" hover>
                <p className="font-display font-bold text-3xl gradient-text mb-1">{s.value}</p>
                <p className="text-sm text-[#94a3b8]">{s.label}</p>
              </GlassCard>
            </RevealOnScroll>
          ))}

          {/* GitHub Stats */}
          <RevealOnScroll delay={0.22} className="lg:col-span-3">
            <GlassCard className="flex flex-col gap-3">
              <p className="text-xs font-medium uppercase tracking-widest text-[#475569]">
                GitHub
              </p>
              <GitHubStats />
            </GlassCard>
          </RevealOnScroll>

          {/* Currently learning */}
          <RevealOnScroll delay={0.25} className="lg:col-span-2">
            <GlassCard className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Cpu size={15} className="text-cyan-400" />
                <p className="text-xs font-medium uppercase tracking-widest text-[#475569]">
                  Currently Learning
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.currentlyLearning.map((item: string) => (
                  <span
                    key={item}
                    className="text-sm px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
