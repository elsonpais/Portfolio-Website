import { MapPin, Rocket, Sparkles } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import GitHubStats from "@/components/ui/GitHubStats";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile, stats } from "@/data/portfolio";

function Label({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-subtle">
      <Icon size={14} className="text-accent-a" />
      {children}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              Engineer by trade, <span className="gradient-text">builder</span> by habit.
            </>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          <RevealOnScroll className="sm:col-span-2 lg:col-span-4 lg:row-span-2">
            <GlassCard spotlight padding="lg" className="flex h-full flex-col gap-7 sm:flex-row sm:items-center">
              <div className="gradient-border relative aspect-[4/5] w-36 shrink-0 overflow-hidden rounded-2xl sm:w-44">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-950/50 via-transparent to-transparent" />
              </div>
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold">{profile.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-subtle">
                    <MapPin size={14} /> {profile.location}
                  </p>
                </div>
                {profile.bio.map((p) => (
                  <p key={p.slice(0, 24)} className="leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08} className="lg:col-span-2">
            <GlassCard spotlight className="flex h-full flex-col justify-between gap-6">
              <Label icon={Rocket}>Now building</Label>
              <div>
                <p className="font-display text-lg font-semibold leading-snug">{profile.nowBuilding}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> In production at InstaGo
                </p>
              </div>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.12} className="lg:col-span-2">
            <GlassCard spotlight className="h-full">
              <GitHubStats />
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.16} className="sm:col-span-2 lg:col-span-4">
            <GlassCard padding="none" className="h-full">
              <dl className="grid h-full grid-cols-2 sm:grid-cols-4">
                {stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex flex-col justify-center gap-1 p-6 ${
                      i % 2 === 1 ? "border-l border-line" : ""
                    } ${i >= 2 ? "border-t border-line sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
                  >
                    <dt className="order-2 text-sm text-muted">{s.label}</dt>
                    <dd className="order-1 font-display text-3xl font-bold sm:text-4xl">
                      <span className="gradient-text">{s.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2} className="sm:col-span-2 lg:col-span-2">
            <GlassCard className="flex h-full flex-col gap-5">
              <Label icon={Sparkles}>Currently learning</Label>
              <div className="flex flex-wrap gap-2">
                {profile.currentlyLearning.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 text-sm text-accent-a"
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
