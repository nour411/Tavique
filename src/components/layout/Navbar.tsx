
import { useEffect, useState } from "react";
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
} from "react-icons/fi";

import ThemeToggle from "../ui/ThemeToggle";
import { siteConfig } from "../../data/site";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "border-(--border) bg-(--background) shadow-sm"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 transition-all duration-300 sm:px-8 lg:h-24 lg:px-16"
      >
        {/* Logo */}
        <a
          href="/#home"
          onClick={closeMenu}
          className="shrink-0"
          aria-label="Tavique home"
        >
          <span className="font-display text-4xl font-medium tracking-tight text-[var(--foreground)]">
            tavique<span className="text-[var(--accent)]">.</span>
          </span>
        </a>

        {/* Desktop navigation */}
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
        <div className="flex shrink-0 items-center gap-4 sm:gap-6">
          <ThemeToggle />

          {/* Desktop CTA */}
          <a
            href="/#contact"
            className="group hidden items-center gap-3 rounded-full bg-forest px-6 py-3 text-xs font-medium text-parchment transition-colors duration-300 hover:bg-terracotta md:inline-flex"
          >
            Let's Talk
            <FiArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center text-[var(--foreground)] transition-colors hover:text-[var(--accent)] md:hidden"
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className={`absolute inset-x-0 top-full border-b border-(--border) bg-(--background) px-6 shadow-lg transition-all duration-300 md:hidden ${
            isMenuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex flex-col py-6">
            {siteConfig.navigation.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-(--border) py-4 text-sm text-(--foreground)/80 transition-colors hover:text-(--accent)"
                style={{
                  transitionDelay: isMenuOpen ? `${index * 40}ms` : "0ms",
                }}
              >
                {link.label}
                <span className="font-display text-lg italic text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                </span>              
              </a>
            ))}

            <a
              href="/#contact"
              onClick={closeMenu}
              className="mt-6 inline-flex items-center justify-center gap-3 rounded-full bg-forest px-6 py-4 text-sm text-parchment transition-colors hover:bg-terracotta"
            >
              Let's Talk
              <FiArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
