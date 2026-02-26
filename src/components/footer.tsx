import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Vishaal Kumar</p>
        <div className="flex items-center gap-6">
          <Link
            href="https://github.com/VishaalPKumar"
            target="_blank"
            className="hover:text-accent transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="https://linkedin.com/in/vishaalpkumar"
            target="_blank"
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  );
}
