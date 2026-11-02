
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import Container from "../components/ui/Container";
import OptimizedImage from "../components/ui/OptimizedImage";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[var(--background)]"
    >
      {/* Desktop image */}
      <div className="absolute right-0 top-0 hidden h-screen w-[55%] overflow-hidden rounded-tl-[160px] lg:block">
        <OptimizedImage
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
          alt="Elegant contemporary interior"
          loading="eager"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/5" />
      </div>

      <Container className="relative z-10">
        <div className="grid min-h-screen items-center lg:grid-cols-[0.9fr_1.1fr]">

          {/* Hero content */}
          <div className="max-w-xl pb-10 pt-32 sm:pt-36 lg:py-32">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
              <span className="h-px w-8 bg-[var(--accent)]" />
              Interior Design Studio · Est. 2026
            </p>

            <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-[var(--foreground)] sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl">
              Creating spaces that feel as{" "}
              <span className="italic text-[var(--accent)]">
                beautiful
              </span>{" "}
              as they look.
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-[var(--foreground)]/70 sm:mt-8 sm:text-base sm:leading-8">
              We design timeless interiors that inspire, comfort
              and elevate everyday life.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5 sm:mt-10">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-forest px-6 py-4 text-xs font-medium text-parchment transition-colors duration-300 hover:bg-terracotta sm:text-sm"
              >
                Explore Our Projects

                <FiArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#studio"
                className="text-xs font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)] sm:text-sm"
              >
                Discover Our Studio
              </a>
            </div>
          </div>

          {/* Mobile and tablet image */}
          <div className="relative mb-10 lg:hidden">
            <div className="h-[350px] overflow-hidden rounded-tl-[90px] sm:h-[480px] md:h-[550px]">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
                alt="Warm contemporary interior"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-3 text-right text-[10px] tracking-wide text-[var(--foreground)]/60 sm:text-xs">
              Thoughtfully designed. Naturally timeless.
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex items-center justify-between border-t border-[var(--border)] py-5 sm:py-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)]/60 sm:text-xs">
            Scroll to explore
          </span>

          <FiArrowDown
            size={18}
            className="animate-bounce text-[var(--accent)]"
          />
        </div>
      </Container>

      {/* Desktop image caption */}
      <p className="absolute bottom-12 right-8 hidden text-right text-xs tracking-wide text-white/80 lg:block">
        Thoughtfully designed. Naturally timeless.
      </p>
    </section>
  );
}
