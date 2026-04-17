"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
} from "framer-motion";
import { FaDumbbell, FaEarthAmericas } from "react-icons/fa6";
import { GiSoccerBall } from "react-icons/gi";
import { IoCarSportOutline } from "react-icons/io5";
import { useEffect, useRef, useState, useCallback } from "react";

// --- Constants ---
const NAME = "Vishaal Kumar";
const ROLES = ["Software Engineer", "Explorer", "Builder", "Penn Grad"];
const ROLE_DURATION = 3000;

// --- Hobby SVG Icons ---

function GlobeIcon() {
  return <FaEarthAmericas className="w-full h-full" />;
}

function SoccerBallIcon() {
  return <GiSoccerBall className="w-full h-full" />;
}

function F1CarIcon() {
  return <IoCarSportOutline className="w-full h-full" />;
}

function DumbbellIcon() {
  return <FaDumbbell className="w-full h-full" />;
}

// --- Floating hobby object wrapper ---
interface FloatingObjectProps {
  children: React.ReactNode;
  color: string;
  label: string;
  size: number;
  x: string; // CSS position
  y: string;
  entryFrom: { x: number; y: number };
  delay: number;
  idleAnimation: {
    y?: number[];
    rotate?: number[];
    scale?: number[];
  };
  idleDuration: number;
  parallaxFactor: number;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
}

function FloatingObject({
  children,
  color,
  label,
  size,
  x,
  y,
  entryFrom,
  delay,
  idleAnimation,
  idleDuration,
  parallaxFactor,
  mouseX,
  mouseY,
}: FloatingObjectProps) {
  const px = useTransform(mouseX, (v) => (v - 0.5) * parallaxFactor);
  const py = useTransform(mouseY, (v) => (v - 0.5) * parallaxFactor);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        color,
        x: px,
        y: py,
      }}
      initial={{ opacity: 0, x: entryFrom.x, y: entryFrom.y, scale: 0.3 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Glow behind */}
      <div
        className="absolute inset-0 rounded-full blur-2xl opacity-20"
        style={{ backgroundColor: color }}
      />
      {/* Idle animation wrapper */}
      <motion.div
        animate={idleAnimation}
        transition={{
          duration: idleDuration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
      {/* Label */}
      <motion.p
        className="text-center text-[10px] md:text-xs font-medium tracking-wider uppercase mt-1 opacity-50"
        style={{ color }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: delay + 0.8, duration: 0.5 }}
      >
        {label}
      </motion.p>
    </motion.div>
  );
}

// --- Role Rotator ---
function RoleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, ROLE_DURATION);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-9 md:h-11 relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-x-0 text-lg md:text-xl font-medium tracking-wide text-accent"
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// --- Main Hero ---

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  // Mouse position as 0-1 ratio, spring-smoothed
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  // Scroll-driven parallax
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.95]);
  const heroY = useTransform(scrollY, [0, 400], [0, -60]);

  // Gradient spotlight
  const spotX = useTransform(smoothX, (v) => `${(v * 100).toFixed(1)}%`);
  const spotY = useTransform(smoothY, (v) => `${(v * 100).toFixed(1)}%`);
  const spotlightBg = useMotionTemplate`radial-gradient(circle 600px at ${spotX} ${spotY}, rgba(42,157,143,0.06), transparent 70%)`;

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    },
    [mouseX, mouseY]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    if (isTouch) {
      let frame: number;
      let t = 0;
      const tick = () => {
        t += 0.008;
        mouseX.set(0.5 + Math.sin(t) * 0.15);
        mouseY.set(0.5 + Math.cos(t * 0.7) * 0.15);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    } else {
      el.addEventListener("mousemove", handleMouseMove);
      return () => el.removeEventListener("mousemove", handleMouseMove);
    }
  }, [handleMouseMove, mouseX, mouseY]);

  // Character stagger variants
  const nameContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.8, // starts after objects land
      },
    },
  };

  const charVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* Mouse-reactive gradient spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: spotlightBg }}
      />

      {/* Floating hobby objects */}
      <FloatingObject
        color="#2A9D8F"
        label="Travel"
        size={100}
        x="8%"
        y="18%"
        entryFrom={{ x: -200, y: -150 }}
        delay={0.1}
        idleAnimation={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
        idleDuration={6}
        parallaxFactor={-30}
        mouseX={smoothX}
        mouseY={smoothY}
      >
        <GlobeIcon />
      </FloatingObject>

      <FloatingObject
        color="#4ADE80"
        label="Football"
        size={90}
        x="78%"
        y="15%"
        entryFrom={{ x: 200, y: -150 }}
        delay={0.25}
        idleAnimation={{ y: [-6, 6, -6], rotate: [-5, 5, -5] }}
        idleDuration={5}
        parallaxFactor={-40}
        mouseX={smoothX}
        mouseY={smoothY}
      >
        <SoccerBallIcon />
      </FloatingObject>

      <FloatingObject
        color="#EF4444"
        label="F1"
        size={120}
        x="75%"
        y="68%"
        entryFrom={{ x: 250, y: 150 }}
        delay={0.4}
        idleAnimation={{ y: [-4, 4, -4], scale: [1, 1.03, 1] }}
        idleDuration={4}
        parallaxFactor={-25}
        mouseX={smoothX}
        mouseY={smoothY}
      >
        <F1CarIcon />
      </FloatingObject>

      <FloatingObject
        color="#E9C46A"
        label="Fitness"
        size={100}
        x="5%"
        y="65%"
        entryFrom={{ x: -200, y: 150 }}
        delay={0.55}
        idleAnimation={{ y: [-10, 0, -10], scale: [1, 1.05, 1] }}
        idleDuration={3}
        parallaxFactor={-35}
        mouseX={smoothX}
        mouseY={smoothY}
      >
        <DumbbellIcon />
      </FloatingObject>

      {/* Main content */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
      >
        {/* "Hey, I'm" label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          className="text-accent font-medium tracking-wider uppercase text-sm mb-4"
        >
          Hey, I&apos;m
        </motion.p>

        {/* Character-by-character name reveal */}
        <motion.h1
          variants={nameContainerVariants}
          initial="hidden"
          animate="visible"
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-foreground select-none"
          aria-label={NAME}
        >
          {NAME.split("").map((char, i) => (
            <motion.span
              key={`${char}-${i}`}
              variants={charVariants}
              className={`inline-block ${char === " " ? "w-[0.25em]" : ""}`}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Role rotator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-5"
        >
          <RoleRotator />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.7, ease: "easeOut" }}
          className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Software Engineer at Bloomberg. Penn grad.
          <br />
          Building things, exploring the world, one adventure at a time.
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
