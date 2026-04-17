import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <p className="text-8xl font-bold text-accent tabular-nums select-none">404</p>
      <p className="mt-4 text-xl text-muted-foreground">Nothing here.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-border rounded-full px-6 py-3 text-sm font-medium hover:bg-foreground hover:text-background hover:border-foreground transition-all"
      >
        Go home <span>&rarr;</span>
      </Link>
    </div>
  );
}
