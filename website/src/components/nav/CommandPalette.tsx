import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, FileText, Hash, Mail, Search } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import clsx from "clsx";
import { profile, socials } from "@/data/portfolio";

type Cmd = {
  id: string;
  label: string;
  group: "Navigate" | "Links";
  icon: React.ElementType;
  run: { section: string } | { href: string; download?: boolean };
};

const SECTIONS = ["home", "about", "experience", "projects", "skills", "contact"];

const COMMANDS: Cmd[] = [
  ...SECTIONS.map<Cmd>((s) => ({
    id: s,
    label: s[0].toUpperCase() + s.slice(1),
    group: "Navigate",
    icon: Hash,
    run: { section: s },
  })),
  { id: "cv", label: "Download CV", group: "Links", icon: FileText, run: { href: profile.cvUrl, download: true } },
  { id: "email", label: "Send an email", group: "Links", icon: Mail, run: { href: `mailto:${profile.email}` } },
  { id: "github", label: "GitHub", group: "Links", icon: FiGithub, run: { href: socials.find((s) => s.id === "github")!.url } },
  { id: "linkedin", label: "LinkedIn", group: "Links", icon: FiLinkedin, run: { href: socials.find((s) => s.id === "linkedin")!.url } },
];

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export default function CommandPalette({ open, onClose, onNavigate }: Props) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  const filtered = useMemo(
    () => COMMANDS.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase())),
    [query]
  );

  useEffect(() => setCursor(0), [query]);
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const select = (cmd: Cmd) => {
    onClose();
    if ("section" in cmd.run) {
      onNavigate(cmd.run.section);
    } else if (cmd.run.download) {
      const a = document.createElement("a");
      a.href = cmd.run.href;
      a.download = "Elson Pais Resume.pdf";
      a.click();
    } else if (cmd.run.href.startsWith("mailto:")) {
      window.location.href = cmd.run.href;
    } else {
      window.open(cmd.run.href, "_blank", "noopener,noreferrer");
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        setCursor((c) => Math.min(c + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setCursor((c) => Math.max(c - 1, 0));
      } else if (e.key === "Enter" && filtered[cursor]) {
        e.preventDefault();
        select(filtered[cursor]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-elevated shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="shrink-0 text-subtle" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections and links…"
                className="h-14 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-subtle"
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 text-[10px] text-subtle">ESC</kbd>
            </div>

            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-subtle">No results</li>}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                const header = cmd.group !== lastGroup ? cmd.group : null;
                lastGroup = cmd.group;
                return (
                  <li key={cmd.id}>
                    {header && (
                      <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-subtle">
                        {header}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => select(cmd)}
                      onMouseMove={() => setCursor(i)}
                      className={clsx(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        cursor === i ? "bg-surface-hover text-fg" : "text-muted"
                      )}
                    >
                      <Icon size={15} className="shrink-0 text-accent-a" />
                      <span className="flex-1">{cmd.label}</span>
                      {cursor === i && <CornerDownLeft size={13} className="text-subtle" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
