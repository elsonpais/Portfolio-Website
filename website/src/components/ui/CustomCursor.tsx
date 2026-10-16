import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [dotPos, setDotPos] = useState({ x: -100, y: -100 });
  const [isHover, setIsHover] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setDotPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    let raf: number;
    let current = { x: -100, y: -100 };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      current.x = lerp(current.x, dotPos.x, 0.12);
      current.y = lerp(current.y, dotPos.y, 0.12);
      setPos({ ...current });
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [dotPos]);

  useEffect(() => {
    const addHover = () => setIsHover(true);
    const removeHover = () => setIsHover(false);
    const els = document.querySelectorAll("a, button, [role='button']");
    els.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });
    return () => {
      els.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  });

  // Only show on desktop
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      <motion.div
        className="custom-cursor"
        style={{
          left: pos.x - 10,
          top: pos.y - 10,
          scale: isHover ? 1.8 : 1,
          opacity: isHover ? 0.6 : 0.9,
        }}
        transition={{ scale: { duration: 0.2 } }}
      />
      <div
        className="custom-cursor-dot"
        style={{ left: dotPos.x - 2, top: dotPos.y - 2 }}
      />
    </>
  );
}
