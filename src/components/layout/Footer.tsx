import {
  FiArrowUpRight,
  FiArrowUp,
  FiInstagram,
  FiFacebook,
  FiLinkedin,
} from "react-icons/fi";

import Container from "../ui/Container";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-parchment">
      <Container>
        {/* Main footer */}
        <div className="grid gap-16 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:py-28">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-block">
              <span className="font-display text-5xl font-medium tracking-tight">
                tavique<span className="text-terracotta">.</span>
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-8 text-parchment/65">
              Creating timeless interiors that bring beauty, purpose and meaning
              to the spaces we live in.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 border-b border-parchment/50 pb-2 text-sm transition-colors hover:border-terracotta hover:text-terracotta"
            >
              Start a Conversation
              <FiArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-parchment/50">
              Explore
            </h3>

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-parchment/80 transition-colors hover:text-terracotta"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-parchment/50">
              Follow Us
            </h3>

            <div className="flex flex-col gap-5">
              <a
                href="#"
                className="group inline-flex items-center gap-3 text-sm text-parchment/80 transition-colors hover:text-terracotta"
              >
                <FiInstagram size={17} />
                Instagram
                <FiArrowUpRight
                  size={14}
                  className="opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                />
              </a>

              <a
                href="#"
                className="group inline-flex items-center gap-3 text-sm text-parchment/80 transition-colors hover:text-terracotta"
              >
                <FiFacebook size={17} />
                Facebook
                <FiArrowUpRight
                  size={14}
                  className="opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                />
              </a>

              <a
                href="#"
                className="group inline-flex items-center gap-3 text-sm text-parchment/80 transition-colors hover:text-terracotta"
              >
                <FiLinkedin size={17} />
                LinkedIn
                <FiFacebook
                  size={14}
                  className="opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-5 border-t border-parchment/15 py-7 md:flex-row md:items-center">
          <p className="text-xs text-parchment/50">
            © {new Date().getFullYear()} Tavique Studio. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-parchment/50 transition-colors hover:text-parchment"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-xs text-parchment/50 transition-colors hover:text-parchment"
            >
              Terms of Use
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-parchment/20 transition-colors hover:border-terracotta hover:bg-terracotta"
            >
              <FiArrowUp size={17} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
