interface BadgeProps {
  label: string;
  color?: string;
  textColor?: string;
}

export function Badge({ label, color = "#2A9D8F", textColor = "#fff" }: BadgeProps) {
  return (
    <span
      className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={{ backgroundColor: color, color: textColor }}
    >
      {label}
    </span>
  );
}
