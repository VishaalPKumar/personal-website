"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  href?: string;
}

export function Card({ children, className = "", href }: CardProps) {
  const content = (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 10px 40px -10px rgba(0,0,0,0.15)" }}
      transition={{ duration: 0.2 }}
      className={`rounded-xl border border-border bg-background p-6 transition-colors ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  return content;
}
