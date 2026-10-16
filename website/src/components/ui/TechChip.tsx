import clsx from "clsx";
import { techIcons } from "@/lib/icons";

interface Props {
  name: string;
  className?: string;
  colored?: boolean;
}

export default function TechChip({ name, className, colored = false }: Props) {
  const entry = techIcons[name];
  const Icon = entry?.icon;
  return (
    <span className={clsx("chip", className)}>
      {Icon && (
        <Icon size={12} style={colored ? { color: entry.color } : undefined} className="shrink-0" />
      )}
      {name}
    </span>
  );
}
