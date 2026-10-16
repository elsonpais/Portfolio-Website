import { motion, useReducedMotion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}

const OFFSET = 24;

export default function RevealOnScroll({ children, delay = 0, direction = "up", className }: Props) {
  const reduce = useReducedMotion();

  const hidden = {
    opacity: 0,
    y: direction === "up" ? OFFSET : 0,
    x: direction === "left" ? -OFFSET : direction === "right" ? OFFSET : 0,
  };

  return (
    <motion.div
      className={className}
      initial={reduce ? false : hidden}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }}
    >
      {children}
    </motion.div>
  );
}
