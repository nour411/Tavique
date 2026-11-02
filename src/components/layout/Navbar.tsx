import { FiArrowUpRight } from "react-icons/fi";
import ThemeToggle from "../ui/ThemeToggle";
import { useEffect, useState } from "react";
import { siteConfig } from "../../data/site";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Our Studio", href: "#studio" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-(--border) bg-(--background) shadow-sm"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-8 transition-all duration-300 lg:px-16">
        {/* Logo */}
        <a href="#home" className="shrink-0">
          <span className="font-display text-4xl font-medium tracking-tight text-[var(--foreground)]">
            tavique<span className="text-[var(--accent)]">.</span>
          </span>
        </a>

        {/* Navigation links */}
        <div className="hidden items-center gap-8 md:flex">
          {siteConfig.navigation.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium tracking-wide text-(--foreground)/80 transition-colors duration-300 hover:text-(--accent)"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-6">
          <ThemeToggle />

          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full  bg-forest px-6 py-3 text-xs font-medium text-parchment transition-colors duration-300 hover:bg-terracotta"
          >
            Let's Talk
            <FiArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </nav>
    </header>
  );
}