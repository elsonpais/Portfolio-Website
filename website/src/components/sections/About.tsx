import { MapPin, Rocket } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import GitHubStats from "@/components/ui/GitHubStats";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/portfolio";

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
        <SectionHeading eyebrow="About" title="About" />

        <div className="grid gap-4 lg:grid-cols-6 lg:gap-5">
          <RevealOnScroll className="lg:col-span-4">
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

          <div className="flex flex-col gap-4 lg:col-span-2 lg:gap-5">
            <RevealOnScroll delay={0.08} className="flex-1">
              <GlassCard spotlight className="flex h-full flex-col justify-between gap-6">
                <Label icon={Rocket}>Current work</Label>
                <p className="font-display text-lg font-semibold leading-snug">{profile.nowBuilding}</p>
                <p className="text-sm text-muted">{profile.freelanceNote}</p>
              </GlassCard>
            </RevealOnScroll>

            <RevealOnScroll delay={0.12} className="flex-1">
              <GlassCard spotlight className="h-full">
                <GitHubStats />
              </GlassCard>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
