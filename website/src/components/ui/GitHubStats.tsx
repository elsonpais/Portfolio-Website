import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { profile } from "@/data/portfolio";

interface GHUser {
  public_repos: number;
  followers: number;
  html_url: string;
}

export default function GitHubStats() {
  const [user, setUser] = useState<GHUser | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${profile.githubUsername}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: GHUser) => {
        setUser(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });
    return () => controller.abort();
  }, []);

  const profileUrl = user?.html_url ?? `https://github.com/${profile.githubUsername}`;

  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col justify-between gap-6"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-subtle">
          <FiGithub size={14} /> GitHub
        </span>
        <ArrowUpRight
          size={16}
          className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
        />
      </div>

      {status === "loading" && (
        <div className="grid grid-cols-2 gap-3">
          <div className="h-14 animate-pulse rounded-xl bg-surface-hover" />
          <div className="h-14 animate-pulse rounded-xl bg-surface-hover" />
        </div>
      )}

      {status === "ready" && user && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="font-display text-3xl font-bold">{user.public_repos}</p>
            <p className="text-sm text-muted">Public repos</p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold">{user.followers}</p>
            <p className="text-sm text-muted">Followers</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <p className="text-sm text-muted">
          Browse my repositories and side projects{" "}
          <span className="font-medium text-fg">@{profile.githubUsername}</span>
        </p>
      )}
    </a>
  );
}
