import Link from "next/link";

const NAV_LINKS = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/travel", label: "Travel" },
  { href: "/goals", label: "Goals" },
  { href: "/blog", label: "Blog" },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-center gap-8 mb-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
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
      </div>
    </footer>
  );
}
