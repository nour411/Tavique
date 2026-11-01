import { ArrowUpRight } from "lucide-react";
import Container from "../components/ui/Container";

export default function Introduction() {
  return (
    <section className="bg-[var(--background)] py-28 md:py-36">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
              alt="Warm minimalist interior"
              className="aspect-[5/4] w-full object-cover md:rounded-tr-[140px]"
            />

            <span className="absolute bottom-5 left-5 bg-[var(--background)] px-5 py-3 font-display text-lg text-[var(--foreground)]">
              Designed with intention.
            </span>
          </div>

          {/* Content */}
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              A little about us
            </p>

            <h2 className="font-display text-5xl leading-tight text-[var(--foreground)] md:text-6xl">
              More than spaces.
              <span className="block italic text-[var(--accent)]">
                A way of living.
              </span>
            </h2>

            <p className="mt-8 text-base leading-8 text-[var(--foreground)]/70">
              At Tavique, we believe that great design goes beyond aesthetics.
              It's about creating meaningful spaces that reflect your
              personality, support your lifestyle and make everyday moments feel
              special.
            </p>

            <p className="mt-4 text-base leading-8 text-[var(--foreground)]/70">
              Through thoughtful details, natural materials and timeless design,
              we bring spaces to life.
            </p>

            <a
              href="#studio"
              className="group mt-9 inline-flex items-center gap-3 border-b border-[var(--accent)] pb-2 text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            >
              Discover Our Studio
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
