"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "./badge";

interface ProjectRowProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  index: number;
}

export function ProjectRow({
  slug,
  title,
  description,
  image,
  tags,
  index,
}: ProjectRowProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col md:flex-row gap-8 items-center ${isEven ? "" : "md:flex-row-reverse"}`}
    >
      <Link
        href={`/projects/${slug}`}
        className="w-full md:w-[55%] flex-shrink-0 group"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative aspect-video rounded-xl overflow-hidden shadow-lg shadow-black/10"
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 55vw"
          />
          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300" />
        </motion.div>
      </Link>

      <div className="flex-1 min-w-0">
        <Link href={`/projects/${slug}`}>
          <h3 className="text-2xl font-bold tracking-tight hover:text-accent transition-colors">
            {title}
          </h3>
        </Link>
        <p className="mt-3 text-muted-foreground leading-relaxed">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>
        <Link
          href={`/projects/${slug}`}
          className="inline-flex items-center gap-1.5 mt-5 text-sm font-medium text-accent hover:gap-2.5 transition-all duration-200"
        >
          View project <span>&rarr;</span>
        </Link>
      </div>
    </motion.div>
  );
}
