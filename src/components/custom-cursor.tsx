"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [hidden, setHidden] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  // Dot position — snaps instantly to cursor
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  // Ring position — spring-smoothed for trailing feel
  const rx = useSpring(mx, { stiffness: 80, damping: 22, mass: 0.5 });
  const ry = useSpring(my, { stiffness: 80, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      setHidden(false);
    };

    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element;
      setHovering(
        !!el.closest("a, button, [role='button'], input, textarea, select, label, [tabindex]")
      );
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseover", onOver);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseover", onOver);
    };
  }, [mx, my]);

  if (isTouch) return null;

  return (
    <>
      {/* Outer ring — lags behind via spring */}
      <motion.span
        style={{ x: rx, y: ry }}
        animate={{
          width: hovering ? 52 : 32,
          height: hovering ? 52 : 32,
          marginLeft: hovering ? -26 : -16,
          marginTop: hovering ? -26 : -16,
          opacity: hidden ? 0 : hovering ? 0.5 : 0.8,
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-accent"
      />

      {/* Inner dot — snaps to cursor instantly */}
      <motion.span
        style={{ x: mx, y: my }}
        animate={{
          width: hovering ? 5 : 7,
          height: hovering ? 5 : 7,
          marginLeft: hovering ? -2.5 : -3.5,
          marginTop: hovering ? -2.5 : -3.5,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-accent"
      />
    </>
  );
}
