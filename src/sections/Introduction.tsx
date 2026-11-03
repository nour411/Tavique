
import { FiArrowUpRight } from "react-icons/fi";
import Container from "../components/ui/Container";
import OptimizedImage from "../components/ui/OptimizedImage";

export default function Introduction() {
  return (
    <section className="bg-[var(--background)] py-16 sm:py-20 lg:py-28 xl:py-32">
      <Container>
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">

          {/* Image */}
          <div className="relative w-full">
            <div className="overflow-hidden rounded-tr-[70px] sm:rounded-tr-[100px]">
              <OptimizedImage
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85"
                alt="Thoughtfully designed minimalist interior"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02] sm:aspect-[5/4]"
              />
            </div>

            <span className="absolute bottom-3 left-3 bg-[var(--background)] px-3 py-2 font-display text-sm text-[var(--foreground)] sm:bottom-6 sm:left-6 sm:px-6 sm:py-4 sm:text-lg">
              Designed with intention.
            </span>
          </div>

          {/* Content */}
          <div className="max-w-xl lg:py-6">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:mb-5 sm:text-xs">
              A little about us
            </p>

            <h2 className="font-display text-4xl leading-[1.1] text-[var(--foreground)] sm:text-5xl md:text-6xl">
              More than spaces.
              <span className="mt-1 block italic text-[var(--accent)]">
                A way of living.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[var(--foreground)]/70 sm:mt-7 sm:text-base sm:leading-8">
              At Tavique, we believe that great design goes beyond
              aesthetics. It's about creating meaningful spaces that
              reflect your personality, support your lifestyle and
              make everyday moments feel special.
            </p>

            <p className="mt-3 text-sm leading-7 text-[var(--foreground)]/70 sm:mt-4 sm:text-base sm:leading-8">
              Through thoughtful details, natural materials and
              timeless design, we bring spaces to life.
            </p>

            <a
              href="#studio"
              className="group mt-7 inline-flex items-center gap-3 border-b border-[var(--accent)] pb-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)] sm:mt-9 sm:text-sm"
            >
              Discover Our Studio

              <FiArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

        </div>
      </Container>
    </section>
  );
}
