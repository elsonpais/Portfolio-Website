import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import type { Experience as ExperienceType, Education as EducationType } from "@/data/portfolio";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import { experiences, education } from "@/data/portfolio";

function TimelineDot({ active }: { active?: boolean }) {
  return (
    <div className="relative flex-shrink-0">
      <div
        className={`w-3 h-3 rounded-full border-2 ${
          active
            ? "border-violet-400 bg-violet-500 shadow-[0_0_10px_rgba(124,58,237,0.6)]"
            : "border-[#334155] bg-[#0f172a]"
        }`}
      />
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="section-label">Journey</p>
          <h2 className="section-title">
            Experience &{" "}
            <span className="gradient-text">Education</span>
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* ── Experience ─────────────────────────────────── */}
          <div>
            <RevealOnScroll>
              <div className="flex items-center gap-2 mb-6">
                <Briefcase size={16} className="text-violet-400" />
                <h3 className="font-display font-semibold text-lg">Work Experience</h3>
              </div>
            </RevealOnScroll>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[5px] top-3 bottom-3 timeline-line" />

              <div className="flex flex-col gap-8">
                {experiences.map((exp: ExperienceType, i: number) => (
                  <RevealOnScroll key={exp.id} delay={i * 0.1}>
                    <div className="flex gap-5">
                      <div className="mt-1">
                        <TimelineDot active={exp.current} />
                      </div>

                      <GlassCard spotlight hover padding="md" className="flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <div>
                            <h4 className="font-display font-semibold text-base">
                              {exp.role}
                            </h4>
                            <p className="text-sm text-violet-400 font-medium">
                              {exp.company}
                            </p>
                          </div>
                          {exp.current && (
                            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 font-medium">
                              Current
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs text-[#475569] mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar size={11} />
                            {exp.startDate} – {exp.endDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={11} />
                            {exp.location}
                          </span>
                        </div>

                        <ul className="space-y-1.5 mb-4">
                          {exp.bullets.map((b: string, j: number) => (
                            <li key={j} className="flex gap-2 text-sm text-[#94a3b8]">
                              <span className="text-violet-400 mt-1 flex-shrink-0">▸</span>
                              {b}
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2">
                          {exp.tech.map((t: string) => (
                            <span
                              key={t}
                              className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-[#94a3b8] border border-white/8"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </div>

          {/* ── Education ──────────────────────────────────── */}
          <div>
            <RevealOnScroll>
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap size={16} className="text-cyan-400" />
                <h3 className="font-display font-semibold text-lg">Education</h3>
              </div>
            </RevealOnScroll>

            <div className="relative">
              <div className="absolute left-[5px] top-3 bottom-3 timeline-line" />

              <div className="flex flex-col gap-6">
                {education.map((ed: EducationType, i: number) => (
                  <RevealOnScroll key={ed.id} delay={i * 0.1}>
                    <div className="flex gap-5">
                      <div className="mt-1">
                        <TimelineDot />
                      </div>

                      <GlassCard hover padding="md" className="flex-1">
                        <h4 className="font-display font-semibold text-base mb-1">
                          {ed.degree}
                        </h4>
                        <p className="text-sm text-cyan-400 mb-2">{ed.institution}</p>
                        <div className="flex items-center gap-1 text-xs text-[#475569]">
                          <Calendar size={11} />
                          {ed.period}
                        </div>
                        {ed.grade && (
                          <p className="text-xs text-[#94a3b8] mt-1">Grade: {ed.grade}</p>
                        )}
                      </GlassCard>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
