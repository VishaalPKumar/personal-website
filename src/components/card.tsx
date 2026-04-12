"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  href?: string;
  gradient?: boolean;
}

export function Card({ children, className = "", href, gradient = false }: CardProps) {
  const content = (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`group relative rounded-2xl border border-border bg-background/80 backdrop-blur-sm p-6 transition-all duration-300 hover:shadow-xl hover:shadow-accent/5 hover:border-accent/30 ${className}`}
    >
      {gradient && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 via-transparent to-[#E9C46A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  return content;
}
