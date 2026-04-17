interface BadgeProps {
  label: string;
  color?: string;
  textColor?: string;
}

export function Badge({ label, color, textColor }: BadgeProps) {
  if (color) {
    return (
      <span
        className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium"
        style={{ backgroundColor: color, color: textColor ?? "#fff" }}
      >
        {label}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-accent/8 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-accent/90 uppercase shadow-sm shadow-accent/5">
      <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
      {label}
    </span>
  );
}
