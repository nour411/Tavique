import { ArrowUpRight } from "lucide-react";
import Container from "../components/ui/Container";

const studioValues = [
  {
    number: "01",
    title: "Intentional Design",
    description:
      "Every element has a purpose. We create spaces where beauty and functionality work together.",
  },
  {
    number: "02",
    title: "Timeless Aesthetics",
    description:
      "We look beyond passing trends to create interiors that remain meaningful over time.",
  },
  {
    number: "03",
    title: "Personal Approach",
    description:
      "Every project begins with understanding the people, stories and lifestyles behind it.",
  },
];

export default function Studio() {
  return (
    <section id="studio" className="bg-[var(--background)] py-28 md:py-36">
      <Container>
        {/* Section heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              The Studio
            </p>

            <h2 className="font-display text-5xl leading-tight text-[var(--foreground)] md:text-7xl">
              Design with
              <span className="block italic">purpose & feeling.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-[var(--foreground)]/65">
            We believe the most beautiful spaces are not simply seen. They are
            experienced, lived in and remembered.
          </p>
        </div>

        {/* Main image and statement */}
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85"
              alt="Warm and thoughtfully designed interior"
              className="aspect-[5/4] w-full object-cover"
            />

            <span className="absolute bottom-5 left-5 bg-[var(--background)] px-5 py-3 font-display text-lg text-[var(--foreground)]">
              Spaces that tell a story.
            </span>
          </div>

          <div className="lg:pl-8">
            <p className="font-display text-3xl leading-relaxed text-[var(--foreground)] md:text-4xl">
              "Good design is not about adding more. It's about making every
              detail matter."
            </p>

            <p className="mt-7 text-sm leading-8 text-[var(--foreground)]/65">
              At Tavique, we approach every project with curiosity, intention
              and a deep appreciation for the relationship between people and
              their surroundings.
            </p>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-3 border-b border-[var(--accent)] pb-3 text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            >
              Work With Our Studio
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        {/* Studio values */}
        <div className="mt-24 grid border-t border-[var(--border)] md:grid-cols-3">
          {studioValues.map((value, index) => (
            <article
              key={value.number}
              className={`py-9 md:pr-8 ${
                index !== 0
                  ? "border-t border-[var(--border)] md:border-l md:border-t-0 md:pl-8"
                  : ""
              }`}
            >
              <span className="text-xs tracking-widest text-[var(--accent)]">
                {value.number}
              </span>

              <h3 className="mt-6 font-display text-2xl text-[var(--foreground)] md:text-3xl">
                {value.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--foreground)]/65">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
