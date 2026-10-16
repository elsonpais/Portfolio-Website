import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, BookOpen } from "lucide-react";
import { profile } from "@/data/portfolio";

interface GHStats {
  public_repos: number;
  followers: number;
  following: number;
}

interface Props {
  className?: string;
}

export default function GitHubStats({ className }: Props) {
  const [stats, setStats] = useState<GHStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.github.com/users/${profile.githubUsername}`)
      .then((r) => r.json())
      .then((data: GHStats) => { setStats(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className={`flex gap-4 ${className}`}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-12 flex-1 rounded-xl glass animate-pulse" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const items = [
    { icon: BookOpen, label: "Repos",     value: stats.public_repos },
    { icon: Star,     label: "Followers", value: stats.followers },
    { icon: GitFork,  label: "Following", value: stats.following },
  ];

  return (
    <div className={`flex gap-3 ${className}`}>
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="flex-1 glass rounded-xl px-3 py-2.5 text-center"
        >
          <item.icon size={13} className="text-violet-400 mx-auto mb-1" />
          <p className="text-sm font-semibold gradient-text">{item.value}</p>
          <p className="text-[10px] text-[#475569]">{item.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
