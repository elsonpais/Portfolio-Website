import { Calendar, GraduationCap, MapPin } from "lucide-react";
import clsx from "clsx";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import TechChip from "@/components/ui/TechChip";
import { education, experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Experience" title="Experience" />

        <div className="relative flex flex-col gap-6 lg:gap-8">
          {experiences.map((exp, i) => (
            <RevealOnScroll key={exp.id} delay={i * 0.08}>
              <article className="grid gap-4 lg:grid-cols-[12rem_1fr] lg:gap-10">
                <div className="hidden flex-col gap-1 pt-7 text-right lg:flex">
                  <span className="font-display text-sm font-semibold">
                    {exp.startDate} — {exp.endDate}
                  </span>
                  {exp.type && <span className="text-sm text-subtle">{exp.type}</span>}
                </div>

                <div className="relative pl-8 lg:pl-10">
                  <span
                    className={clsx(
                      "absolute left-[7px] top-0 w-px bg-gradient-to-b from-accent-a/70 to-line",
                      i === experiences.length - 1 ? "h-10" : "-bottom-8 lg:-bottom-10"
                    )}
                  />
                  <span
                    className={clsx(
                      "absolute left-0 top-8 h-[15px] w-[15px] rounded-full border-2",
                      exp.current
                        ? "border-accent-a bg-accent shadow-[0_0_0_5px_rgb(139_92_246_/_0.15),0_0_18px_rgb(139_92_246_/_0.6)]"
                        : "border-line-strong bg-bg"
                    )}
                  />

                  <GlassCard spotlight padding="lg">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold">{exp.role}</h3>
                        <p className="mt-0.5 font-medium text-accent-a">{exp.company}</p>
                      </div>
                      {exp.current && (
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-subtle">
                      <span className="flex items-center gap-1.5 lg:hidden">
                        <Calendar size={13} /> {exp.startDate} — {exp.endDate}
                        {exp.type ? ` · ${exp.type}` : ""}
                      </span>
                      {exp.location && (
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} /> {exp.location}
                        </span>
                      )}
                    </div>

                    {exp.summary && <p className="mt-5 leading-relaxed text-muted">{exp.summary}</p>}

                    {exp.bullets.length > 0 && (
                      <ul className="mt-4 grid gap-2.5">
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}

                    {exp.tech.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                        {exp.tech.map((t) => (
                          <TechChip key={t} name={t} colored />
                        ))}
                      </div>
                    )}
                  </GlassCard>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="mb-6 mt-20 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface text-accent-b">
            <GraduationCap size={17} />
          </span>
          <h3 className="font-display text-2xl font-semibold">Education</h3>
        </RevealOnScroll>

        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {education.map((ed, i) => (
            <RevealOnScroll key={ed.id} delay={i * 0.08}>
              <GlassCard spotlight className="flex h-full flex-col gap-3">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-subtle">
                  <Calendar size={12} /> {ed.period}
                </span>
                <h4 className="font-display text-lg font-semibold leading-snug">{ed.degree}</h4>
                <p className="text-sm leading-relaxed text-muted">{ed.institution}</p>
              </GlassCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
