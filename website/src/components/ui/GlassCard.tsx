import { useRef } from "react";
import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  className?: string;
  spotlight?: boolean;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function GlassCard({
  children,
  className,
  spotlight = false,
  hover = true,
  padding = "md",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!spotlight || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ref.current.style.setProperty("--x", `${x}px`);
    ref.current.style.setProperty("--y", `${y}px`);
  };

  const padMap = { none: "", sm: "p-4", md: "p-6", lg: "p-8" };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={clsx(
        "glass rounded-2xl",
        hover && "glass-hover",
        spotlight && "spotlight-card",
        padMap[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
