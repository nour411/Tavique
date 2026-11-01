import { ArrowDown, ArrowUpRight } from "lucide-react";
import Container from "../components/ui/Container";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[var(--background)]"
    >
      {/* Desktop background image */}
      <div className="absolute right-0 top-0 z-0 hidden h-screen w-[55%] overflow-hidden rounded-tl-[140px] lg:block">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
          alt="Elegant contemporary living room interior"
          className="h-full w-full object-cover"
        />
      </div>

      <Container className="relative z-10">
        {/* Hero content */}
        <div className="grid min-h-screen items-center lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Text content */}
          <div className="max-w-xl py-32">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Interior Design Studio · Est. 2026
            </p>

            <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-[var(--foreground)] md:text-6xl lg:text-7xl">
              Creating spaces that feel as{" "}
              <span className="text-terracotta">beautiful</span> as they look.
            </h1>

            <p className="mt-7 max-w-md text-base leading-8 text-[var(--foreground)]/70">
              We design timeless interiors that inspire, comfort and elevate
              everyday life.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 rounded-full bg-forest px-6 py-4 text-sm text-parchment transition-colors duration-300 hover:bg-terracotta"
              >
                Explore Our Projects
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#studio"
                className="inline-flex items-center gap-2 text-sm text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--accent)]"
              >
                Discover Our Studio
              </a>
            </div>
          </div>

          {/* Mobile image */}
          <div className="relative lg:hidden">
            <div className="h-[60vh] overflow-hidden rounded-tl-[80px]">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
                alt="Elegant contemporary living room interior"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-3 text-right text-xs tracking-wide text-[var(--foreground)]/60">
              Thoughtfully designed. Naturally timeless.
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex items-center justify-between border-t border-[var(--border)] py-6">
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--foreground)]/60">
            Scroll to explore
          </span>

          <ArrowDown size={18} className="text-[var(--accent)]" />
        </div>
      </Container>

      {/* Desktop image caption */}
      <p className="absolute bottom-12 right-8 hidden text-right text-xs tracking-wide text-[var(--foreground)]/60 lg:block">
        Thoughtfully designed. Naturally timeless.
      </p>
    </section>
  );
}
