import { useRef } from "react";
import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  className?: string;
  spotlight?: boolean;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  as?: "div" | "article" | "li";
}

const PADDING = { none: "", sm: "p-5", md: "p-6 sm:p-7", lg: "p-7 sm:p-9" };

export default function GlassCard({
  children,
  className,
  spotlight = false,
  hover = true,
  padding = "md",
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!spotlight || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref as React.Ref<never>}
      onMouseMove={handleMouseMove}
      className={clsx(
        "glass rounded-3xl",
        hover && "glass-hover",
        spotlight && "spotlight",
        PADDING[padding],
        className
      )}
    >
      {children}
    </Tag>
  );
}
