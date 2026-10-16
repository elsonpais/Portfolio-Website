import { Heart, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { socials, profile, type Social } from "@/data/portfolio";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const ICON_MAP: Record<string, React.ElementType> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
};

const NAV_LINKS = ["#about", "#experience", "#projects", "#skills", "#contact"];
const NAV_LABELS = ["About", "Experience", "Projects", "Skills", "Contact"];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTop(); }}
            className="font-display font-bold text-xl"
          >
            <span className="gradient-text">EP</span>
            <span className="text-white/80">.</span>
          </a>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((href, i) => (
              <a
                key={href}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-sm text-[#94a3b8] hover:text-white transition-colors"
              >
                {NAV_LABELS[i]}
              </a>
            ))}
          </nav>

          {/* Socials + scroll up */}
          <div className="flex items-center gap-2">
            {socials.map((s: Social) => {
              const Icon = ICON_MAP[s.icon];
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target={s.id !== "email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-[#475569] hover:text-white transition-colors p-1.5"
                >
                  {Icon && <Icon size={16} />}
                </a>
              );
            })}
            <motion.button
              onClick={scrollTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="ml-2 glass rounded-lg p-2 text-[#94a3b8] hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp size={15} />
            </motion.button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-[#475569] flex items-center justify-center gap-1.5">
            Designed &amp; built by{" "}
            <span className="text-[#94a3b8] font-medium">{profile.name}</span>
            <span className="mx-1">·</span>
            Made with{" "}
            <Heart size={11} className="text-red-400 inline mx-0.5" />
            in Mumbai
            <span className="mx-1">·</span>
            {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
