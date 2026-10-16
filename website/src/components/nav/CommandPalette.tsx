import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Hash, Mail, FileText, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const COMMANDS = [
  { id: "home",       label: "Go to Home",       href: "#home",       icon: Hash },
  { id: "about",      label: "Go to About",      href: "#about",      icon: Hash },
  { id: "experience", label: "Go to Experience", href: "#experience", icon: Hash },
  { id: "projects",   label: "Go to Projects",   href: "#projects",   icon: Hash },
  { id: "skills",     label: "Go to Skills",     href: "#skills",     icon: Hash },
  { id: "contact",    label: "Go to Contact",    href: "#contact",    icon: Hash },
  { id: "email",      label: "Send me an email", href: `mailto:${profile.email}`, icon: Mail },
  { id: "cv",         label: "Download CV",       href: profile.cvUrl, icon: FileText },
];

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export default function CommandPalette({ open, onClose, onNavigate }: Props) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  const filtered = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setCursor(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) { setQuery(""); return; }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); }
      if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
      if (e.key === "Enter" && filtered[cursor]) {
        handleSelect(filtered[cursor]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, cursor, filtered]);

  const handleSelect = (cmd: typeof COMMANDS[0]) => {
    onClose();
    if (cmd.href.startsWith("#")) {
      onNavigate(cmd.href);
    } else {
      window.open(cmd.href, "_blank");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-50 w-full max-w-md glass rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8">
              <Search size={16} className="text-[#94a3b8] flex-shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-[#475569] outline-none"
              />
              <button onClick={onClose} className="text-[#475569] hover:text-white">
                <X size={14} />
              </button>
            </div>

            {/* Results */}
            <ul className="py-2 max-h-72 overflow-y-auto">
              {filtered.length === 0 && (
                <li className="px-4 py-6 text-sm text-center text-[#475569]">No results</li>
              )}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                return (
                  <li key={cmd.id}>
                    <button
                      onClick={() => handleSelect(cmd)}
                      onMouseEnter={() => setCursor(i)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors ${
                        cursor === i
                          ? "bg-white/8 text-white"
                          : "text-[#94a3b8] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon size={15} className="flex-shrink-0 text-[#a78bfa]" />
                      {cmd.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="px-4 py-2.5 border-t border-white/8 flex items-center gap-4 text-[10px] text-[#475569]">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
