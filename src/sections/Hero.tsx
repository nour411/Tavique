
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import Container from "../components/ui/Container";
import OptimizedImage from "../components/ui/OptimizedImage";

const heroImage =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--background)]"
    >
      {/* Hero content */}
      <Container>
        <div className="relative z-10 grid items-center lg:min-h-screen lg:grid-cols-[0.9fr_1.1fr] gap-20">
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
        </div>
      </Container>

      {/* Single responsive hero image */}
      <div className="relative mx-auto mb-10 w-full max-w-[1440px] px-6 sm:px-8 lg:absolute lg:right-0 lg:top-0 lg:mb-0 lg:h-screen lg:w-[55%] lg:max-w-none lg:px-0">
        <div className="relative h-[350px] overflow-hidden rounded-tl-[90px] bg-[var(--background)] sm:h-[480px] md:h-[550px] lg:h-full lg:rounded-tl-[160px]">

          <OptimizedImage
            src={heroImage}
            alt="Elegant contemporary interior"
            loading="eager"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/5" />

        </div>

        <p className="mt-3 text-right text-[10px] tracking-wide text-[var(--foreground)]/60 sm:text-xs lg:absolute lg:bottom-12 lg:right-8 lg:mt-0 lg:text-white/80">
          Thoughtfully designed. Naturally timeless.
        </p>
      </div>

      {/* Scroll indicator */}
      <Container>
        <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] py-5 sm:py-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)]/60 sm:text-xs">
            Scroll to explore
          </span>

          <FiArrowDown
            size={18}
            className="animate-bounce text-[var(--accent)]"
          />
        </div>
      </Container>
    </section>
  );
}
