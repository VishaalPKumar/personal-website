"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";

const links = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/travel", label: "Travel" },
  { href: "/memories", label: "Memories" },
  { href: "/goals", label: "Goals" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center gap-1 bg-background/70 backdrop-blur-xl border border-border/50 rounded-full px-2 py-1.5 shadow-lg shadow-black/5">
        <Link
          href="/"
          className="px-4 py-2 text-sm font-bold tracking-tight hover:text-accent transition-colors rounded-full hover:bg-accent/10"
        >
          VK
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-3 py-2 text-sm font-medium transition-all rounded-full ${
                pathname === link.href || pathname.startsWith(link.href + "/")
                  ? "text-white"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {(pathname === link.href ||
                pathname.startsWith(link.href + "/")) && (
                <motion.span
                  layoutId="navbar-active"
                  className="absolute inset-0 bg-accent rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <ThemeToggle />
        </div>

        <div className="flex md:hidden items-center">
          <ThemeToggle />
          <MobileMenu links={links} />
        </div>
      </div>
    </motion.nav>
  );
}
