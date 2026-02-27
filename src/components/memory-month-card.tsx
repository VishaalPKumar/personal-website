"use client";

import Link from "next/link";
import Image from "next/image";
import type { Memory } from "@/lib/types";

interface MemoryMonthCardProps {
  year: number;
  monthIndex: number;
  monthName: string;
  memory?: Memory;
}

export function MemoryMonthCard({ year, monthName, memory }: MemoryMonthCardProps) {
  if (!memory) {
    return (
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted flex items-end p-4 opacity-50">
        <span className="text-muted-foreground font-medium text-sm">
          {monthName}
        </span>
      </div>
    );
  }

  return (
    <Link
      href={`/memories/${year}/${monthName.toLowerCase()}`}
      className="group block aspect-[4/3] rounded-xl overflow-hidden relative"
    >
      <Image
        src={memory.heroImage}
        alt={memory.title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="text-white font-medium">{monthName}</span>
      </div>
      <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10 transition-shadow group-hover:shadow-lg" />
    </Link>
  );
}
