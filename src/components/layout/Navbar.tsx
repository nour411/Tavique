import { ArrowUpRight } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <nav className="mx-auto flex h-24 max-w-width items-center justify-between px-8 lg:px-16">
        {/* Logo */}
        <a href="#home" className="shrink-0">
          <span className="font-display text-4xl font-medium tracking-tight text-(--foreground)">
            tavique<span className="text-(--accent)">.</span>
          </span>
        </a>

        {/* Navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium tracking-wide text-(--foreground)/75 transition-colors duration-300 hover:text-(--accent)"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-6">
          <ThemeToggle />

          <a
            href="#contact"
            className="group inline-flex items-center gap-3 border border-(--foreground) px-5 py-3 text-xs font-medium tracking-wide text-(--foreground) transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white bg-forest text-parchment rounded-full "
          >
            LET'S TALK
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </nav>

      <div className="h-px w-full bg-(--border)" />
    </header>
  );
}
