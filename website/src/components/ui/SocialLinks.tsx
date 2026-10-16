import clsx from "clsx";
import { socials } from "@/data/portfolio";
import { socialIcons } from "@/lib/icons";

interface Props {
  className?: string;
  size?: number;
}

export default function SocialLinks({ className, size = 17 }: Props) {
  return (
    <div className={clsx("flex items-center gap-2", className)}>
      {socials.map((s) => {
        const Icon = socialIcons[s.id];
        const external = s.id !== "email";
        return (
          <a
            key={s.id}
            href={s.url}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={s.label}
            className="icon-btn hover:-translate-y-0.5"
          >
            <Icon size={size} />
          </a>
        );
      })}
    </div>
  );
}
